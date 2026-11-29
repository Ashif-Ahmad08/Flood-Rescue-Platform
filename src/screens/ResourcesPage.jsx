// Resource inventory combines reusable roster cards and the demand planner.
import { DeploymentRecommendation } from "../components/DeploymentRecommendation.jsx";
import { useAppContext } from "../context/AppContext.jsx";
import { responseTeams, areas } from "../data/rescueData.js";
import { useDashboardStats } from "../features/dashboard/useDashboardStats.js";

export default function ResourcesPage() {
  const { locale, copy, requests } = useAppContext();
  // Share the dashboard's memoized demand calculations with the resource view.
  const stats = useDashboardStats(requests);

  return (
    <section className="route-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.resourcesPageTitle}</h1>
          <p className="heading-copy">{copy.resourcesPageCopy}</p>
        </div>
      </div>
      <div className="resource-grid">
        {responseTeams.map((team) => {
          // Resolve each team's area once so the roster label follows the selected language.
          const area = areas.find((entry) => entry.id === team.areaId);
          return (
            <article className="panel resource-card" key={team.id}>
              <div className="resource-card-top">
                <span className="resource-team-icon" aria-hidden="true">✚</span>
                <span className={`resource-status ${team.status}`}>{copy[team.status === "available" ? "teamStatusAvailable" : "teamStatusDeployed"]}</span>
              </div>
              <h2>{team.name}</h2>
              <p>{area?.name[locale]}</p>
              <div className="resource-meta"><span>{copy.base}</span><strong>{team.base}</strong></div>
              <div className="resource-meta"><span>{copy.eta}</span><strong>~{team.etaMinutes} {copy.minuteUnit}</strong></div>
            </article>
          );
        })}
      </div>
      {/* Pair neighborhood demand with a planning suggestion based on the busiest area. */}
      <div className="bottom-grid resources-bottom">
        <article className="panel demand-panel">
          <div className="panel-heading"><div><h2>{copy.demandTitle}</h2><p>{copy.demandSubtitle}</p></div></div>
          <div className="resource-demand">
            {stats.areaCounts.map((area) => (
              <div className="resource-demand-row" key={area.id}>
                <span>{area.name[locale]}</span><strong>{area.count}</strong>
                <small>{copy.openRequests}</small>
              </div>
            ))}
          </div>
        </article>
        <DeploymentRecommendation busiestArea={stats.busiestArea} recommendedTeam={stats.recommendedTeam} />
      </div>
      <p className="training-note">{copy.dispatchDisclaimer}</p>
    </section>
  );
}
