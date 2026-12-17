import Decimal from 'decimal.js';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import {
  createRebalanceDraft,
  getAvailableStocks,
  getHasRebalanceChanges,
  getPortfolioPositions,
  getPortfolioTotalValue,
  getRebalanceItems,
  getRebalanceTotalPercent,
  type PortfolioPositionItem,
  type RebalanceItem,
  type StockSearchItem,
} from './selectors';
import { INITIAL_STOCKS } from './stocks';
import type { Position, RebalanceDraftItem, Stock } from './types';

type PortfolioContextType = {
  // Derived data
  portfolioPositions: PortfolioPositionItem[];
  portfolioTotalValue: number;
  rebalanceItems: RebalanceItem[];
  rebalanceTotalPercent: Decimal;
  hasRebalanceChanges: boolean;

  // Functions
  startRebalance: () => void;
  addRebalanceStock: (symbol: string) => void;
  incrementRebalanceTarget: (symbol: string) => void;
  decrementRebalanceTarget: (symbol: string) => void;
  searchAvailableStocks: (query: string) => StockSearchItem[];
};

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  // Internal state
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

  const [rebalanceDraft, setRebalanceDraft] = useState<
    RebalanceDraftItem[] | null
  >(null);

  // Derived data
  const portfolioPositions = useMemo(
    () => getPortfolioPositions(positions, stocks),
    [positions, stocks],
  );

  const portfolioTotalValue = useMemo(
    () => getPortfolioTotalValue(positions, stocks),
    [positions, stocks],
  );

  const rebalanceItems = useMemo(
    () =>
      rebalanceDraft
        ? getRebalanceItems(rebalanceDraft, positions, stocks)
        : [],
    [rebalanceDraft, positions, stocks],
  );

  const rebalanceTotalPercent = useMemo(
    () =>
      rebalanceDraft ? getRebalanceTotalPercent(rebalanceDraft) : new Decimal(0),
    [rebalanceDraft],
  );

  const hasRebalanceChanges = useMemo(
    () => getHasRebalanceChanges(rebalanceItems),
    [rebalanceItems],
  );

  // Functions
  const startRebalance = useCallback(() => {
    setRebalanceDraft(createRebalanceDraft(positions, stocks));
  }, [positions, stocks]);

  const addRebalanceStock = useCallback((symbol: string) => {
    setRebalanceDraft((prev) => {
      if (!prev || prev.some((item) => item.symbol === symbol)) {
        return prev;
      }
      return [...prev, { symbol, targetPercent: new Decimal(0) }];
    });
  }, []);

  const incrementRebalanceTarget = useCallback((symbol: string) => {
    setRebalanceDraft((prev) =>
      prev
        ? prev.map((item) =>
            item.symbol === symbol
              ? {
                  ...item,
                  targetPercent: Decimal.min(
                    100,
                    item.targetPercent.floor().plus(1),
                  ),
                }
              : item,
          )
        : prev,
    );
  }, []);

  const decrementRebalanceTarget = useCallback((symbol: string) => {
    setRebalanceDraft((prev) =>
      prev
        ? prev.map((item) =>
            item.symbol === symbol
              ? {
                  ...item,
                  targetPercent: Decimal.max(
                    0,
                    item.targetPercent.ceil().minus(1),
                  ),
                }
              : item,
          )
        : prev,
    );
  }, []);

  const searchAvailableStocks = useCallback(
    (query: string) => getAvailableStocks(stocks, rebalanceDraft, query),
    [stocks, rebalanceDraft],
  );

  // Public API
  return (
    <PortfolioContext.Provider
      value={{
        // Derived data
        portfolioPositions,
        portfolioTotalValue,
        rebalanceItems,
        rebalanceTotalPercent,
        hasRebalanceChanges,

        // Functions
        startRebalance,
        addRebalanceStock,
        incrementRebalanceTarget,
        decrementRebalanceTarget,
        searchAvailableStocks,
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
