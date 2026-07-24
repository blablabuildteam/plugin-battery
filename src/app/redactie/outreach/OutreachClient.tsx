"use client";

import { useState } from "react";
import type { OutreachMessage } from "@/lib/outreach/types";

type PendingFile = {
  updatedAt?: string;
  messages: OutreachMessage[];
};

export function OutreachClient() {
  const [secret, setSecret] = useState("");
  const [status, setStatus] = useState<string>("");
  const [messages, setMessages] = useState<OutreachMessage[]>([]);
  const [busy, setBusy] = useState(false);

  async function loadPending() {
    setBusy(true);
    setStatus("Pending laden…");
    try {
      const res = await fetch(
        "https://raw.githubusercontent.com/blablabuildteam/plugin-battery/main/ops/link-building/outbox/pending.json",
        { cache: "no-store" },
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as PendingFile;
      setMessages(data.messages ?? []);
      setStatus(
        `${data.messages?.length ?? 0} berichten geladen (${data.updatedAt ?? "?"})`,
      );
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Laden mislukt");
    } finally {
      setBusy(false);
    }
  }

  async function sendSelected(onlyReady: boolean) {
    if (!secret) {
      setStatus("Vul OUTREACH_SECRET in");
      return;
    }
    setBusy(true);
    setStatus("Versturen…");
    try {
      const payload = onlyReady
        ? messages.filter((m) => m.status === "ready" || m.status === "queued")
        : messages;

      const res = await fetch("/api/outreach/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ messages: payload, onlyReady }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? res.statusText);
      setStatus(`Verstuurd: ${data.sent}, mislukt: ${data.failed}`);
      if (Array.isArray(data.results)) setMessages(data.results);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Send mislukt");
    } finally {
      setBusy(false);
    }
  }

  function markReady(id: string) {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "ready" } : m)),
    );
  }

  function block(id: string) {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "blocked" } : m)),
    );
  }

  return (
    <main className="min-h-screen bg-[color:var(--paper)] text-ink-1">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-xs uppercase tracking-widest text-ink-3 mb-2">Redactie</p>
        <h1 className="text-3xl font-semibold tracking-tight">Outreach versturen</h1>
        <p className="mt-3 text-ink-2 text-sm leading-relaxed">
          De wekelijkse agent vult <code className="text-xs">outbox/pending.json</code>{" "}
          en kan zelf versturen via de API. Dit dashboard is fallback: laden, blokkeren
          of handmatig triggeren.
        </p>

        <div className="mt-8 space-y-3 rounded-xl border border-[color:var(--line-subtle)] p-4">
          <label className="block text-sm">
            OUTREACH_SECRET
            <input
              type="password"
              className="mt-1 w-full rounded-lg border border-[color:var(--line-strong)] bg-white px-3 py-2 text-sm"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              autoComplete="off"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={loadPending}
              className="rounded-full bg-ink text-paper px-4 py-2 text-sm disabled:opacity-50"
            >
              Laad pending.json
            </button>
            <button
              type="button"
              disabled={busy || !messages.length}
              onClick={() => sendSelected(true)}
              className="rounded-full border border-[color:var(--line-strong)] px-4 py-2 text-sm disabled:opacity-50"
            >
              Verstuur ready/queued
            </button>
          </div>
          {status && <p className="text-sm text-ink-2">{status}</p>}
        </div>

        <ul className="mt-8 space-y-4">
          {messages.map((m) => (
            <li
              key={m.id}
              className="rounded-xl border border-[color:var(--line-subtle)] p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">{m.domain}</p>
                <span className="text-xs uppercase tracking-wide text-ink-3">
                  {m.status}
                </span>
              </div>
              <p className="text-sm text-ink-2 mt-1">{m.to}</p>
              <p className="text-sm mt-2 font-medium">{m.subject}</p>
              <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap text-xs text-ink-2 bg-black/5 rounded-lg p-3">
                {m.bodyText}
              </pre>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  className="text-xs underline"
                  onClick={() => markReady(m.id)}
                >
                  Mark ready
                </button>
                <button
                  type="button"
                  className="text-xs underline text-red-700"
                  onClick={() => block(m.id)}
                >
                  Block
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
