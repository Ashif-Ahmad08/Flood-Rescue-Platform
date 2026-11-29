// Route Handlers expose sample requests and validate REST submissions with Zod.
import { initialRequests } from "../../../src/data/rescueData.js";
import { validateRequest } from "../../../src/features/requests/validation.js";
import { getCurrentLocation } from "../../../src/data/indiaLocations.js";

export async function GET() {
  return Response.json({ data: initialRequests }, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const result = validateRequest(payload);
  if (!result.data) {
    return Response.json({ errors: result.errors }, { status: 400 });
  }

  const location = getCurrentLocation(result.data.stateId, result.data.districtId);
  if (!location) {
    return Response.json({ errors: { districtId: "district" } }, { status: 400 });
  }

  return Response.json({
    data: {
      ...result.data,
      stateName: location.state.name,
      districtName: location.district.name,
    },
    message: "Validated for the demo. No database is configured, so this request was not saved.",
  }, { status: 202 });
}
