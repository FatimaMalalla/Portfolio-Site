"use server";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("company") ?? "").length > 0) {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || name.length > 120) return { status: "error", message: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 200)
    return { status: "error", message: "Please enter a valid email address." };
  if (message.length < 10 || message.length > 5000)
    return { status: "error", message: "Your message should be between 10 and 5000 characters." };

  if (!isSupabaseConfigured) {
    return {
      status: "error",
      message: "The contact form isn't connected yet. Please use the email link instead.",
    };
  }

  const { error } = await createPublicClient().from("messages").insert({ name, email, message });
  if (error) {
    console.error("Contact form insert failed:", error.message);
    return { status: "error", message: "Something went wrong. Please try again or email me directly." };
  }
  return { status: "success", message: "Thanks! Your message has been sent. I'll get back to you soon." };
}
