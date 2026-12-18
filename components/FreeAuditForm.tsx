"use client";

import { useState } from "react";

// Reference-style lead magnet form: three fields, low friction.
// Qualification happens in the reply, not in the form.
const industries = [
  "Gym or fitness",
  "Cafe, bakery or restaurant",
  "Salon, clinic or tutor",
  "Shop or e-commerce",
  "Local service business",
  "Other",
];

export default function FreeAuditForm() {
  const [industry, setIndustry] = useState(industries[0]);
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry, url, email, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage(
        "The form could not reach the server. Email rakib.official13155@gmail.com with your website and I will audit it from there."
      );
    }
  }

  if (status === "done") {
    return (
      <div aria-live="polite" className="border border-line bg-panel p-6 sm:p-8">
        <p className="font-display text-2xl font-extrabold tracking-tight text-porcelain">
          Got it. Checking by hand.
        </p>
        <p className="mt-3 text-base leading-relaxed text-mist">
          Your top 5 fixes land in your inbox within 1 business day. No sales
          call required.
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full border border-line bg-night px-4 py-3 text-base text-porcelain placeholder:text-mist/60";
  const labelClass = "text-sm font-semibold text-porcelain";

  return (
    <form
      onSubmit={submit}
      className="border border-line bg-panel p-6 sm:p-8"
    >
      <div>
        <label htmlFor="fa-industry" className={labelClass}>
          Your industry
        </label>
        <select
          id="fa-industry"
          name="industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className={inputClass}
        >
          {industries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-5">
        <label htmlFor="fa-url" className={labelClass}>
          Your website
        </label>
        <input
          id="fa-url"
          name="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourbusiness.com"
          className={inputClass}
        />
      </div>
      <div className="mt-5">
        <label htmlFor="fa-email" className={labelClass}>
          Email for the audit
        </label>
        <input
          id="fa-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@yourbusiness.com"
          className={inputClass}
        />
      </div>
      <input
        type="text"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 w-full rounded-full bg-accent px-7 py-4 text-sm font-bold text-night transition hover:bg-porcelain disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send me my audit"}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-mist">
        Checked by hand, reply within 1 business day. No obligation, no sales
        call required.
      </p>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-accent">{message}</p>
      )}
    </form>
  );
}
