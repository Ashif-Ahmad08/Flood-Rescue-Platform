"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

export default function LoginPage() {
  const { copy, signIn } = useAppContext();
  const router = useRouter();
  // Controlled inputs let autofill and manual typing use the same form state.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    // This prototype starts a demo session; it does not verify credentials.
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
          <h1>{copy.loginTitle}</h1>
          <p>{copy.loginCopy}</p>
        </div>
        {/* Fill sample values without bypassing the normal sign-in form. */}
        <button
          className="demo-autofill"
          type="button"
          onClick={() => {
            setEmail("demo@current.local");
            setPassword("demo1234");
          }}
        >{copy.fillDemoDetails}</button>
        <label className="form-field">
          {copy.emailAddress}
          <input
            type="email"
            name="username"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="form-field">
          {copy.password}
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <div className="demo-note"><span aria-hidden="true">i</span>{copy.loginCopy}</div>
        <div className="auth-actions">
          <button className="primary-button" type="submit">{copy.signIn}</button>
        </div>
        <p className="auth-switch">{copy.noAccount} <Link href="/register">{copy.createAccount}</Link></p>
      </form>
    </section>
  );
}
