/**
 * ErrorMessage Component
 *
 * Displays error messages with optional retry functionality.
 * Styled to be visible but not alarming.
 */

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  title?: string;
}

export function ErrorMessage({
  message,
  onRetry,
  title = 'Something went wrong',
}: ErrorMessageProps) {
  return (
    <div
      className="w-full max-w-lg mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 animate-fade-in"
      role="alert"
    >
      <div className="flex items-start">
        {/* Error icon */}
        <div className="flex-shrink-0">
          <svg
            className="w-6 h-6 text-red-500 dark:text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Error content */}
        <div className="ml-4 flex-1">
          <h3 className="text-lg font-semibold text-red-800 dark:text-red-300">
            {title}
          </h3>
          <p className="mt-1 text-sm text-red-700 dark:text-red-400">
            {message}
          </p>

          {/* Retry button */}
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/40 hover:bg-red-200 dark:hover:bg-red-900/60 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * ApiKeyMissing Component
 *
 * Special error message for missing API key configuration.
 */
export function ApiKeyMissing() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg
            className="w-6 h-6 text-amber-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <div className="ml-4">
          <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300">
            API Key Required
          </h3>
          <div className="mt-2 text-sm text-amber-700 dark:text-amber-400 space-y-2">
            <p>
              To fetch real-time stock data, you need to configure a Finnhub API key.
            </p>
            <ol className="list-decimal list-inside space-y-1 mt-3">
              <li>
                Get a free API key from{' '}
                <a
                  href="https://finnhub.io/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-amber-900 dark:hover:text-amber-200"
                >
                  finnhub.io
                </a>
              </li>
              <li>
                Create a <code className="bg-amber-200/50 dark:bg-amber-900/50 px-1 rounded">.env</code> file in the project root
              </li>
              <li>
                Add your key:{' '}
                <code className="bg-amber-200/50 dark:bg-amber-900/50 px-1 rounded">
                  VITE_FINNHUB_API_KEY=your_api_key_here
                </code>
              </li>
              <li>Restart the development server</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
