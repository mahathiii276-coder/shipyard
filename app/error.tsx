"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <main className="not-found">
      <p className="eyebrow">SHIPYARD</p>
      <h1>Something went wrong</h1>
      <p>We could not load this page. Please try again.</p>
      <button type="button" className="back-button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
