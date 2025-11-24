'use client';

import { Button } from '@/components/ui/button';

interface ErrorFallbackProps {
  error?: Error;
  resetErrorBoundary?: () => void;
}

export function ErrorFallback({ error }: ErrorFallbackProps) {
  const handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-8">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          We encountered an unexpected error. Please try reloading the page.
        </p>
        {error && process.env.NODE_ENV === 'development' && (
          <p className="mt-4 text-xs text-red-600 dark:text-red-400">
            {error.message}
          </p>
        )}
      </div>
      <Button onClick={handleReload} variant="default">
        Reload Page
      </Button>
    </div>
  );
}
