import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { rateLimit } from "@/lib/rate-limit";

const TIERS = new Set(["pro", "enterprise"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limited = rateLimit(`waitlist:${ip}`, 5, 60 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many sign-ups from this address. Try again later." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } }
    );
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const tier = typeof body?.tier === "string" ? body.tier : "";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!TIERS.has(tier)) {
    return NextResponse.json({ error: "Unknown plan." }, { status: 400 });
  }

  // Signing up twice for the same tier is a no-op, not an error.
  const { error } = await getSupabaseAdmin()
    .from("waitlist")
    .upsert({ email, tier }, { onConflict: "email,tier", ignoreDuplicates: true });

  if (error) {
    console.error("/api/waitlist insert failed", error.message);
    return NextResponse.json({ error: "Could not join the waitlist. Try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
