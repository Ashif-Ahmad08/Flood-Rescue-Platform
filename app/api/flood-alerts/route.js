const CWC_ORIGIN = "https://ffs.india-water.gov.in";
const WARNING_FEED_URL = `${CWC_ORIGIN}/ffm/api/station-water-level-above-warning/`;
const STATION_DETAILS_URL = `${CWC_ORIGIN}/iam/api/layer-station/`;
const REQUEST_TIMEOUT_MS = 15000;
const VALID_STATUSES = new Set(["NORMAL", "WARNING", "DANGER", "EXTREME"]);

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`CWC returned HTTP ${response.status} for ${url}`);
  }

  return response.json();
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export async function GET() {
  try {
    const warnings = await fetchJson(WARNING_FEED_URL);
    if (!Array.isArray(warnings)) {
      throw new Error("CWC warning feed did not return a list.");
    }

    const alerts = await Promise.all(warnings.map(async (warning) => {
      if (
        !isRecord(warning)
        || typeof warning.stationCode !== "string"
        || !/^[a-zA-Z0-9-]+$/.test(warning.stationCode)
        || !VALID_STATUSES.has(warning.status)
        || (
          warning.trend !== undefined
          && warning.trend !== null
          && typeof warning.trend !== "string"
        )
      ) {
        throw new Error("CWC warning feed returned an invalid station record.");
      }

      const station = await fetchJson(
        `${STATION_DETAILS_URL}${encodeURIComponent(warning.stationCode)}`,
      );
      if (!isRecord(station) || station.stationCode !== warning.stationCode) {
        throw new Error(`CWC station details are missing for ${warning.stationCode}.`);
      }

      return {
        stationCode: warning.stationCode,
        status: warning.status,
        trend: typeof warning.trend === "string" ? warning.trend : "UNKNOWN",
        reading: typeof warning.value === "number" && Number.isFinite(warning.value)
          ? warning.value
          : null,
        stationName: typeof station.name === "string" && station.name.trim()
          ? station.name.trim()
          : null,
        latitude: typeof station.lat === "number"
          && Number.isFinite(station.lat)
          && station.lat >= -90
          && station.lat <= 90
          ? station.lat
          : null,
        longitude: typeof station.lon === "number"
          && Number.isFinite(station.lon)
          && station.lon >= -180
          && station.lon <= 180
          ? station.lon
          : null,
      };
    }));

    return Response.json(
      { retrievedAt: new Date().toISOString(), alerts },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Could not retrieve official CWC flood alerts:", error);
    return Response.json(
      { error: "Official CWC flood alerts are temporarily unavailable." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
