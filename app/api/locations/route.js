// This Route Handler serves the current state directory and state-specific district lists.
import {
  getDistrictOptions,
  getStateOptions,
  locationDataVersion,
} from "../../../src/data/indiaLocations.js";

export async function GET(request) {
  const stateId = new URL(request.url).searchParams.get("stateId");
  if (!stateId) {
    return Response.json({
      dataVersion: locationDataVersion,
      states: getStateOptions(),
    }, { headers: { "Cache-Control": "public, max-age=3600" } });
  }

  const districts = getDistrictOptions(stateId);
  if (!districts) {
    return Response.json({ error: "Unknown State/UT." }, { status: 400 });
  }

  return Response.json({
    dataVersion: locationDataVersion,
    districts,
  }, { headers: { "Cache-Control": "public, max-age=3600" } });
}
