/**
 * Stock API Service
 *
 * This service handles all API interactions with Finnhub.
 * Finnhub provides free real-time stock data with a generous rate limit.
 *
 * API Documentation: https://finnhub.io/docs/api
 */

import { Stock, FinnhubQuoteResponse, SYMBOL_NAMES } from '../types';

// API configuration
const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1';

/**
 * Get the API key from environment variables
 * Falls back to demo key for development (limited functionality)
 */
const getApiKey = (): string => {
  return import.meta.env.VITE_FINNHUB_API_KEY || '';
};

/**
 * Custom error class for API-related errors
 */
export class StockApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public symbol?: string
  ) {
    super(message);
    this.name = 'StockApiError';
  }
}

/**
 * Fetch a single stock quote from Finnhub API
 *
 * @param symbol - Stock ticker symbol (e.g., "AAPL")
 * @returns Promise<Stock> - Stock data with current price and changes
 * @throws StockApiError if the request fails or returns invalid data
 */
export async function fetchStockQuote(symbol: string): Promise<Stock> {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new StockApiError(
      'API key is missing. Please set VITE_FINNHUB_API_KEY in your .env file.',
      401
    );
  }

  const url = `${FINNHUB_BASE_URL}/quote?symbol=${encodeURIComponent(symbol)}&token=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new StockApiError(
        `Failed to fetch data for ${symbol}`,
        response.status,
        symbol
      );
    }

    const data: FinnhubQuoteResponse = await response.json();

    // Finnhub returns all zeros for invalid symbols
    if (data.c === 0 && data.d === 0 && data.pc === 0) {
      throw new StockApiError(
        `No data available for symbol: ${symbol}`,
        404,
        symbol
      );
    }

    // Transform API response to our Stock interface
    return {
      symbol: symbol.toUpperCase(),
      name: SYMBOL_NAMES[symbol.toUpperCase()] || symbol.toUpperCase(),
      price: data.c,
      change: data.d,
      changePercent: data.dp,
      previousClose: data.pc,
      high: data.h,
      low: data.l,
      volume: 0, // Finnhub quote endpoint doesn't include volume
      lastUpdated: new Date(data.t * 1000 || Date.now()),
    };
  } catch (error) {
    if (error instanceof StockApiError) {
      throw error;
    }

    throw new StockApiError(
      `Network error while fetching ${symbol}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      undefined,
      symbol
    );
  }
}

/**
 * Fetch quotes for multiple stock symbols
 * Uses Promise.allSettled to handle partial failures gracefully
 *
 * @param symbols - Array of stock ticker symbols
 * @returns Promise<{ stocks: Stock[], errors: string[] }> - Successful fetches and error messages
 */
export async function fetchMultipleStocks(
  symbols: string[]
): Promise<{ stocks: Stock[]; errors: string[] }> {
  const results = await Promise.allSettled(
    symbols.map((symbol) => fetchStockQuote(symbol))
  );

  const stocks: Stock[] = [];
  const errors: string[] = [];

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      stocks.push(result.value);
    } else {
      errors.push(`${symbols[index]}: ${result.reason?.message || 'Unknown error'}`);
    }
  });

  return { stocks, errors };
}

/**
 * Rate limiting helper to avoid exceeding API limits
 * Finnhub free tier: 60 API calls/minute
 */
export function createRateLimiter(maxCalls: number, windowMs: number) {
  let calls: number[] = [];

  return async function <T>(fn: () => Promise<T>): Promise<T> {
    const now = Date.now();
    calls = calls.filter((time) => now - time < windowMs);

    if (calls.length >= maxCalls) {
      const waitTime = calls[0] + windowMs - now;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      calls = calls.filter((time) => Date.now() - time < windowMs);
    }

    calls.push(Date.now());
    return fn();
  };
}

// Create a rate limiter instance (60 calls per minute)
export const rateLimitedFetch = createRateLimiter(60, 60000);
