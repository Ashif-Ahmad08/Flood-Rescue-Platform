// Demand insights reuse the same derived counts and schematic area map.
import { AreaDemand } from "../components/AreaDemand.jsx";
import { AreaMap } from "../components/AreaMap.jsx";
import { useAppContext } from "../context/AppContext.jsx";
import { useDashboardStats } from "../features/dashboard/useDashboardStats.js";

export default function InsightsPage() {
  const { copy, requests } = useAppContext();
  // Reuse dashboard calculations so all views display the same request totals.
  const stats = useDashboardStats(requests);

  return (
    <section className="route-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.insightsPageTitle}</h1>
          <p className="heading-copy">{copy.insightsPageCopy}</p>
        </div>
      </div>
      {/* The map and area summary are two views of the same aggregated data. */}
      <div className="insights-grid">
        <article className="panel map-panel">
          <div className="panel-heading"><div><h2>{copy.requestActivity}</h2><p>{copy.mapSubtitle}</p></div></div>
          <div className="map-toolbar"><div className="map-location"><span className="location-dot" />{copy.mapPlace}</div></div>
          <AreaMap areaCounts={stats.areaCounts} />
        </article>
        <article className="panel demand-panel insights-demand">
          <div className="panel-heading"><div><h2>{copy.demandTitle}</h2><p>{copy.demandSubtitle}</p></div></div>
          <AreaDemand areaCounts={stats.areaCounts} />
          <div className="insight-summary">
            <strong>{stats.openCount}</strong><span>{copy.openRequests}</span>
            <strong>{stats.criticalCount}</strong><span>{copy.criticalPriority}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
