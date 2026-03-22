"use client";

import { FormEvent, startTransition, useEffect, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export function WaitlistForm() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="waitlist-form waitlist-form-loading" aria-hidden="true">
        <div className="form-label">Email address</div>
        <div className="form-row">
          <div className="form-input form-input-loading" />
          <div className="button button-light button-loading" />
        </div>
        <p className="form-feedback">No spam. Just launch access, updates, and first call for the drop.</p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    const params =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

    const utm = UTM_KEYS.reduce<Record<string, string>>((accumulator, key) => {
      const value = params?.get(key);

      if (value) {
        accumulator[key] = value;
      }

      return accumulator;
    }, {});

    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: trimmedEmail,
        source: "landing_page",
        timestamp: new Date().toISOString(),
        ...(Object.keys(utm).length > 0 ? { utm } : {}),
      }),
    });

    const result = (await response.json()) as {
      ok: boolean;
      message?: string;
    };

    if (!response.ok || !result.ok) {
      setStatus("error");
      setMessage(result.message ?? "We could not save your email right now.");
      return;
    }

    startTransition(() => {
      setStatus("success");
      setMessage("You’re on the list. We’ll let you know when Ritual drops.");
      setEmail("");
    });
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="waitlist-email">
        Email address
      </label>
      <div className="form-row">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          className="form-input"
          aria-describedby="waitlist-feedback"
          aria-invalid={status === "error"}
          disabled={status === "submitting"}
        />
        <button
          type="submit"
          className="button button-light"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Joining..." : "Join the waitlist"}
        </button>
      </div>
      <p
        id="waitlist-feedback"
        className={`form-feedback ${
          status === "success" ? "form-feedback-success" : ""
        } ${status === "error" ? "form-feedback-error" : ""}`}
        aria-live="polite"
      >
        {message || "No spam. Just launch access, updates, and first call for the drop."}
      </p>
    </form>
  );
}
