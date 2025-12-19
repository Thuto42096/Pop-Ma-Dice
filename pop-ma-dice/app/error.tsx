'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-900 to-green-700">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">500</h1>
        <p className="text-2xl text-green-100 mb-8">Something went wrong</p>
        <button
          onClick={() => reset()}
          className="inline-block px-6 py-3 bg-yellow-400 text-green-900 font-bold rounded-lg hover:bg-yellow-300 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

