"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext.jsx";

export default function ProfilePage() {
  const { copy, signOut } = useAppContext();
  const router = useRouter();

  // These fixed values describe the sample operator, not a stored user record.
  const details = [
    [copy.profileName, "Ashif"],
    [copy.profileRole, copy.operator],
    [copy.profileRegion, "Lucknow, Uttar Pradesh"],
    [copy.profileAccount, copy.profileAccountValue],
    [copy.profileStatus, copy.profileStatusValue],
  ];

  function handleSignOut() {
    // Clear the demo session before returning to the sign-in screen.
    signOut();
    router.replace("/login");
  }

  return (
    <section className="route-page account-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.profileTitle}</h1>
          <p className="heading-copy">{copy.profileCopy}</p>
        </div>
      </div>
      <article className="panel profile-panel">
        <div className="profile-heading">
          <span className="profile-avatar">AS</span>
          <div><h2>Ashif</h2><p>{copy.operator}</p></div>
        </div>
        <dl className="profile-details">
          {details.map(([label, value]) => (
            <div className="profile-detail" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="demo-note"><span aria-hidden="true">i</span>{copy.loginCopy}</p>
        <div className="account-actions">
          <button className="primary-button" type="button" onClick={handleSignOut}>{copy.signOut}</button>
        </div>
      </article>
    </section>
  );
}
