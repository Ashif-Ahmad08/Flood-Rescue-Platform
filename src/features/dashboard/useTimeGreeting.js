// This hook refreshes the greeting on minute boundaries using India time.
import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext.jsx";
import { getTimeGreeting } from "../../i18n/translations.js";

export function useTimeGreeting() {
  const { locale } = useAppContext();
  const [now, setNow] = useState(() => new Date());

  // Clean up the timer when the dashboard unmounts.
  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timerId);
  }, []);

  return getTimeGreeting(locale, now);
}
