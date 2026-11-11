import { NextResponse } from "next/server";
import { z } from "zod";

const getStartedSchema = z.object({
  firstName: z.string().min(1, "First Name is required").max(100),
  lastName: z.string().min(1, "Last Name is required").max(100),
  email: z.string().email("Invalid email address"),
  company: z.string().min(1, "Company is required").max(150),
  phone: z.string().max(25).optional(),
  jobTitle: z.string().max(100).optional(),
  hp_field: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = getStartedSchema.safeParse(body);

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

    const data = result.data;

    console.log("[GET_STARTED_SUBMISSION]", {
      ...data,
      timestamp: new Date().toISOString(),
    });

    if (process.env.GET_STARTED_WEBHOOK_URL) {
      try {
        await fetch(process.env.GET_STARTED_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "get-started", data }),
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
    console.error("Get Started API error:", err);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
