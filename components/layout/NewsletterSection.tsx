"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, hp_bot: honeypot }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to subscribe. Please try again.");
      }

      setStatus("success");
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="w-full">
      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F5] mb-4">
        Subscribe to Our Newsletter
      </h3>
      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-[#F5B82E]/35 bg-[#F5B82E]/10 p-3.5 text-sm text-[#F5B82E] font-medium"
        >
          Thanks for submitting!
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
          {/* Honeypot field */}
          <input
            type="text"
            name="hp_bot"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="sr-only"
            aria-hidden="true"
          />
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setStatus("idle");
                setErrorMessage("");
              }
            }}
            disabled={status === "loading"}
            aria-invalid={status === "error" ? "true" : undefined}
            aria-describedby={status === "error" ? "newsletter-error" : undefined}
            className={`flex-1 min-h-[40px] rounded-md border bg-[#0D1118] px-3.5 py-2 text-sm text-[#F5F5F5] placeholder-[#9299A5]/80 transition-colors focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed ${
              status === "error"
                ? "border-rose-500/70 focus:border-rose-400 focus:ring-rose-400"
                : "border-white/15 focus:border-[#F5B82E] focus:ring-[#F5B82E]"
            }`}
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={status === "loading"}
            className="shrink-0 min-h-[40px]"
          >
            {status === "loading" ? "Submitting" : "Submit"}
          </Button>
        </form>
      )}
      {status === "error" && (
        <p id="newsletter-error" className="mt-2 text-xs text-rose-400" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
