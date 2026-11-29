"use client";

import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import { areas } from "../data/rescueData.js";

function isMatch(text, pattern) {
  return pattern.test(text);
}

export default function Chatbot() {
  const { copy, requests } = useAppContext();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  async function answerQuestion(question) {
    if (isMatch(question, /cwc|alert|warning|चेतावनी|अलर्ट/i)) {
      try {
        const response = await fetch("/api/flood-alerts", { cache: "no-store" });
        const payload = await response.json();
        if (!response.ok || !Array.isArray(payload.alerts)) {
          return copy.chatbotAlertsUnavailable;
        }
        if (payload.alerts.length === 0) return copy.noActiveAlerts;

        const alertList = payload.alerts.slice(0, 5).map((alert) => {
          const status = copy[`floodStatus${alert.status}`] || alert.status;
          const reading = alert.reading === null ? "" : ` · ${alert.reading}`;
          return `${alert.stationName || alert.stationCode}: ${status}${reading}`;
        });
        return `${copy.chatbotAlertsSummary.replace("{count}", String(payload.alerts.length))}\n${alertList.join("\n")}`;
      } catch (error) {
        console.error("Chatbot could not retrieve official CWC alerts:", error);
        return copy.chatbotAlertsUnavailable;
      }
    }

    if (isMatch(question, /flood|safety|safe|danger|बाढ़|सुरक्षा|सुरक्षित|खतरे/i)) {
      return copy.chatbotSafetyAnswer;
    }

    if (isMatch(question, /how many|count|कितने|कितनी/i)) {
      return copy.chatbotRequestSummary.replace("{count}", String(requests.length));
    }

    if (isMatch(question, /help|how do i|submit|new request|use the app|सहायता|कैसे|जमा|नया अनुरोध/i)) {
      return copy.chatbotHelpAnswer;
    }

    if (isMatch(question, /request|rescue|fatima|indira nagar|अनुरोध|बचाव|फातिमा|इंदिरा नगर/i)) {
      const terms = question.toLocaleLowerCase().split(/[\s,!?]+/).filter((term) => (
        term.length > 2
        && !["the", "for", "from", "show", "find", "list", "all", "me", "tell", "about", "where", "what", "is", "in", "at", "area", "neighborhood", "any", "request", "requests", "rescue", "please", "का", "की", "के"].includes(term)
      ));

      if (terms.length === 0) {
        return copy.chatbotRequestSummary.replace("{count}", String(requests.length));
      }

      const matches = requests.filter((request) => {
        const area = areas.find((entry) => entry.id === request.areaId);
        const searchable = [
          request.name,
          request.settlementName,
          area?.name.en,
          area?.name.hi,
        ].filter(Boolean).join(" ").toLocaleLowerCase();
        return terms.some((term) => searchable.includes(term));
      });

      if (matches.length === 0) return copy.chatbotNoRequestMatches;
      return `${copy.chatbotRequestMatches}\n${matches.slice(0, 5).map((request) => {
        const area = areas.find((entry) => entry.id === request.areaId);
        return `${request.name} — ${area?.name.en || request.settlementName} (${request.priority})`;
      }).join("\n")}`;
    }

    if (isMatch(question, /app|सहायता|कैसे|जमा|नया अनुरोध/i)) {
      return copy.chatbotHelpAnswer;
    }

    return copy.chatbotFallback;
  }

  async function sendMessage(message = input) {
    const question = message.trim();
    if (!question || loading) return;

    setInput("");
    setMessages((current) => [...current, { role: "user", text: question }]);
    setLoading(true);
    try {
      const answer = await answerQuestion(question);
      setMessages((current) => [...current, { role: "assistant", text: answer }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot">
      {open && (
        <section className="chatbot-panel" aria-label={copy.chatbotTitle}>
          <header className="chatbot-header">
            <div><strong>{copy.chatbotTitle}</strong><small>{copy.chatbotSubtitle}</small></div>
            <button type="button" className="chatbot-close" aria-label={copy.chatbotClose} onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="chatbot-messages" aria-live="polite">
            {messages.length === 0 && <p className="chat-message assistant">{copy.chatbotWelcome}</p>}
            {messages.map((message, index) => (
              <p className={`chat-message ${message.role}`} key={`${index}-${message.role}`}>{message.text}</p>
            ))}
            {loading && <p className="chat-message assistant">{copy.chatbotThinking}</p>}
            <span ref={endOfMessagesRef} />
          </div>
          <div className="chatbot-shortcuts">
            <button type="button" disabled={loading} onClick={() => sendMessage(copy.chatbotQuickHelp)}>{copy.chatbotQuickHelp}</button>
            <button type="button" disabled={loading} onClick={() => sendMessage(copy.chatbotQuickAlerts)}>{copy.chatbotQuickAlerts}</button>
            <button type="button" disabled={loading} onClick={() => sendMessage(copy.chatbotQuickRequests)}>{copy.chatbotQuickRequests}</button>
            <button type="button" disabled={loading} onClick={() => sendMessage(copy.chatbotQuickSafety)}>{copy.chatbotQuickSafety}</button>
          </div>
          <form className="chatbot-form" onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}>
            <input
              aria-label={copy.chatbotInput}
              placeholder={copy.chatbotInput}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={loading}
            />
            <button type="submit" className="primary-button" disabled={loading || !input.trim()}>{copy.chatbotSend}</button>
          </form>
          <p className="chatbot-disclaimer">{copy.chatbotDisclaimer}</p>
        </section>
      )}
      <button
        className="chatbot-launcher"
        type="button"
        aria-expanded={open}
        aria-label={open ? copy.chatbotClose : copy.chatbotOpen}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open ? "×" : "?"}
      </button>
    </div>
  );
}
