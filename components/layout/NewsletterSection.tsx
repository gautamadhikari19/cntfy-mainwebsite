"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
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
        body: JSON.stringify({ email }),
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
      <h3 className="font-heading text-base font-semibold text-[#F5F5F5] mb-3">
        Subscribe to Our Newsletter
      </h3>
      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-[#F5B82E]/30 bg-[#F5B82E]/10 p-3 text-sm text-[#F5B82E] font-medium"
        >
          Thanks for submitting!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "loading"}
            className="flex-1 rounded-md border border-white/10 bg-[#080B10] px-3.5 py-2 text-sm text-[#F5F5F5] placeholder-[#9299A5] focus:border-[#F5B82E] focus:outline-none focus:ring-1 focus:ring-[#F5B82E]"
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={status === "loading"}
            className="shrink-0"
          >
            {status === "loading" ? "Submitting..." : "Submit"}
          </Button>
        </form>
      )}
      {status === "error" && (
        <p className="mt-2 text-xs text-rose-400" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
