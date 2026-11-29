// Memoized demand summaries are derived from requests, never stored separately.
import { useMemo } from "react";
import { areas, responseTeams } from "../../data/rescueData.js";

export function useDashboardStats(requests) {
  return useMemo(() => {
    const countsByArea = new Map(areas.map((area) => [
      area.id,
      { count: 0, hasCritical: false, hasHigh: false },
    ]));
    const priorityRequests = [];
    let criticalCount = 0;

    for (const request of requests) {
      const areaStats = countsByArea.get(request.areaId);
      if (areaStats) {
        areaStats.count += 1;
        if (request.priority === "critical") areaStats.hasCritical = true;
        if (request.priority === "high") areaStats.hasHigh = true;
      }
      if (request.priority === "critical") criticalCount += 1;
      if (request.priority !== "medium") priorityRequests.push(request);
    }

    const areaCounts = areas.map((area) => ({
      ...area,
      ...countsByArea.get(area.id),
    }));
    const busiestArea = areaCounts.reduce((busiest, area) => (
      area.count > busiest.count ? area : busiest
    ), areaCounts[0]);
    const availableTeams = responseTeams.filter((team) => team.status === "available");
    const recommendedTeam = availableTeams.find((team) => team.areaId === busiestArea?.id)
      ?? availableTeams[0];

    return {
      areaCounts,
      priorityRequests,
      busiestArea,
      criticalCount,
      openCount: requests.length,
      recommendedTeam,
    };
  }, [requests]);
}
