/**
 * Custom hook for managing stock data
 *
 * This hook handles fetching, caching, and refreshing stock data.
 * It provides a clean interface for components to access stock information.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Stock, DEFAULT_SYMBOLS } from '../types';
import { fetchMultipleStocks } from '../services';

interface UseStocksReturn {
  stocks: Stock[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refresh: () => Promise<void>;
  addSymbol: (symbol: string) => void;
  removeSymbol: (symbol: string) => void;
  symbols: string[];
}

interface UseStocksOptions {
  initialSymbols?: string[];
  autoRefresh?: boolean;
  refreshInterval?: number; // in milliseconds
}

/**
 * Hook for fetching and managing stock data
 *
 * @param options - Configuration options
 * @returns Stock data, loading state, error state, and control functions
 */
export function useStocks(options: UseStocksOptions = {}): UseStocksReturn {
  const {
    initialSymbols = DEFAULT_SYMBOLS,
    autoRefresh = false,
    refreshInterval = 60000, // 1 minute default
  } = options;

  // State management
  const [symbols, setSymbols] = useState<string[]>(initialSymbols);
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Ref to track mounted state and prevent state updates after unmount
  const isMountedRef = useRef<boolean>(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /**
   * Fetch stock data for all tracked symbols
   */
  const fetchStocks = useCallback(async () => {
    if (symbols.length === 0) {
      setStocks([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { stocks: fetchedStocks, errors } = await fetchMultipleStocks(symbols);

      if (!isMountedRef.current) return;

      setStocks(fetchedStocks);
      setLastUpdated(new Date());

      // Set error only if all requests failed
      if (errors.length > 0 && fetchedStocks.length === 0) {
        setError(`Failed to fetch stock data: ${errors.join(', ')}`);
      } else if (errors.length > 0) {
        // Partial failure - log but don't show as main error
        console.warn('Some stocks failed to fetch:', errors);
      }
    } catch (err) {
      if (!isMountedRef.current) return;

      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [symbols]);

  /**
   * Manual refresh function exposed to components
   */
  const refresh = useCallback(async () => {
    await fetchStocks();
  }, [fetchStocks]);

  /**
   * Add a new stock symbol to track
   */
  const addSymbol = useCallback((symbol: string) => {
    const normalizedSymbol = symbol.toUpperCase().trim();

    if (!normalizedSymbol) return;

    setSymbols((prev) => {
      // Don't add duplicates
      if (prev.includes(normalizedSymbol)) return prev;
      return [...prev, normalizedSymbol];
    });
  }, []);

  /**
   * Remove a stock symbol from tracking
   */
  const removeSymbol = useCallback((symbol: string) => {
    const normalizedSymbol = symbol.toUpperCase().trim();

    setSymbols((prev) => prev.filter((s) => s !== normalizedSymbol));
    setStocks((prev) => prev.filter((s) => s.symbol !== normalizedSymbol));
  }, []);

  // Initial fetch on mount and when symbols change
  useEffect(() => {
    fetchStocks();
  }, [fetchStocks]);

  // Auto-refresh setup
  useEffect(() => {
    if (autoRefresh && refreshInterval > 0) {
      intervalRef.current = setInterval(fetchStocks, refreshInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoRefresh, refreshInterval, fetchStocks]);

  // Cleanup on unmount
  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    stocks,
    loading,
    error,
    lastUpdated,
    refresh,
    addSymbol,
    removeSymbol,
    symbols,
  };
}
