"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Public page error", error.digest);
  }, [error.digest]);
  return (
    <main className="not-found-page container-shell">
      <p className="eyebrow">
        <span className="eyebrow-dot" /> A small detour
      </p>
      <h1>
        That didn’t
        <br />
        <span>go to plan.</span>
      </h1>
      <p>We could not load this page just now. Please try once more.</p>
      <button className="button button-lime" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
