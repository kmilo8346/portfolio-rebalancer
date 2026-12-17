import Decimal from 'decimal.js';
import type {
  Portfolio,
  Position,
  RebalanceDraftItem,
  Stock,
} from './types';

export type PortfolioPositionItem = {
  symbol: string;
  iconSvg: string;
  currentValue: number;
  investedValue: number;
};

export type PortfolioTotals = {
  totalValue: number;
  cash: number;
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

export function getPortfolioTotals(
  positions: Position[],
  stocks: Record<string, Stock>,
  portfolio: Portfolio,
): PortfolioTotals {
  const totalValue = positions.reduce(
    (sum, position) => sum + position.quantity * stocks[position.symbol].price,
    0,
  );

  return {
    totalValue,
    cash: portfolio.cash,
  };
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
