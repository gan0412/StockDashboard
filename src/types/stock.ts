/**
 * TypeScript interfaces for stock data
 * These types define the shape of data throughout the application
 */

/**
 * Represents a single stock with its current market data
 */
export interface Stock {
  symbol: string;           // Stock ticker symbol (e.g., "AAPL")
  name: string;             // Company name (e.g., "Apple Inc.")
  price: number;            // Current stock price
  change: number;           // Price change in dollars
  changePercent: number;    // Price change as a percentage
  previousClose: number;    // Previous closing price
  high: number;             // Day's high price
  low: number;              // Day's low price
  volume: number;           // Trading volume
  lastUpdated: Date;        // Timestamp of last update
}

/**
 * API response structure from Finnhub quote endpoint
 */
export interface FinnhubQuoteResponse {
  c: number;   // Current price
  d: number;   // Change
  dp: number;  // Percent change
  h: number;   // High price of the day
  l: number;   // Low price of the day
  o: number;   // Open price of the day
  pc: number;  // Previous close price
  t: number;   // Timestamp
}

/**
 * API response structure from Finnhub symbol search
 */
export interface FinnhubSearchResult {
  count: number;
  result: Array<{
    description: string;
    displaySymbol: string;
    symbol: string;
    type: string;
  }>;
}

/**
 * Sorting configuration for the stock table
 */
export interface SortConfig {
  key: keyof Stock;
  direction: 'asc' | 'desc';
}

/**
 * Application state for stock data
 */
export interface StockState {
  stocks: Stock[];
  loading: boolean;
  error: string | null;
  lastRefresh: Date | null;
}

/**
 * Configuration for auto-refresh functionality
 */
export interface RefreshConfig {
  enabled: boolean;
  intervalMs: number;
}

/**
 * Default stock symbols to display on initial load
 */
export const DEFAULT_SYMBOLS = [
  'AAPL',   // Apple
  'GOOGL',  // Alphabet
  'MSFT',   // Microsoft
  'AMZN',   // Amazon
  'TSLA',   // Tesla
  'META',   // Meta Platforms
  'NVDA',   // NVIDIA
  'JPM',    // JPMorgan Chase
  'V',      // Visa
  'JNJ',    // Johnson & Johnson
];

/**
 * Map of stock symbols to company names
 * Used as fallback when API doesn't provide company names
 */
export const SYMBOL_NAMES: Record<string, string> = {
  'AAPL': 'Apple Inc.',
  'GOOGL': 'Alphabet Inc.',
  'MSFT': 'Microsoft Corporation',
  'AMZN': 'Amazon.com Inc.',
  'TSLA': 'Tesla Inc.',
  'META': 'Meta Platforms Inc.',
  'NVDA': 'NVIDIA Corporation',
  'JPM': 'JPMorgan Chase & Co.',
  'V': 'Visa Inc.',
  'JNJ': 'Johnson & Johnson',
  'WMT': 'Walmart Inc.',
  'PG': 'Procter & Gamble Co.',
  'MA': 'Mastercard Inc.',
  'UNH': 'UnitedHealth Group Inc.',
  'HD': 'The Home Depot Inc.',
  'DIS': 'The Walt Disney Company',
  'BAC': 'Bank of America Corp.',
  'XOM': 'Exxon Mobil Corporation',
  'NFLX': 'Netflix Inc.',
  'INTC': 'Intel Corporation',
};
