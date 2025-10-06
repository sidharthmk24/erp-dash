import { NextRequest, NextResponse } from "next/server";
import { buildLoginUrl, getOrCreateSessionId } from "@/lib/authServer";

export async function GET(req: NextRequest) {
  const sessionId = getOrCreateSessionId(req);
  const state = sessionId; // simple: carry session id as state
  const url = await buildLoginUrl(state);

  const res = NextResponse.redirect(url);
  // set cookie if not present
  const existing = req.cookies.get("ms_session_id")?.value;
  if (!existing) {
    res.cookies.set("ms_session_id", sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  }
  return res;
}
