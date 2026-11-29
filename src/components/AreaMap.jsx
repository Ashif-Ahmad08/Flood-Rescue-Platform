// This CSS-built schematic deliberately avoids implying live GIS or GPS data.
import { areas } from "../data/rescueData.js";
import { useAppContext } from "../context/AppContext.jsx";

export function AreaMap({ areaCounts, compact = false }) {
  const { locale, copy } = useAppContext();

  return (
    <div
      className={`map-canvas ${compact ? "map-canvas-compact" : ""}`}
      role="group"
      aria-label={copy.mapSubtitle}
    >
      <div className="map-water water-one" aria-hidden="true" />
      <div className="map-water water-two" aria-hidden="true" />
      <div className="map-road road-h road-h1" aria-hidden="true" />
      <div className="map-road road-h road-h2" aria-hidden="true" />
      <div className="map-road road-h road-h3" aria-hidden="true" />
      <div className="map-road road-h road-h4" aria-hidden="true" />
      <div className="map-road road-v road-v1" aria-hidden="true" />
      <div className="map-road road-v road-v2" aria-hidden="true" />
      <div className="map-road road-v road-v3" aria-hidden="true" />
      <div className="map-road road-v road-v4" aria-hidden="true" />
      <div className="map-road road-diagonal" aria-hidden="true" />
      {areas.map((area) => (
        <span className={`map-label label-${area.id}`} key={`label-${area.id}`}>
          {area.name[locale].toLocaleUpperCase(locale === "hi" ? "hi-IN" : "en-IN")}
        </span>
      ))}
      <span className="map-road-name road-name-one">{copy.roadSangam}</span>
      <span className="map-road-name road-name-two">{copy.roadTriveni}</span>
      {areas.map((area) => {
        const stats = areaCounts.find((entry) => entry.id === area.id);
        const priorityClass = stats?.hasCritical ? "cluster-critical" : stats?.hasHigh ? "cluster-high" : "cluster-medium";
        const areaName = area.name[locale];
        return (
          <a
            className={`map-marker ${area.position} ${priorityClass}`}
            key={area.id}
            aria-label={copy.openMapArea.replace("{area}", areaName)}
            href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${area.name.en}, Lucknow, Uttar Pradesh, India`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{stats?.count ?? 0}</span>
          </a>
        );
      })}
      <span className="unit-marker unit-one" aria-label={copy.mapLegendTeam}>✚</span>
      <span className="unit-marker unit-two" aria-label={copy.mapLegendTeam}>✚</span>
      <div className="map-legend" aria-label={copy.mapLegend}>
        <span><i className="legend-dot critical" />{copy.mapLegendCritical}</span>
        <span><i className="legend-dot high" />{copy.mapLegendHigh}</span>
        <span><i className="legend-dot medium" />{copy.mapLegendMedium}</span>
        <span><i className="legend-dot team" />{copy.mapLegendTeam}</span>
      </div>
    </div>
  );
}
