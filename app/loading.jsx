// Shared route loading UI appears during App Router navigations that suspend.
export default function Loading() {
  return <section className="panel loading-panel" role="status">Loading flood-response data…</section>;
}
