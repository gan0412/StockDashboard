/**
 * Stock Dashboard Application
 *
 * Main application component that orchestrates all features:
 * - Stock data fetching and display
 * - Search and add new stocks
 * - Auto-refresh functionality
 * - Dark mode support
 * - Responsive design
 */

import { useState, useCallback } from 'react';
import {
  Header,
  Footer,
  StockTable,
  SearchBar,
  TableSkeleton,
  ErrorMessage,
  ApiKeyMissing,
} from './components';
import { useStocks, useDarkMode } from './hooks';

// Refresh interval for auto-refresh (30 seconds)
const REFRESH_INTERVAL_MS = 30000;

function App() {
  // State for auto-refresh toggle
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(false);

  // Custom hooks for data and theme management
  const {
    stocks,
    loading,
    error,
    lastUpdated,
    refresh,
    addSymbol,
    removeSymbol,
    symbols,
  } = useStocks({
    autoRefresh: autoRefreshEnabled,
    refreshInterval: REFRESH_INTERVAL_MS,
  });

  const { isDark, toggle: toggleDarkMode } = useDarkMode();

  // Toggle auto-refresh
  const handleToggleAutoRefresh = useCallback(() => {
    setAutoRefreshEnabled((prev) => !prev);
  }, []);

  // Check if error is due to missing API key
  const isApiKeyError = error?.includes('API key');

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header with controls */}
      <Header
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
        lastUpdated={lastUpdated}
        onRefresh={refresh}
        loading={loading}
        autoRefresh={autoRefreshEnabled}
        onToggleAutoRefresh={handleToggleAutoRefresh}
      />

      {/* Main content area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search section */}
        <section className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Stock Watchlist
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {symbols.length} {symbols.length === 1 ? 'stock' : 'stocks'} tracked
              </p>
            </div>
            <SearchBar
              onAdd={addSymbol}
              existingSymbols={symbols}
              disabled={loading}
            />
          </div>
        </section>

        {/* Error handling */}
        {error && !loading && (
          <section className="mb-6">
            {isApiKeyError ? (
              <ApiKeyMissing />
            ) : (
              <ErrorMessage
                message={error}
                onRetry={refresh}
                title="Failed to load stock data"
              />
            )}
          </section>
        )}

        {/* Stock data table/cards */}
        <section className="card overflow-hidden">
          {loading && stocks.length === 0 ? (
            <div className="p-4 sm:p-6">
              <TableSkeleton rows={10} />
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <StockTable stocks={stocks} onRemove={removeSymbol} />
            </div>
          )}
        </section>

        {/* Info section */}
        {!loading && stocks.length > 0 && (
          <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Summary cards */}
            <SummaryCard
              title="Market Overview"
              value={`${stocks.filter((s) => s.changePercent > 0).length}/${stocks.length}`}
              subtitle="stocks up today"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              color="green"
            />
            <SummaryCard
              title="Top Gainer"
              value={getTopGainer(stocks)?.symbol || '-'}
              subtitle={getTopGainer(stocks) ? `+${getTopGainer(stocks)!.changePercent.toFixed(2)}%` : 'No data'}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              }
              color="green"
            />
            <SummaryCard
              title="Top Loser"
              value={getTopLoser(stocks)?.symbol || '-'}
              subtitle={getTopLoser(stocks) ? `${getTopLoser(stocks)!.changePercent.toFixed(2)}%` : 'No data'}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              }
              color="red"
            />
          </section>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

// Helper functions
function getTopGainer(stocks: { symbol: string; changePercent: number }[]) {
  if (stocks.length === 0) return null;
  return stocks.reduce((max, stock) =>
    stock.changePercent > max.changePercent ? stock : max
  );
}

function getTopLoser(stocks: { symbol: string; changePercent: number }[]) {
  if (stocks.length === 0) return null;
  return stocks.reduce((min, stock) =>
    stock.changePercent < min.changePercent ? stock : min
  );
}

// Summary Card Component
interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: 'green' | 'red' | 'blue';
}

function SummaryCard({ title, value, subtitle, icon, color }: SummaryCardProps) {
  const colorClasses = {
    green: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    red: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  };

  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {title}
          </p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {value}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
