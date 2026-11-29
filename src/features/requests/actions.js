"use server";

// Server Actions repeat request validation at the server boundary before UI state changes.
import { validateRequest } from "./validation.js";
import { getCurrentLocation } from "../../data/indiaLocations.js";

export async function validateRequestAction(values) {
  const result = validateRequest(values);
  if (!result.data) return { success: false, errors: result.errors };

  const location = getCurrentLocation(result.data.stateId, result.data.districtId);
  if (!location) return { success: false, errors: { districtId: "district" } };

  return {
    success: true,
    data: {
      ...result.data,
      stateName: location.state.name,
      districtName: location.district.name,
    },
  };
}
