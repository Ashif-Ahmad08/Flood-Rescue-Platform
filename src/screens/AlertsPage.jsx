"use client";

import { useCallback, useEffect, useState } from "react";
import { formatMessage } from "../i18n/translations.js";
import { useAppContext } from "../context/AppContext.jsx";

function formatRetrievedAt(value, locale) {
  if (!value) return "";
  // CWC timestamps are displayed in India Standard Time for local operators.
  return new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function AlertsPage() {
  const { copy, locale } = useAppContext();
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch current alerts; background refreshes leave the existing view visible.
  const refreshAlerts = useCallback(async (background = false) => {
    if (!background) setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/flood-alerts", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || copy.alertsUnavailable);
      }
      if (!Array.isArray(payload.alerts) || typeof payload.retrievedAt !== "string") {
        throw new Error(copy.alertsUnavailable);
      }
      setResult(payload);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : copy.alertsUnavailable);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [copy.alertsUnavailable]);

  useEffect(() => {
    // Refresh every five minutes and stop polling when this page unmounts.
    refreshAlerts();
    const refreshTimer = window.setInterval(() => refreshAlerts(true), 5 * 60 * 1000);
    return () => window.clearInterval(refreshTimer);
  }, [refreshAlerts]);

  return (
    <section className="route-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.nationalScope}</div>
          <h1>{copy.alertsPageTitle}</h1>
          <p className="heading-copy">{copy.alertsPageCopy}</p>
        </div>
        <button className="primary-button" type="button" onClick={() => refreshAlerts()} disabled={loading}>
          {loading ? copy.refreshingAlerts : copy.refreshAlerts}
        </button>
      </div>

      <section className="panel alerts-source">
        <div>
          <strong>{copy.officialSource}</strong>
          <p>{copy.alertsSourceCopy}</p>
          <a href="https://ffs.india-water.gov.in/#/" target="_blank" rel="noreferrer">
            {copy.openCwcPortal} <span aria-hidden="true">↗</span>
          </a>
        </div>
        {result && (
          <span className="alerts-checked">
            {copy.checkedAt}: {formatRetrievedAt(result.retrievedAt, locale)} IST
          </span>
        )}
      </section>

      {/* Show loading, error, empty, or active-alert content as distinct states. */}
      {loading && <div className="panel alerts-message" role="status">{copy.loadingAlerts}</div>}

      {!loading && error && (
        <div className="panel alerts-message alerts-error" role="alert">
          <strong>{copy.alertsUnavailable}</strong>
          {error !== copy.alertsUnavailable && <p>{error}</p>}
        </div>
      )}

      {!loading && !error && result?.alerts.length === 0 && (
        <div className="panel alerts-message">{copy.noActiveAlerts}</div>
      )}

      {!loading && !error && result?.alerts.length > 0 && (
        <div className="alerts-list" aria-label={copy.activeCwcAlerts}>
          {result.alerts.map((alert) => {
            const latitude = alert.latitude?.toFixed(4);
            const longitude = alert.longitude?.toFixed(4);
            // Only offer a map link when both coordinates are available.
            const mapUrl = alert.latitude !== null && alert.longitude !== null
              ? `https://www.openstreetmap.org/?mlat=${alert.latitude}&mlon=${alert.longitude}#map=12/${alert.latitude}/${alert.longitude}`
              : null;

            return (
              <article className="panel flood-alert-card" key={alert.stationCode}>
                <div className="flood-alert-heading">
                  <div>
                    <span className={`flood-alert-status status-${alert.status.toLowerCase()}`}>
                      {copy[`floodStatus${alert.status}`] || alert.status}
                    </span>
                    <h2>{alert.stationName || alert.stationCode}</h2>
                    <p>{copy.stationCode}: {alert.stationCode}</p>
                  </div>
                  <span className="flood-alert-icon" aria-hidden="true">!</span>
                </div>
                <div className="flood-alert-details">
                  <span>
                    {copy.waterLevelTrend}: {copy[`trend${alert.trend}`] || alert.trend}
                  </span>
                  {alert.reading !== null && (
                    <span>
                      {formatMessage(copy.gaugeReading, { value: alert.reading })}
                    </span>
                  )}
                  {mapUrl ? (
                    <a href={mapUrl} target="_blank" rel="noreferrer">
                      {formatMessage(copy.viewStationOnMap, {
                        latitude,
                        longitude,
                      })}
                    </a>
                  ) : (
                    <span>{copy.stationCoordinatesUnavailable}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="alerts-disclaimer">{copy.alertsDisclaimer}</p>
    </section>
  );
}
