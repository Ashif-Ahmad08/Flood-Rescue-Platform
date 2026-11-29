// Review is deliberately a confirmation step; this demo cannot dispatch real teams.
import { useState } from "react";
import { formatMessage } from "../i18n/translations.js";
import { useAppContext } from "../context/AppContext.jsx";
import { useToast } from "./ToastViewport.jsx";

export function DeploymentRecommendation({ busiestArea, recommendedTeam }) {
  const { locale, copy } = useAppContext();
  const { showToast } = useToast();
  const [reviewing, setReviewing] = useState(false);
  const areaName = busiestArea?.name[locale] ?? "";
  const teamName = recommendedTeam?.name ?? "District response team";

  return (
    <article className="panel recommendation-panel">
      <div className="recommendation-title">
        <span className="sparkle" aria-hidden="true">✦</span>
        <span>{copy.plannerLabel}</span>
        <span className="beta-tag">{copy.beta}</span>
      </div>
      <h2>{copy.recommendedMove}</h2>
      <p className="recommendation-copy">
        {formatMessage(copy.recommendBody, { area: areaName, count: busiestArea?.count ?? 0 })}
      </p>
      <div className="recommendation-route">
        <span className="route-start" aria-hidden="true">●</span>
        <span className="route-line" aria-hidden="true" />
        <span className="route-end" aria-hidden="true">◆</span>
        <span>
          <strong>{teamName}</strong>
          <small>{recommendedTeam?.base ?? copy.responseZone} <span aria-hidden="true">→</span> {areaName}</small>
        </span>
        <span className="route-eta">~{recommendedTeam?.etaMinutes ?? 0} {copy.minuteUnit}</span>
      </div>
      <button className="recommendation-button" type="button" onClick={() => setReviewing(true)}>
        {copy.reviewDeployment} <span aria-hidden="true">→</span>
      </button>
      <div className="recommendation-note">{copy.plannerNote}</div>
      {reviewing && (
        <div className="dialog-backdrop">
          <section className="request-dialog compact-dialog" role="dialog" aria-modal="true" aria-labelledby="deployment-title">
            <div className="dialog-header">
              <div><div className="eyebrow"><span className="eyebrow-line" />{copy.plannerLabel}</div><h2 id="deployment-title">{copy.reviewDeployment}</h2></div>
              <button className="dialog-close" type="button" aria-label={copy.cancel} onClick={() => setReviewing(false)}>×</button>
            </div>
            <p className="dialog-description">{copy.recommendBody.replace("{area}", areaName).replace("{count}", String(busiestArea?.count ?? 0))}</p>
            <div className="action-detail">
              <span className="action-detail-icon" aria-hidden="true">✚</span>
              <span><strong>{teamName}</strong><small>{recommendedTeam?.base} → {areaName} · ~{recommendedTeam?.etaMinutes} {copy.minuteUnit}</small></span>
            </div>
            <div className="demo-note">{copy.dispatchDisclaimer}</div>
            <div className="dialog-actions">
              <button className="secondary-button" type="button" onClick={() => setReviewing(false)}>{copy.cancel}</button>
              <button
                className="primary-button"
                type="button"
                onClick={() => {
                  setReviewing(false);
                  showToast(formatMessage(copy.dispatchToast, { team: teamName }));
                }}
              >{copy.confirmDemo}</button>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
