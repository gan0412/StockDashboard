/**
 * Footer Component
 *
 * Simple footer with data source attribution.
 */

export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500 dark:text-gray-400">
          <p>
            Stock data provided by{' '}
            <a
              href="https://finnhub.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 dark:text-primary-400 hover:underline"
            >
              Finnhub
            </a>
          </p>
          <p>
            Data is delayed up to 15 minutes
          </p>
        </div>
      </div>
    </footer>
  );
}
