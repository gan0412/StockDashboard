/**
 * SearchBar Component
 *
 * Provides stock symbol search functionality with validation
 * and user feedback.
 */

import { useState, FormEvent, ChangeEvent } from 'react';

interface SearchBarProps {
  onAdd: (symbol: string) => void;
  existingSymbols: string[];
  disabled?: boolean;
}

export function SearchBar({ onAdd, existingSymbols, disabled = false }: SearchBarProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Validate stock symbol format
  const validateSymbol = (symbol: string): string | null => {
    if (!symbol) {
      return 'Please enter a stock symbol';
    }

    // Stock symbols are typically 1-5 uppercase letters
    const symbolRegex = /^[A-Z]{1,5}$/;
    if (!symbolRegex.test(symbol.toUpperCase())) {
      return 'Invalid symbol format (use 1-5 letters, e.g., AAPL)';
    }

    if (existingSymbols.includes(symbol.toUpperCase())) {
      return `${symbol.toUpperCase()} is already in your watchlist`;
    }

    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmed = input.trim().toUpperCase();
    const validationError = validateSymbol(trimmed);

    if (validationError) {
      setError(validationError);
      return;
    }

    onAdd(trimmed);
    setInput('');
    setError(null);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (error) setError(null); // Clear error on input change
  };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={handleChange}
            placeholder="Enter stock symbol (e.g., AAPL)"
            className={`input uppercase ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
            disabled={disabled}
            maxLength={5}
            aria-label="Stock symbol input"
            aria-describedby={error ? 'search-error' : undefined}
          />
          {/* Search icon */}
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
        <button
          type="submit"
          className="btn-primary flex items-center gap-2"
          disabled={disabled || !input.trim()}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="hidden sm:inline">Add</span>
        </button>
      </form>

      {/* Error message */}
      {error && (
        <p
          id="search-error"
          className="mt-2 text-sm text-red-500 dark:text-red-400 animate-fade-in"
          role="alert"
        >
          {error}
        </p>
      )}

      {/* Helper text */}
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        Enter a valid stock ticker symbol (e.g., AAPL, GOOGL, MSFT)
      </p>
    </div>
  );
}
