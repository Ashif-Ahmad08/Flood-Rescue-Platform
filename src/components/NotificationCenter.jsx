"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAppContext } from "../context/AppContext.jsx";
import { formatMessage } from "../i18n/translations.js";

async function getPayload(url, signal) {
  const response = await fetch(url, { cache: "no-store", signal });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || `Notification feed failed with HTTP ${response.status}.`);
  return payload;
}

export default function NotificationCenter() {
  const {
    locale,
    copy,
    notifications,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppContext();
  const [open, setOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(true);
  const [sourceErrors, setSourceErrors] = useState([]);
  const controllerRef = useRef(null);
  const unreadCount = notifications.filter((notification) => !notification.read).length;
  const sortedNotifications = useMemo(() => [...notifications].sort(
    (left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt),
  ), [notifications]);

  const refresh = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setRefreshing(true);

    const [alertsResult, newsResult] = await Promise.allSettled([
      getPayload("/api/flood-alerts", controller.signal),
      getPayload("/api/news", controller.signal),
    ]);
    if (controller.signal.aborted) return;

    const errors = [];
    if (alertsResult.status === "fulfilled" && Array.isArray(alertsResult.value.alerts)) {
      for (const alert of alertsResult.value.alerts) {
        const status = copy[`floodStatus${alert.status}`] || alert.status;
        addNotification({
          id: `cwc-${alert.stationCode}-${alert.status}`,
          type: "alert",
          title: copy.notificationCwcTitle,
          body: formatMessage(copy.notificationCwcBody, {
            station: alert.stationName || alert.stationCode,
            status,
          }),
          href: "/alerts",
        });
      }
    } else {
      const error = alertsResult.status === "rejected"
        ? alertsResult.reason
        : new Error("CWC alerts response was invalid.");
      console.error("Could not update CWC notifications:", error);
      errors.push(copy.notificationCwcError);
    }

    if (newsResult.status === "fulfilled" && Array.isArray(newsResult.value.news)) {
      for (const item of newsResult.value.news) {
        addNotification({
          id: `news-${item.id}`,
          type: "news",
          title: item.title,
          body: formatMessage(copy.notificationNewsBody, { source: item.source }),
          href: item.url,
          createdAt: item.publishedAt,
        });
      }
    } else {
      const error = newsResult.status === "rejected"
        ? newsResult.reason
        : new Error("Flood news response was invalid.");
      console.error("Could not update flood-news notifications:", error);
      errors.push(copy.notificationNewsError);
    }

    setSourceErrors(errors);
    setRefreshing(false);
  }, [addNotification, copy]);

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 5 * 60 * 1000);
    return () => {
      window.clearInterval(timer);
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [refresh]);

  function renderNotification(notification) {
    const content = (
      <>
        <span className={`notification-type ${notification.type}`} aria-hidden="true">
          {notification.type === "alert" ? "!" : notification.type === "news" ? "N" : "R"}
        </span>
        <span className="notification-copy">
          <strong>{notification.title}</strong>
          <span>{notification.body}</span>
          <time dateTime={notification.createdAt}>
            {new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
              dateStyle: "short",
              timeStyle: "short",
            }).format(new Date(notification.createdAt))}
          </time>
        </span>
        {!notification.read && <span className="notification-unread" aria-label={copy.notificationUnread} />}
      </>
    );
    const className = `notification-item ${notification.read ? "" : "unread"}`;
    if (notification.href.startsWith("http")) {
      return (
        <a
          className={className}
          href={notification.href}
          key={notification.id}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => markNotificationRead(notification.id)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        className={className}
        href={notification.href}
        key={notification.id}
        onClick={() => {
          markNotificationRead(notification.id);
          setOpen(false);
        }}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="notification-center">
      <button
        className="icon-button notification-button"
        type="button"
        aria-label={`${copy.notifications}${unreadCount ? ` (${unreadCount})` : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>
        {unreadCount > 0 && <span className="notification-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>}
      </button>
      {open && (
        <section className="notification-panel" role="dialog" aria-label={copy.notifications}>
          <header className="notification-panel-header">
            <strong>{copy.notifications}</strong>
            <div>
              <button type="button" onClick={refresh} disabled={refreshing}>{copy.notificationRefresh}</button>
              <button
                type="button"
                onClick={markAllNotificationsRead}
                disabled={!unreadCount}
              >{copy.notificationMarkAllRead}</button>
            </div>
          </header>
          <div className="notification-list" aria-live="polite">
            {sourceErrors.map((error) => <p className="notification-source-error" key={error}>{error}</p>)}
            {refreshing && notifications.length === 0 && <p className="notification-empty">{copy.notificationLoading}</p>}
            {!refreshing && notifications.length === 0 && sourceErrors.length === 0 && (
              <p className="notification-empty">{copy.notificationEmpty}</p>
            )}
            {sortedNotifications.map(renderNotification)}
          </div>
        </section>
      )}
    </div>
  );
}
