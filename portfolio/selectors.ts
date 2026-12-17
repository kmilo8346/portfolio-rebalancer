import Decimal from 'decimal.js';
import type { Position, RebalanceDraftItem, Stock } from './types';

export type PortfolioPositionItem = {
  symbol: string;
  iconSvg: string;
  currentValue: number;
  investedValue: number;
};

export type RebalanceItem = {
  symbol: string;
  iconSvg: string;
  currentPercent: Decimal;
  targetPercent: Decimal;
};

export type StockSearchItem = Stock & {
  isAdded: boolean;
};

export type RebalanceOperation = {
  symbol: string;
  iconSvg: string;
  currentPercent: Decimal;
  targetPercent: Decimal;
  action: 'buy' | 'sell';
  amount: number;
};

export function getPortfolioPositions(
  positions: Position[],
  stocks: Record<string, Stock>,
): PortfolioPositionItem[] {
  return positions.map((position) => {
    const stock = stocks[position.symbol];

    return {
      symbol: stock.symbol,
      iconSvg: stock.iconSvg,
      currentValue: position.quantity * stock.price,
      investedValue: position.quantity * position.averagePrice,
    };
  });
}

export function getPortfolioTotalValue(
  positions: Position[],
  stocks: Record<string, Stock>,
): number {
  return positions.reduce(
    (sum, position) => sum + position.quantity * stocks[position.symbol].price,
    0,
  );
}

function getCurrentPercents(
  positions: Position[],
  stocks: Record<string, Stock>,
): Record<string, Decimal> {
  const valued = positions.map((position) => ({
    symbol: position.symbol,
    value: new Decimal(position.quantity).mul(stocks[position.symbol].price),
  }));

  const totalValue = valued.reduce(
    (sum, item) => sum.plus(item.value),
    new Decimal(0),
  );

  if (valued.length === 0 || totalValue.isZero()) {
    return {};
  }

  const result: Record<string, Decimal> = {};
  for (const item of valued) {
    result[item.symbol] = item.value.div(totalValue).mul(100);
  }
  return result;
}

export function createRebalanceDraft(
  positions: Position[],
  stocks: Record<string, Stock>,
): RebalanceDraftItem[] {
  const percents = getCurrentPercents(positions, stocks);

  return positions.map((position) => ({
    symbol: position.symbol,
    targetPercent: percents[position.symbol] ?? new Decimal(0),
  }));
}

export function getRebalanceItems(
  draft: RebalanceDraftItem[],
  positions: Position[],
  stocks: Record<string, Stock>,
): RebalanceItem[] {
  const percents = getCurrentPercents(positions, stocks);

  return draft.map((item) => {
    const stock = stocks[item.symbol];

    return {
      symbol: stock.symbol,
      iconSvg: stock.iconSvg,
      currentPercent: percents[stock.symbol] ?? new Decimal(0),
      targetPercent: item.targetPercent,
    };
  });
}

export function getRebalanceTotalPercent(draft: RebalanceDraftItem[]): Decimal {
  return draft.reduce(
    (sum, item) => sum.plus(item.targetPercent),
    new Decimal(0),
  );
}

export function getHasRebalanceChanges(items: RebalanceItem[]): boolean {
  return items.some(
    (item) => !item.targetPercent.minus(item.currentPercent).toDecimalPlaces(6).isZero(),
  );
}

export function getRebalanceReview(
  draft: RebalanceDraftItem[],
  positions: Position[],
  stocks: Record<string, Stock>,
): RebalanceOperation[] {
  const percents = getCurrentPercents(positions, stocks);
  const positionValues: Record<string, Decimal> = {};
  let totalValue = new Decimal(0);

  for (const position of positions) {
    const value = new Decimal(position.quantity).mul(
      stocks[position.symbol].price,
    );
    positionValues[position.symbol] = value;
    totalValue = totalValue.plus(value);
  }

  const operations: RebalanceOperation[] = [];

  for (const item of draft) {
    const stock = stocks[item.symbol];
    const currentValue = positionValues[stock.symbol] ?? new Decimal(0);
    const targetValue = totalValue.mul(item.targetPercent).div(100);
    const diff = targetValue.minus(currentValue);

    if (diff.toDecimalPlaces(6).isZero()) {
      continue;
    }

    operations.push({
      symbol: stock.symbol,
      iconSvg: stock.iconSvg,
      currentPercent: percents[stock.symbol] ?? new Decimal(0),
      targetPercent: item.targetPercent,
      action: diff.gt(0) ? 'buy' : 'sell',
      amount: diff.abs().toNumber(),
    });
  }

  return operations;
}

export function applyRebalanceDraft(
  draft: RebalanceDraftItem[],
  positions: Position[],
  stocks: Record<string, Stock>,
): Position[] {
  const existingBySymbol: Record<string, Position> = {};
  let totalValue = new Decimal(0);

  for (const position of positions) {
    existingBySymbol[position.symbol] = position;
    totalValue = totalValue.plus(
      new Decimal(position.quantity).mul(stocks[position.symbol].price),
    );
  }

  const nextPositions: Position[] = [];

  for (const item of draft) {
    if (item.targetPercent.lte(0)) {
      continue;
    }

    const stock = stocks[item.symbol];
    const price = new Decimal(stock.price);
    const targetValue = totalValue.mul(item.targetPercent).div(100);
    const newQuantity = targetValue.div(price);
    const existing = existingBySymbol[stock.symbol];

    let averagePrice = stock.price;
    if (existing) {
      if (newQuantity.gt(existing.quantity)) {
        const boughtQuantity = newQuantity.minus(existing.quantity);
        averagePrice = new Decimal(existing.quantity)
          .mul(existing.averagePrice)
          .plus(boughtQuantity.mul(price))
          .div(newQuantity)
          .toNumber();
      } else {
        averagePrice = existing.averagePrice;
      }
    }

    nextPositions.push({
      symbol: stock.symbol,
      quantity: newQuantity.toNumber(),
      averagePrice,
    });
  }

  return nextPositions;
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function getAvailableStocks(
  stocks: Record<string, Stock>,
  draft: RebalanceDraftItem[] | null,
  query: string,
  topLimit = 10,
): StockSearchItem[] {
  const existingSymbols = new Set((draft ?? []).map((item) => item.symbol));
  const allStocks = Object.values(stocks);
  const normalizedQuery = normalizeSearch(query);

  const matches = normalizedQuery
    ? allStocks.filter(
        (stock) =>
          normalizeSearch(stock.symbol).includes(normalizedQuery) ||
          normalizeSearch(stock.name).includes(normalizedQuery),
      )
    : allStocks.slice(0, topLimit);

  return matches.map((stock) => ({
    ...stock,
    isAdded: existingSymbols.has(stock.symbol),
  }));
}
