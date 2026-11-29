"use client";

// Route errors are logged for operators and can be retried without a full reload.
import { useEffect } from "react";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Flood response route failed to render:", error);
  }, [error]);

  return (
    <section className="panel not-found" role="alert">
      <h1>Something went wrong</h1>
      <p>The response workspace could not load this view.</p>
      <button className="primary-button" onClick={reset} type="button">Try again</button>
    </section>
  );
}
