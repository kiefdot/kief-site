"use client";

import { useState } from "react";

// Early list sign-up, used by the Store page, the Community page and the pop-up.
export default function JoinForm({ source, onDone }: { source: string; onDone?: () => void }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const id = `email-${source.replace(/\W+/g, "-")}`;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("busy");
    // Saved to the site's own list and emailed through Formspree; one of the two is enough.
    const results = await Promise.allSettled([
      fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), source, website: data.get("website") }) }),
      fetch("https://formspree.io/f/myknorrq", { method: "POST", headers: { Accept: "application/json" }, body: data }),
    ]);
    const ok = results.some((r) => r.status === "fulfilled" && r.value.ok);
    setState(ok ? "done" : "error");
    if (ok) onDone?.();
  }

  if (state === "done") return <p role="status">You are on the list. Thank you.</p>;
  return (
    <form onSubmit={submit} className="join-form">
      <input type="hidden" name="source" value={source} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} type="email" name="email" required autoComplete="email" placeholder="Your email address" />
      <button type="submit" className="kief-btn" disabled={state === "busy"}>{state === "busy" ? "Joining…" : "Join the list"}</button>
      {state === "error" && <p role="alert" style={{ flexBasis: "100%", marginTop: "0.75rem" }}>That did not send. Please try again.</p>}
    </form>
  );
}
