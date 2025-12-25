/**
 * LoadingSpinner Component
 *
 * Displays a loading indicator during data fetching.
 * Includes optional message and different sizes.
 */

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
}

const sizeClasses = {
  small: 'w-5 h-5',
  medium: 'w-8 h-8',
  large: 'w-12 h-12',
};

export function LoadingSpinner({ size = 'medium', message }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div
        className={`${sizeClasses[size]} border-4 border-gray-200 dark:border-gray-700 border-t-primary-500 rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {message && (
        <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * TableSkeleton Component
 *
 * Displays a skeleton loader that mimics the table structure
 * while data is being fetched.
 */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="w-full animate-pulse">
      {/* Desktop skeleton */}
      <div className="hidden md:block">
        <div className="bg-gray-100 dark:bg-gray-800 h-12 rounded-t-lg mb-2" />
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 py-4 border-b border-gray-200 dark:border-gray-700"
          >
            <div className="skeleton h-4 w-16" />
            <div className="skeleton h-4 w-32" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-4 w-16" />
            <div className="skeleton h-4 w-20" />
          </div>
        ))}
      </div>

      {/* Mobile skeleton */}
      <div className="md:hidden space-y-4">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="card p-4 space-y-3">
            <div className="flex justify-between">
              <div className="skeleton h-5 w-16" />
              <div className="skeleton h-4 w-4" />
            </div>
            <div className="skeleton h-4 w-32" />
            <div className="flex justify-between items-end">
              <div className="skeleton h-8 w-24" />
              <div className="space-y-2">
                <div className="skeleton h-4 w-16" />
                <div className="skeleton h-4 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
