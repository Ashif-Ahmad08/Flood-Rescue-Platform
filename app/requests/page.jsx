"use client";

// Search-param hooks need a Suspense boundary for statically rendered App Router pages.
import { Suspense } from "react";
import RequestsPage from "../../src/screens/RequestsPage.jsx";

export default function RescueRequestsRoute() {
  return (
    <Suspense fallback={<section className="panel loading-panel" role="status">Loading rescue requests…</section>}>
      <RequestsPage />
    </Suspense>
  );
}
