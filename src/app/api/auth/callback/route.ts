import { NextRequest, NextResponse } from "next/server";
import { handleAuthCode, persistSession } from "@/lib/authServer";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!code || !state) {
    return NextResponse.json({ error: "Missing code or state" }, { status: 400 });
  }

  try {
    const sessionId = state; // we passed session id as state
    await handleAuthCode(sessionId, code);

    // After login, redirect back to app root (or a specific page)
    const res = NextResponse.redirect(new URL("/", req.url));
    res.cookies.set("ms_session_id", sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Auth failed" }, { status: 500 });
  }
}
