import type Decimal from 'decimal.js';

export type Stock = {
  symbol: string;
  name: string;
  price: number;
  iconSvg: string;
};

export type Position = {
  symbol: string;
  quantity: number;
  averagePrice: number;
};

export type Portfolio = {
  cash: number;
};

export type RebalanceDraftItem = {
  symbol: string;
  targetPercent: Decimal;
};
