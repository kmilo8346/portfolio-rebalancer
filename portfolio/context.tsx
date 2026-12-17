import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { INITIAL_STOCKS } from './stocks';
import {
  getPortfolioPositions,
  getPortfolioTotals,
  type PortfolioPositionItem,
  type PortfolioTotals,
} from './selectors';
import type { Portfolio, Position, Stock } from './types';

type PortfolioContextType = {
  portfolio: Portfolio;
  positions: Position[];
  stocks: Record<string, Stock>;
  portfolioPositions: PortfolioPositionItem[];
  portfolioTotals: PortfolioTotals;
};

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [portfolio] = useState<Portfolio>({
    cash: 1000,
  });

  const [stocks] = useState<Record<string, Stock>>(INITIAL_STOCKS);

  const [positions] = useState<Position[]>([
    {
      symbol: 'TSLA',
      quantity: 10,
      averagePrice: 200,
    },
    {
      symbol: 'MSFT',
      quantity: 5,
      averagePrice: 350,
    },
  ]);

  const portfolioPositions = useMemo(
    () => getPortfolioPositions(positions, stocks),
    [positions, stocks],
  );

  const portfolioTotals = useMemo(
    () => getPortfolioTotals(positions, stocks, portfolio),
    [positions, stocks, portfolio],
  );

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        stocks,
        positions,
        portfolioPositions,
        portfolioTotals,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error('PortfolioProvider is required');
  }

  return context;
}
