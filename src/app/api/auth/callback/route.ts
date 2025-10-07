import { NextRequest, NextResponse } from "next/server";
import { handleAuthCode, getOrCreateSessionId } from "@/lib/authServer";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!code || !state) {
    return NextResponse.json({ error: "Missing code or state" }, { status: 400 });
  }

  try {
    const sessionId = state;
    await handleAuthCode(sessionId, code);

    const res = NextResponse.redirect(new URL("/", req.url));
    res.cookies.set("ms_session_id", sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch (e: any) {
    console.error("Callback error:", e);
    return NextResponse.json({ error: e?.message || "Auth failed" }, { status: 500 });
  }
}