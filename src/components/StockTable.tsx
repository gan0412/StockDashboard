/**
 * StockTable Component
 *
 * Displays stock data in a responsive table format.
 * Features:
 * - Sortable columns
 * - Responsive design (cards on mobile, table on desktop)
 * - Visual indicators for price changes
 */

import { useState, useMemo } from 'react';
import { Stock, SortConfig } from '../types';
import {
  formatCurrency,
  formatPercent,
  formatChange,
  getChangeClass,
} from '../utils';

interface StockTableProps {
  stocks: Stock[];
  onRemove?: (symbol: string) => void;
}

// Sort icons as inline SVG components
const SortIcon = ({ direction }: { direction: 'asc' | 'desc' | null }) => (
  <span className="ml-1 inline-flex">
    {direction === 'asc' && (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
      </svg>
    )}
    {direction === 'desc' && (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    )}
    {direction === null && (
      <svg className="w-4 h-4 opacity-30" fill="currentColor" viewBox="0 0 20 20">
        <path d="M7 7l3-3 3 3m0 6l-3 3-3-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    )}
  </span>
);

// Change indicator with arrow
const ChangeIndicator = ({ value }: { value: number }) => (
  <span className={`inline-flex items-center ${getChangeClass(value)}`}>
    {value > 0 ? (
      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
      </svg>
    ) : value < 0 ? (
      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ) : (
      <span className="w-4 h-4 mr-1 inline-block text-center">-</span>
    )}
    {formatPercent(value)}
  </span>
);

export function StockTable({ stocks, onRemove }: StockTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Sort stocks based on current sort configuration
  const sortedStocks = useMemo(() => {
    if (!sortConfig) return stocks;

    return [...stocks].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      // Handle string comparison
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      // Handle number comparison
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc'
          ? aValue - bValue
          : bValue - aValue;
      }

      return 0;
    });
  }, [stocks, sortConfig]);

  // Handle column header click for sorting
  const handleSort = (key: keyof Stock) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return null; // Clear sort
    });
  };

  // Get sort direction for a column
  const getSortDirection = (key: keyof Stock) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction;
  };

  // Table header configuration
  const columns: { key: keyof Stock; label: string; sortable: boolean }[] = [
    { key: 'symbol', label: 'Symbol', sortable: true },
    { key: 'name', label: 'Company', sortable: true },
    { key: 'price', label: 'Price', sortable: true },
    { key: 'change', label: 'Change', sortable: true },
    { key: 'changePercent', label: '% Change', sortable: true },
  ];

  if (stocks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          No stocks to display. Add some symbols to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead>
            <tr>
              {columns.map(({ key, label, sortable }) => (
                <th
                  key={key}
                  className={`table-header ${sortable ? 'cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 select-none' : ''}`}
                  onClick={() => sortable && handleSort(key)}
                >
                  <div className="flex items-center">
                    {label}
                    {sortable && <SortIcon direction={getSortDirection(key)} />}
                  </div>
                </th>
              ))}
              {onRemove && <th className="table-header">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sortedStocks.map((stock) => (
              <tr
                key={stock.symbol}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="table-cell font-semibold text-primary-600 dark:text-primary-400">
                  {stock.symbol}
                </td>
                <td className="table-cell text-gray-600 dark:text-gray-300">
                  {stock.name}
                </td>
                <td className="table-cell font-mono font-medium">
                  {formatCurrency(stock.price)}
                </td>
                <td className="table-cell">
                  <span className={getChangeClass(stock.change)}>
                    {formatChange(stock.change)}
                  </span>
                </td>
                <td className="table-cell">
                  <ChangeIndicator value={stock.changePercent} />
                </td>
                {onRemove && (
                  <td className="table-cell">
                    <button
                      onClick={() => onRemove(stock.symbol)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                      aria-label={`Remove ${stock.symbol}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {sortedStocks.map((stock) => (
          <div
            key={stock.symbol}
            className="card p-4 animate-fade-in"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-primary-600 dark:text-primary-400">
                  {stock.symbol}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-[200px]">
                  {stock.name}
                </p>
              </div>
              {onRemove && (
                <button
                  onClick={() => onRemove(stock.symbol)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  aria-label={`Remove ${stock.symbol}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <div className="flex justify-between items-end">
              <div className="font-mono text-2xl font-bold">
                {formatCurrency(stock.price)}
              </div>
              <div className="text-right">
                <div className={`text-sm ${getChangeClass(stock.change)}`}>
                  {formatChange(stock.change)}
                </div>
                <ChangeIndicator value={stock.changePercent} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
