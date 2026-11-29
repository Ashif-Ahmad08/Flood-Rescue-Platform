// The overview composes independent metrics, map, triage, and planner components.
import { useCallback } from "react";
import Link from "next/link";
import { AreaDemand } from "../components/AreaDemand.jsx";
import { AreaMap } from "../components/AreaMap.jsx";
import { DeploymentRecommendation } from "../components/DeploymentRecommendation.jsx";
import { MetricCard } from "../components/MetricCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";
import { RequestList } from "../features/requests/RequestList.jsx";
import { useDashboardStats } from "../features/dashboard/useDashboardStats.js";
import { useTimeGreeting } from "../features/dashboard/useTimeGreeting.js";
import { useToast } from "../components/ToastViewport.jsx";

export default function DashboardPage() {
  const { copy, requests, markReviewed } = useAppContext();
  const { showToast } = useToast();
  const stats = useDashboardStats(requests);
  const greeting = useTimeGreeting();

  // Keep the review action stable while passing it to each request row.
  const reviewRequest = useCallback((requestId) => {
    markReviewed(requestId);
    showToast(copy.reviewToast);
  }, [copy.reviewToast, markReviewed, showToast]);

  return (
    <div className="dashboard-page">
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{greeting.text} <span aria-hidden="true">{greeting.period === "night" ? "☾" : "☀"}</span></h1>
          <p className="heading-copy">{copy.overviewSubtitle}</p>
        </div>
        <Link className="primary-button" href="/requests/new"><span aria-hidden="true">＋</span>{copy.newRequest}</Link>
      </section>

      {/* Summarize current operational counts before the detailed panels. */}
      <section className="metric-grid" aria-label={copy.openRequests}>
        <MetricCard label={copy.openRequests} value={stats.openCount} note={copy.areaCoverageNote} icon="↗" tone="blue" />
        <MetricCard label={copy.criticalPriority} value={stats.criticalCount} note={copy.needsAttention} icon="!" tone="coral" />
        <MetricCard label={copy.teamsDeployed} value={<>01<span className="value-suffix"> / 04</span></>} note={`03 ${copy.teamsAvailable}`} icon="⌁" tone="green" />
        <MetricCard label={copy.averageResponse} value={<>18<span className="value-unit"> {copy.minuteUnit}</span></>} note={copy.sinceYesterday} icon="◷" tone="violet" />
      </section>

      {/* Place location activity beside the queue that needs operator attention. */}
      <section className="operations-grid" aria-label={copy.requestActivity}>
        <article className="panel map-panel">
          <div className="panel-heading">
            <div><h2>{copy.requestActivity}</h2><p>{copy.mapSubtitle}</p></div>
            <span className="select-button">{copy.lastSixHours}</span>
          </div>
          <div className="map-toolbar">
            <div className="map-location"><span className="location-dot" />{copy.mapPlace}</div>
          </div>
          <AreaMap areaCounts={stats.areaCounts} />
          <div className="map-footer">
            <span><span className="footer-live-dot" />{copy.updatedNow}</span>
            <Link href="/insights">{copy.viewDemand} <span aria-hidden="true">→</span></Link>
          </div>
        </article>

        <article className="panel priority-panel">
          <div className="panel-heading priority-heading">
            <div><h2>{copy.priorityRequests} <span className="heading-count">{stats.criticalCount}</span></h2><p>{copy.prioritySubtitle}</p></div>
            <Link className="text-button" href="/requests">{copy.viewAll} <span aria-hidden="true">→</span></Link>
          </div>
          <RequestList
            requests={stats.priorityRequests}
            limit={5}
            onReview={reviewRequest}
          />
          <Link className="all-requests-button" href="/requests">{copy.viewAllRequests} <span aria-hidden="true">→</span></Link>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel demand-panel">
          <div className="panel-heading"><div><h2>{copy.demandTitle}</h2><p>{copy.demandSubtitle}</p></div></div>
          <AreaDemand areaCounts={stats.areaCounts} />
        </article>
        <DeploymentRecommendation busiestArea={stats.busiestArea} recommendedTeam={stats.recommendedTeam} />
      </section>
    </div>
  );
}
