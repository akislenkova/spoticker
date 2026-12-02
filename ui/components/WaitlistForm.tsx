"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

export default function WaitlistForm({ tier, cta }: { tier: "pro" | "enterprise"; cta: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, tier }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <p className="font-mono text-xs text-[#00ff88] py-2.5">
        &gt;_ You&apos;re on the list. We&apos;ll email you when it opens.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-label="Email"
          className="min-w-0 flex-1 rounded border border-[rgba(0,255,136,0.15)] bg-[rgba(0,0,0,0.3)] px-3 py-2 font-mono text-xs text-[#c8f0dc] placeholder:text-[#4a6a58] focus:outline-none focus:border-[rgba(0,255,136,0.5)]"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 rounded border border-[rgba(0,255,136,0.5)] bg-[rgba(0,255,136,0.12)] px-3 py-2 font-mono text-xs text-[#00ff88] hover:bg-[rgba(0,255,136,0.2)] disabled:opacity-50 transition-colors"
        >
          {status === "sending" ? "…" : cta}
        </button>
      </div>
      {status === "error" && <p className="font-mono text-[11px] text-[#ff6b6b]">{message}</p>}
    </form>
  );
}
