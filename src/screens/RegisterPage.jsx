"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

export default function RegisterPage() {
  const { copy, signIn } = useAppContext();
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = form.elements.password.value;
    const confirmation = form.elements.confirmPassword;
    // Add a browser-native validation message when the two passwords differ.
    confirmation.setCustomValidity(password === confirmation.value ? "" : copy.passwordMismatch);
    if (!form.reportValidity()) return;

    // Registration only opens the temporary demo session; it does not save an account.
    signIn();
    router.replace("/dashboard");
  }

  return (
    <section className="auth-page">
      <div className="auth-brand-row">
        <Link className="auth-brand" href="/login" aria-label={copy.documentTitle}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32"><path d="M16 3C12 9 6 14 6 20a10 10 0 0 0 20 0c0-6-6-11-10-17Z" /><path d="M11 21c.5 2.7 2.2 4.2 5 4.6" /></svg>
          </span>
          <span className="brand-name">current<span>.</span><small>INDIA FLOOD RESPONSE</small></span>
        </Link>
        <ThemeToggle />
      </div>
      <form className="panel auth-card" onSubmit={handleSubmit}>
        <div className="auth-heading">
          <div className="eyebrow"><span className="eyebrow-line" />{copy.incidentCommand}</div>
          <h1>{copy.createAccount}</h1>
          <p>{copy.registerCopy}</p>
        </div>
        <label className="form-field">
          {copy.fullName}
          <input type="text" name="name" autoComplete="name" minLength={2} required />
        </label>
        <label className="form-field">
          {copy.emailAddress}
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className="form-field">
          {copy.password}
          <input type="password" name="password" autoComplete="new-password" minLength={6} required />
        </label>
        <label className="form-field">
          {copy.confirmPassword}
          <input
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            minLength={6}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            required
          />
        </label>
        <div className="demo-note"><span aria-hidden="true">i</span>{copy.registerCopy}</div>
        <div className="auth-actions">
          <button className="primary-button" type="submit">{copy.createAccount}</button>
        </div>
        <p className="auth-switch">{copy.haveAccount} <Link href="/login">{copy.loginTitle}</Link></p>
      </form>
    </section>
  );
}
