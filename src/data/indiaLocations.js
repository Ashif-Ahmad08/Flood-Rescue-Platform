// Current State/UT and district options are provided by the versioned India regions dataset.
import directory from "india-regions";

const currentYear = new Date().getFullYear();

export const locationDataVersion = directory.DATA_VERSION;

export function getStateOptions() {
  return directory.statesInYear(currentYear)
    .map(({ id, name, type, code }) => ({ id, name, type, code }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function getDistrictOptions(stateId) {
  if (!getStateOptions().some((state) => state.id === stateId)) return null;

  return directory.districtsInYear(currentYear, stateId, { officialOnly: true })
    .map(({ id, name, lgd_code: lgdCode }) => ({ id, name, lgdCode }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function getCurrentLocation(stateId, districtId) {
  const state = getStateOptions().find((entry) => entry.id === stateId);
  const district = getDistrictOptions(stateId)?.find((entry) => entry.id === districtId);

  if (!state || !district) return null;
  return { state, district };
}
