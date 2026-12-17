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
  applyRebalanceDraft,
  createRebalanceDraft,
  getAvailableStocks,
  getHasRebalanceChanges,
  getPortfolioPositions,
  getPortfolioTotalValue,
  getRebalanceItems,
  getRebalanceReview,
  getRebalanceTotalPercent,
} from './selectors';
import type {
  PortfolioPositionItem,
  RebalanceItem,
  RebalanceOperation,
  StockSearchItem,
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
  rebalanceReview: RebalanceOperation[];

  // Functions
  startRebalance: () => void;
  addRebalanceStock: (symbol: string) => void;
  incrementRebalanceTarget: (symbol: string) => void;
  decrementRebalanceTarget: (symbol: string) => void;
  searchAvailableStocks: (query: string) => StockSearchItem[];
  applyRebalance: () => void;
};

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export function PortfolioProvider({ children }: { children?: ReactNode }) {
  // Internal state
  const [stocks] = useState<Record<string, Stock>>(INITIAL_STOCKS);

  const [positions, setPositions] = useState<Position[]>([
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

  const rebalanceReview = useMemo(
    () =>
      rebalanceDraft
        ? getRebalanceReview(rebalanceDraft, positions, stocks)
        : [],
    [rebalanceDraft, positions, stocks],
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
                    item.targetPercent.toDecimalPlaces(10).floor().plus(1),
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
                    item.targetPercent.toDecimalPlaces(10).ceil().minus(1),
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

  const applyRebalance = useCallback(() => {
    if (!rebalanceDraft) {
      return;
    }
    setPositions((prev) => applyRebalanceDraft(rebalanceDraft, prev, stocks));
    setRebalanceDraft(null);
  }, [rebalanceDraft, stocks]);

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
        rebalanceReview,

        // Functions
        startRebalance,
        addRebalanceStock,
        incrementRebalanceTarget,
        decrementRebalanceTarget,
        searchAvailableStocks,
        applyRebalance,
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
