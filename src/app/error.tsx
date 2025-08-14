"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center text-white p-6">
      <div className="bg-gray-900 rounded-lg shadow-lg p-8 max-w-sm w-full flex flex-col items-center gap-6">
        <h2 className="text-xl font-semibold text-red-400">
          Something went wrong!
        </h2>
        <button
          onClick={() => reset()}
          className="px-5 py-2 bg-indigo-500 hover:bg-indigo-400 rounded-lg shadow transition duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
