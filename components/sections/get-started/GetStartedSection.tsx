"use client";

import React, { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import ParticleNetwork from "@/components/visuals/ParticleNetwork";
import MotionReveal from "@/components/ui/MotionReveal";
import { getStartedContent } from "@/content/getStarted";

export default function GetStartedSection() {
  const { intro, form } = getStartedContent;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    jobTitle: "",
    hp_field: "",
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
    if (!formData.company.trim()) errors.company = "Company is required";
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
      const res = await fetch("/api/get-started", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        throw new Error(data.message || "Failed to submit. Please check your information.");
      }

      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        phone: "",
        jobTitle: "",
        hp_field: "",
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
    <section
      aria-labelledby="get-started-heading"
      className="relative overflow-hidden bg-[#080B10] py-20 sm:py-28"
    >
      <ParticleNetwork nodeCountDesktop={38} nodeCountMobile={16} className="opacity-30" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Intro & Visual */}
          <MotionReveal direction="up" className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5B82E] font-semibold mb-3 block">
              Consultation
            </span>
            <h1
              id="get-started-heading"
              className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F5F5F5] leading-[1.12]"
            >
              {intro.heading}
            </h1>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-[#9299A5] leading-relaxed">
              {intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]">
              <Image
                src={intro.image}
                alt="Get Started With Contentify"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover filter brightness-[0.8] contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/80 via-transparent to-transparent" />
            </div>
          </MotionReveal>

          {/* Right: Form */}
          <MotionReveal direction="left" delay={0.12} className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-[#111720] p-8 sm:p-10">
              <h2 className="text-2xl font-heading font-bold text-[#F5F5F5] mb-2">
                Request a Consultation
              </h2>
              <p className="text-sm text-[#9299A5] mb-8">
                Tell us about your company and marketing goals.
              </p>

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
                    We have received your details. Our performance specialists will connect with you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-sm px-2 py-1 text-xs text-[#F5B82E] underline underline-offset-4 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <input
                    type="text"
                    name="hp_field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.hp_field}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      label={form.fields.company}
                      name="company"
                      required
                      disabled={isLoading}
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      error={fieldErrors.company}
                    />
                    <FormField
                      label={form.fields.jobTitle}
                      name="jobTitle"
                      disabled={isLoading}
                      autoComplete="organization-title"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      error={fieldErrors.jobTitle}
                    />
                  </div>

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
                    className="w-full"
                  >
                    {isLoading ? "Submitting..." : form.submitLabel}
                  </Button>
                </form>
              )}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
