import type { Portfolio, Position, Stock } from './types';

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

export function getPortfolioPositions(
  positions: Position[],
  stocks: Record<string, Stock>,
): PortfolioPositionItem[] {
  return positions
    .map((position) => {
      const stock = stocks[position.symbol];
      if (!stock) return null;

      return {
        symbol: stock.symbol,
        iconSvg: stock.iconSvg,
        currentValue: position.quantity * stock.price,
        investedValue: position.quantity * position.averagePrice,
      };
    })
    .filter((item): item is PortfolioPositionItem => item !== null);
}

export function getPortfolioTotals(
  positions: Position[],
  stocks: Record<string, Stock>,
  portfolio: Portfolio,
): PortfolioTotals {
  const totalValue = positions.reduce((sum, position) => {
    const stock = stocks[position.symbol];
    if (!stock) return sum;
    return sum + position.quantity * stock.price;
  }, 0);

  return {
    totalValue,
    cash: portfolio.cash,
  };
}
