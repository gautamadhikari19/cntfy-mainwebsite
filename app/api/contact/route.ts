import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().min(1, "First Name is required").max(100),
  lastName: z.string().min(1, "Last Name is required").max(100),
  email: z.string().email("Invalid email address"),
  phone: z.string().max(25).optional(),
  message: z.string().min(5, "Message must be at least 5 characters").max(2000),
  // Honeypot field for bot prevention
  hp_company: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[String(err.path[0])] = err.message;
        }
      });
      return NextResponse.json(
        { message: "Validation error", errors },
        { status: 400 }
      );
    }

    const { firstName, lastName, email, phone, message } = result.data;

    // Log the submission (pluggable with Resend / Webhook in production via env vars)
    console.log("[CONTACT_FORM_SUBMISSION]", {
      name: `${firstName} ${lastName}`,
      email,
      phone,
      message,
      timestamp: new Date().toISOString(),
    });

    // Optional webhook forwarding if WEBHOOK_URL is configured
    if (process.env.CONTACT_WEBHOOK_URL) {
      try {
        await fetch(process.env.CONTACT_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "contact",
            data: { firstName, lastName, email, phone, message },
          }),
        });
      } catch (webhookErr) {
        console.error("Webhook notification error:", webhookErr);
      }
    }

    return NextResponse.json(
      { success: true, message: "Thanks for submitting!" },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
