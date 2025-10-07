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
    const accessToken = await getAccessTokenFromSession(sessionId);
    if (!accessToken) {
      return NextResponse.json({ error: "Access token not found" }, { status: 401 });
    }

    const events = await fetchCalendarEvents(accessToken, start, end);
    return NextResponse.json({ value: events });
  } catch (e: any) {
    console.error("Calendar fetch failed:", e);
    return NextResponse.json({ error: e?.message || "Failed to fetch events" }, { status: 500 });
  }
}