import { NextRequest, NextResponse } from "next/server";
import { getAccessTokenFromSession, fetchCalendarEvents } from "@/lib/authServer";

export async function GET(req: NextRequest) {
  const sessionId = req.cookies.get("ms_session_id")?.value;
  if (!sessionId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const start = searchParams.get("start");
  const end = searchParams.get("end");
  if (!start || !end) {
    return NextResponse.json({ error: "Missing start or end" }, { status: 400 });
  }

  try {
    const token = await getAccessTokenFromSession(sessionId);
    if (!token) return NextResponse.json({ error: "No token" }, { status: 401 });

    const events = await fetchCalendarEvents(token, start, end);
    return NextResponse.json({ value: events });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Failed to fetch events" }, { status: 500 });
  }
}
