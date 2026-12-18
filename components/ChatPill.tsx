"use client";

import { useState } from "react";
import { site } from "@/data/site";
import LiveClock from "@/components/dark/LiveClock";

// Reference-style chat pill: portrait, green dot, live clock. Expanding it
// opens a mini form (not live chat), delivered like the contact form.
export default function ChatPill() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${site.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Website chat message from ${name || "a visitor"}`,
          }),
        }
      );
      if (!res.ok) throw new Error("send failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "mt-1.5 w-full border border-line bg-night px-3.5 py-2.5 text-sm text-porcelain placeholder:text-mist/60";

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm border border-line bg-panel p-5 shadow-2xl">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/rakib-about.jpg"
              alt=""
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-porcelain">Rakib Ahmed</p>
              <p className="text-xs text-mist">
                Typically replies within a day. <LiveClock />.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="ml-auto text-lg leading-none text-mist transition hover:text-porcelain"
            >
              ×
            </button>
          </div>

          {status === "done" ? (
            <p aria-live="polite" className="mt-5 text-sm leading-relaxed text-mist">
              Message sent. I will reply to your email within 1 business day.
              WhatsApp details come with my first reply.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-5">
              <label className="text-xs font-semibold text-porcelain">
                Your name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  placeholder="Your name"
                />
              </label>
              <label className="mt-3 block text-xs font-semibold text-porcelain">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="you@yourbusiness.com"
                />
              </label>
              <label className="mt-3 block text-xs font-semibold text-porcelain">
                Message
                <textarea
                  required
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass}
                  placeholder="Tell me about your business…"
                />
              </label>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-4 w-full rounded-full bg-accent px-5 py-3 text-sm font-bold text-night transition hover:bg-porcelain disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "error" && (
                <p role="alert" className="mt-3 text-xs font-semibold text-accent">
                  Could not send. Email {site.contactEmail} instead.
                </p>
              )}
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full bg-porcelain py-2 pl-2 pr-4 text-sm font-semibold text-night shadow-2xl transition hover:bg-accent"
      >
        <span className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rakib-about.jpg"
            alt=""
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-porcelain bg-[#1E9E57]" />
        </span>
        Message Rakib
      </button>
    </div>
  );
}
