// One request-list component supports compact dashboard and full queue views.
import { RequestCard } from "../../components/RequestCard.jsx";
import { useAppContext } from "../../context/AppContext.jsx";

export function RequestList({ requests, limit, onReview }) {
  const { copy } = useAppContext();
  const visibleRequests = typeof limit === "number" ? requests.slice(0, limit) : requests;

  if (visibleRequests.length === 0) {
    return <p className="empty-state">{copy.noRequests}</p>;
  }

  return (
    <div className="request-list" aria-live="polite">
      {visibleRequests.map((request) => (
        <RequestCard key={request.id} request={request} onReview={onReview} />
      ))}
    </div>
  );
}
