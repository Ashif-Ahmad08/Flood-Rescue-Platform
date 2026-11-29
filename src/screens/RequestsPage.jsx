// Search, area selection, and priority filters demonstrate derived client state.
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAppContext } from "../context/AppContext.jsx";
import { areas } from "../data/rescueData.js";
import { RequestList } from "../features/requests/RequestList.jsx";
import { useToast } from "../components/ToastViewport.jsx";

const priorityFilters = ["all", "critical", "high", "medium"];

export default function RequestsPage() {
  const { locale, copy, requests, markReviewed } = useAppContext();
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const searchParams = useSearchParams();
  // Read the optional area filter from the URL so filtered views can be shared.
  const areaFilter = searchParams.get("area") ?? "all";

  // Filtered rows are derived, avoiding a second source of truth in component state.
  const filteredRequests = useMemo(() => {
    const normalizedQuery = search.trim().toLocaleLowerCase(locale === "hi" ? "hi-IN" : "en-IN");
    return requests.filter((request) => {
      const area = areas.find((entry) => entry.id === request.areaId);
      const searchableText = [
        request.id, request.name, request.detailEn, request.detailHi,
        area?.name.en, area?.name.hi, request.stateName, request.districtName, request.settlementName,
      ].join(" ").toLocaleLowerCase(locale === "hi" ? "hi-IN" : "en-IN");
      return (priorityFilter === "all" || request.priority === priorityFilter)
        && (areaFilter === "all" || request.areaId === areaFilter)
        && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [requests, search, priorityFilter, areaFilter, locale]);

  function reviewRequest(requestId) {
    // Update demo request state and give the operator immediate feedback.
    markReviewed(requestId);
    showToast(copy.reviewToast);
  }

  return (
    <section className="route-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.requestsPageTitle}</h1>
          <p className="heading-copy">{copy.requestsPageCopy}</p>
        </div>
        <Link className="primary-button" href="/requests/new"><span aria-hidden="true">＋</span>{copy.newRequest}</Link>
      </div>
      <article className="panel requests-panel">
        {/* Search, area, and priority controls all feed the memoized result list. */}
        <div className="request-filters">
          <label className="search-field">
            <span className="sr-only">{copy.searchPlaceholder}</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={copy.searchPlaceholder} />
          </label>
          <label className="sr-only" htmlFor="area-filter">{copy.area}</label>
          <select
            className="filter-select"
            id="area-filter"
            value={areaFilter}
            onChange={(event) => {
              const nextParams = new URLSearchParams(searchParams.toString());
              if (event.target.value === "all") nextParams.delete("area");
              else nextParams.set("area", event.target.value);
              const query = nextParams.toString();
              window.history.replaceState(null, "", query ? `/requests?${query}` : "/requests");
            }}
          >
            <option value="all">{copy.filterAll} · {copy.area}</option>
            {areas.map((area) => <option key={area.id} value={area.id}>{area.name[locale]}</option>)}
          </select>
        </div>
        <div className="filter-tabs" role="group" aria-label={copy.priority}>
          {priorityFilters.map((filter) => (
            <button
              className={priorityFilter === filter ? "filter-tab active" : "filter-tab"}
              key={filter}
              type="button"
              aria-pressed={priorityFilter === filter}
              onClick={() => setPriorityFilter(filter)}
            >{copy[`filter${filter[0].toUpperCase()}${filter.slice(1)}`]}</button>
          ))}
        </div>
        <RequestList requests={filteredRequests} onReview={reviewRequest} />
      </article>
    </section>
  );
}
