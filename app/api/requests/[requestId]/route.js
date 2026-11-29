// Dynamic Route Handler demonstrates lookup of one fictional sample request.
import { initialRequests } from "../../../../src/data/rescueData.js";

export async function GET(_request, { params }) {
  const { requestId } = await params;
  const request = initialRequests.find((entry) => entry.id === requestId);

  if (!request) {
    return Response.json({ error: "Request not found." }, { status: 404 });
  }

  return Response.json({ data: request }, {
    headers: { "Cache-Control": "no-store" },
  });
}
