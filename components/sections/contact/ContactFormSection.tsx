"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import { contactContent } from "@/content/contact";

export default function ContactFormSection() {
  const { form } = contactContent;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    hp_company: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (!formData.firstName.trim()) errors.firstName = "First Name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last Name is required";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Invalid email address";
    }
    if (formData.message.trim().length < 5) {
      errors.message = "Message must be at least 5 characters";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setErrorMessage("Please review the highlighted fields below.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        throw new Error(data.message || "Failed to submit. Please check the fields.");
      }

      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        hp_company: "",
      });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const isLoading = status === "loading";

  return (
    <section aria-labelledby="contact-form-heading" className="bg-[#0D1118] py-20 sm:py-28 relative">
      <Container size="narrow">
        <div className="rounded-xl border border-white/10 bg-[#111720] p-8 sm:p-12">
          <div className="mb-8">
            <h2
              id="contact-form-heading"
              className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F5F5]"
            >
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-[#9299A5]">
              Please fill out the form below. We will respond promptly.
            </p>
          </div>

          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#F5B82E]/40 bg-[#F5B82E]/10 p-6 text-center"
            >
              <h3 className="font-heading text-lg font-bold text-[#F5B82E] mb-2">
                {form.successMessage}
              </h3>
              <p className="text-sm text-[#9299A5]">
                Our team has received your inquiry and will reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-sm px-2 py-1 text-xs text-[#F5B82E] underline underline-offset-4 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field */}
              <input
                type="text"
                name="hp_company"
                tabIndex={-1}
                autoComplete="off"
                value={formData.hp_company}
                onChange={handleChange}
                className="sr-only"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  label={form.fields.firstName}
                  name="firstName"
                  required
                  disabled={isLoading}
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleChange}
                  error={fieldErrors.firstName}
                />
                <FormField
                  label={form.fields.lastName}
                  name="lastName"
                  required
                  disabled={isLoading}
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={fieldErrors.lastName}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  label={form.fields.email}
                  name="email"
                  type="email"
                  required
                  disabled={isLoading}
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={fieldErrors.email}
                />
                <FormField
                  label={form.fields.phone}
                  name="phone"
                  type="tel"
                  disabled={isLoading}
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  error={fieldErrors.phone}
                />
              </div>

              <FormField
                label={form.fields.message}
                name="message"
                isTextArea
                rows={5}
                required
                disabled={isLoading}
                value={formData.message}
                onChange={handleChange}
                error={fieldErrors.message}
              />

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300"
                >
                  {errorMessage}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                className="w-full sm:w-auto"
              >
                {isLoading ? "Sending..." : form.submitLabel}
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
