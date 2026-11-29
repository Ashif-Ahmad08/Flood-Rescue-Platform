// A reusable bar list gives the dashboard and insights route the same totals.
import { useAppContext } from "../context/AppContext.jsx";

export function AreaDemand({ areaCounts }) {
  const { locale, copy } = useAppContext();
  const maximum = Math.max(1, ...areaCounts.map((area) => area.count));

  return (
    <div className="demand-rows">
      {areaCounts.map((area) => (
        <div className="demand-row" key={area.id}>
          <span className="demand-area">{area.name[locale]}</span>
          <span className="demand-track" aria-hidden="true">
            <span
              className={`demand-fill ${area.position}`}
              style={{ display: "block", width: `${Math.round(area.count / maximum * 100)}%` }}
            />
          </span>
          <span className="demand-number" aria-label={`${area.count} ${copy.openRequests}`}>
            {area.count}
          </span>
        </div>
      ))}
    </div>
  );
}
