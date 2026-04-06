"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 text-white text-center px-4">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-neutral-400">
        {error.message || "Please try again."}
      </p>

      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-white px-4 py-2 text-black text-sm"
      >
        Try again
      </button>
    </main>
  );
}