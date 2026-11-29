"use client";

// The shared shell keeps navigation, language selection, and page layout consistent.
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext.jsx";
import { ToastProvider, useToast } from "./ToastViewport.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import Chatbot from "./Chatbot.jsx";
import NotificationCenter from "./NotificationCenter.jsx";

function NavigationIcon({ type }) {
  const paths = {
    overview: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    requests: <><path d="M8 5h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /><path d="M9 9h8M9 13h8M9 17h5M4 3h11" /></>,
    alerts: <><path d="M12 3 2.8 20h18.4L12 3Z" /><path d="M12 9v4M12 17h.01" /></>,
    resources: <><path d="M3 19V9l9-5 9 5v10" /><path d="M7 19v-6h10v6M12 9v4M3 19h18" /></>,
    safety: <><path d="M12 3 19 6v5c0 4.5-2.7 8-7 10-4.3-2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    insights: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

function ShellContent({ children }) {
  const { locale, setLocale, copy, requests, authenticated, authReady } = useAppContext();
  const { showToast } = useToast();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep the mobile menu and browser title in sync with route and language changes.
  useEffect(() => {
    setMobileOpen(false);
    document.title = copy.documentTitle;
  }, [pathname, copy.documentTitle]);

  useEffect(() => {
    if (!authReady) return;
    if (!authenticated && pathname !== "/login") router.replace("/login");
    if (authenticated && pathname === "/login") router.replace("/dashboard");
  }, [authReady, authenticated, pathname, router]);

  const isAuthPage = pathname === "/login" || pathname === "/register";
  if (!authReady || (!authenticated && !isAuthPage) || (authenticated && isAuthPage)) {
    return null;
  }

  if (isAuthPage) {
    return <main className="auth-shell">{children}</main>;
  }

  const navigation = [
    { to: "/dashboard", key: "navOverview", icon: "overview", end: true },
    { to: "/alerts", key: "navAlerts", icon: "alerts" },
    { to: "/requests", key: "navRequests", icon: "requests" },
    { to: "/resources", key: "navResources", icon: "resources" },
    { to: "/safety", key: "navSafety", icon: "safety" },
    { to: "/insights", key: "navInsights", icon: "insights" },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`} aria-label={copy.mainNavigation}>
        <Link className="brand" href="/dashboard" aria-label={copy.documentTitle}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32"><path d="M16 3C12 9 6 14 6 20a10 10 0 0 0 20 0c0-6-6-11-10-17Z" /><path d="M11 21c.5 2.7 2.2 4.2 5 4.6" /></svg>
          </span>
          <span className="brand-name">current<span>.</span><small>INDIA FLOOD RESPONSE</small></span>
        </Link>

        <div className="nav-label">{copy.workspace}</div>
        <nav className="main-nav">
          {navigation.map((item) => (
            <Link
              aria-current={pathname === item.to || (!item.end && pathname.startsWith(`${item.to}/`)) ? "page" : undefined}
              className={`nav-item ${pathname === item.to || (!item.end && pathname.startsWith(`${item.to}/`)) ? "active" : ""}`}
              key={item.to}
              href={item.to}
              onClick={() => setMobileOpen(false)}
            >
              <NavigationIcon type={item.icon} />
              {copy[item.key]}
              {item.to === "/requests" && <span className="nav-count">{requests.length}</span>}
            </Link>
          ))}
        </nav>

        <div className="nav-label tools-label">{copy.fieldTools}</div>
        <div className="field-status">
          <span className="status-pulse" aria-hidden="true" />
          <div><strong>{copy.responseMode}</strong><small>{copy.responseZone}</small></div>
          <span className="status-chevron" aria-hidden="true">⌄</span>
        </div>
        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon" aria-hidden="true">?</span>
            <strong>{copy.helpTitle}</strong>
            <p>{copy.helpCopy}</p>
            <button type="button" className="help-link" onClick={() => showToast(copy.quickGuideToast)}>
              {copy.helpLink} <span aria-hidden="true">↗</span>
            </button>
          </div>
          <Link className={`user-profile ${pathname === "/profile" ? "active" : ""}`} href="/profile" aria-current={pathname === "/profile" ? "page" : undefined}>
            <span className="avatar">AS</span>
            <span className="user-details"><strong>Ashif</strong><small>{copy.operator}</small></span>
            <span className="profile-menu" aria-hidden="true">···</span>
          </Link>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>{copy.operations}</span><span className="crumb-slash">/</span><strong>{copy.topbarContext}</strong></div>
          <div className="topbar-actions">
            <span className="live-indicator"><span className="status-pulse" />{copy.live}</span>
            <span className="topbar-divider" />
            <span className="today-date">
              {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
                weekday: "short", month: "short", day: "numeric",
              }).format(new Date())}
            </span>
            <NotificationCenter />
            <ThemeToggle />
            <div className="language-switcher flex items-center gap-1" role="group" aria-label={copy.language}>
              <button type="button" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
              <button type="button" aria-pressed={locale === "hi"} onClick={() => setLocale("hi")}>हिंदी</button>
            </div>
            <button
              className="mobile-menu"
              type="button"
              aria-label={copy.mobileMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >☰</button>
          </div>
        </header>

        <div className="page-content">
          {children}
        </div>
      </main>
      <Chatbot />
    </div>
  );
}

// Keep the toast context around every route, not just the overview screen.
export default function AppLayout({ children }) {
  return <ToastProvider><ShellContent>{children}</ShellContent></ToastProvider>;
}
