"use client";

// Context shares locale and request actions across routed screens.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { areas, initialRequests } from "../data/rescueData.js";
import { formatMessage, translations } from "../i18n/translations.js";

const AppContext = createContext(null);

export function AppProviders({ children }) {
  const [locale, setLocale] = useState("en");
  const [theme, setTheme] = useState("light");
  const [requests, setRequests] = useState(initialRequests);
  const [notifications, setNotifications] = useState([]);
  const [authenticated, setAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const nextId = useRef(1049);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("current-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
      document.documentElement.style.colorScheme = savedTheme;
    }
  }, []);

  useEffect(() => {
    setAuthenticated(window.sessionStorage.getItem("current-demo-session") === "active");
    setAuthReady(true);
  }, []);

  // Keep the document language in sync for assistive technology and browser tools.
  useEffect(() => {
    document.documentElement.lang = locale === "hi" ? "hi-IN" : "en-IN";
  }, [locale]);

  const addNotification = useCallback((notification) => {
    const entry = {
      ...notification,
      createdAt: notification.createdAt || new Date().toISOString(),
      read: false,
    };
    setNotifications((current) => {
      if (current.some((item) => item.id === entry.id)) return current;
      return [entry, ...current].slice(0, 40);
    });
  }, []);

  const markNotificationRead = useCallback((notificationId) => {
    setNotifications((current) => current.map((item) => (
      item.id === notificationId ? { ...item, read: true } : item
    )));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  }, []);

  // Functional state updates avoid stale reads when multiple requests arrive quickly.
  const addRequest = useCallback((input) => {
    const area = input.areaId && areas.find((entry) => entry.id === input.areaId);
    if (input.areaId && !area) throw new Error(`Unknown rescue area: ${input.areaId}`);
    const request = {
      ...input,
      id: `IN-${nextId.current++}`,
      time: "justNow",
      ageMinutes: 0,
      reviewed: false,
    };
    setRequests((current) => [request, ...current]);
    addNotification({
      id: `request-new-${request.id}`,
      type: "request",
      title: translations[locale].notificationRequestTitle,
      body: formatMessage(translations[locale].notificationRequestBody, {
        name: request.name,
        area: area?.name[locale] || request.settlementName,
      }),
      href: "/requests",
    });
    return request;
  }, [addNotification, locale]);

  // Marking a request is immutable so React can detect the changed record.
  const markReviewed = useCallback((requestId) => {
    const request = requests.find((entry) => entry.id === requestId);
    if (!request || request.reviewed) return;
    setRequests((current) => current.map((request) => (
      request.id === requestId ? { ...request, reviewed: true } : request
    )));
    addNotification({
      id: `request-reviewed-${request.id}`,
      type: "request",
      title: translations[locale].notificationRequestReviewedTitle,
      body: `${request.name} · ${request.id}`,
      href: "/requests",
    });
  }, [addNotification, locale, requests]);

  const signIn = useCallback(() => {
    window.sessionStorage.setItem("current-demo-session", "active");
    setAuthenticated(true);
  }, []);

  const signOut = useCallback(() => {
    window.sessionStorage.removeItem("current-demo-session");
    setAuthenticated(false);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("current-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);
  }, [theme]);

  const value = useMemo(() => ({
    locale,
    setLocale,
    theme,
    toggleTheme,
    copy: translations[locale],
    requests,
    addRequest,
    markReviewed,
    notifications,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    authenticated,
    authReady,
    signIn,
    signOut,
  }), [locale, theme, toggleTheme, requests, addRequest, markReviewed, notifications, addNotification, markNotificationRead, markAllNotificationsRead, authenticated, authReady, signIn, signOut]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Fail clearly if a component is rendered outside the shared app provider.
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used inside AppProviders.");
  return context;
}
