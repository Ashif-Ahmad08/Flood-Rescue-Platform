// RequestCard keeps triage actions reusable on the dashboard and request page.
import { areas } from "../data/rescueData.js";
import { useAppContext } from "../context/AppContext.jsx";

export function RequestCard({ request, onReview }) {
  const { locale, copy } = useAppContext();
  const area = areas.find((entry) => entry.id === request.areaId);
  const priorityLabel = copy[`tag${request.priority[0].toUpperCase()}${request.priority.slice(1)}`];
  const peopleUnit = request.people === 1 ? copy.personSingular : copy.peopleUnit;
  const locationLabel = request.settlementName
    ? `${request.settlementName} · ${request.districtName}, ${request.stateName}`
    : area?.name[locale];
  const timeLabel = request.time === "justNow"
    ? copy.justNow
    : new Intl.RelativeTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { numeric: "auto" })
      .format(-request.ageMinutes, "minute");

  return (
    <article className="request-row">
      <span className="request-avatar" aria-hidden="true">
        {request.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
      </span>
      <div className="request-person">
        <strong>{request.name}<span className="request-id">· {request.id}</span></strong>
        <small>
          {locationLabel} · {locale === "hi" ? request.detailHi : request.detailEn}
          {" · "}{new Intl.NumberFormat(locale === "hi" ? "hi-IN" : "en-IN").format(request.people)} {peopleUnit}
        </small>
        {request.phone && <small className="request-contact">{copy.contactPhone}: {request.phone}</small>}
      </div>
      <div className="request-right">
        <span className={`priority-tag ${request.priority}`}>{priorityLabel}</span>
        <span className={`request-time ${request.reviewed ? "reviewed-time" : ""}`}>
          {request.reviewed ? `${copy.reviewed} · ` : ""}{timeLabel}
        </span>
        {onReview && !request.reviewed && (
          <button className="review-request-button" type="button" onClick={() => onReview(request.id)}>
            {copy.markReviewed}
          </button>
        )}
      </div>
    </article>
  );
}
