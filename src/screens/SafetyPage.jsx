import Link from "next/link";
import { useAppContext } from "../context/AppContext.jsx";

export default function SafetyPage() {
  const { copy } = useAppContext();
  // Keep the advice in a consistent before/during/after order using localized copy.
  const stages = [
    { title: copy.safetyBeforeTitle, items: copy.safetyBeforeItems },
    { title: copy.safetyDuringTitle, items: copy.safetyDuringItems },
    { title: copy.safetyAfterTitle, items: copy.safetyAfterItems },
  ];

  return (
    <section className="route-page safety-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.safetyPageTitle}</h1>
          <p className="heading-copy">{copy.safetyPageCopy}</p>
        </div>
        <Link className="primary-button" href="/alerts">{copy.safetyAlertsLink}</Link>
      </div>

      {/* Keep the emergency number prominent before the general safety steps. */}
      <aside className="panel safety-emergency" aria-label={copy.safetyEmergencyTitle}>
        <div>
          <h2>{copy.safetyEmergencyTitle}</h2>
          <p>{copy.safetyEmergencyCopy}</p>
        </div>
        <a className="primary-button safety-call-button" href="tel:112">{copy.safetyCall}</a>
      </aside>

      {/* Reuse one card layout for each phase of a flood. */}
      <div className="safety-stage-grid">
        {stages.map((stage, index) => (
          <article className="panel safety-stage" key={stage.title}>
            <div className="safety-stage-heading">
              <span className="safety-stage-number" aria-hidden="true">{`0${index + 1}`}</span>
              <h2>{stage.title}</h2>
            </div>
            <ul className="safety-list">
              {stage.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>

      {/* Give people unable to evacuate a separate set of instructions. */}
      <article className="panel safety-trapped">
        <h2>{copy.safetyTrappedTitle}</h2>
        <p>{copy.safetyTrappedCopy}</p>
      </article>
    </section>
  );
}
