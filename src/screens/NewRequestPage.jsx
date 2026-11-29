// A dedicated view keeps citizen intake separate from request triage.
import RequestForm from "../features/requests/RequestForm.jsx";

export default function NewRequestPage({ states }) {
  // Reuse the shared intake form with the state options prepared by the route.
  return <RequestForm states={states} />;
}
