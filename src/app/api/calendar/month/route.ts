import { NextRequest, NextResponse } from "next/server";
import { getAccessTokenFromSession } from "@/lib/authServer";
import { getEventsInRange } from "@/lib/graphClient";

export async function GET(req: NextRequest) {
  try {
    const sessionId = req.cookies.get("ms_session_id")?.value;
    if (!sessionId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const start = searchParams.get("start");
    const end = searchParams.get("end");
    if (!start || !end) return NextResponse.json({ error: "Missing start or end" }, { status: 400 });

    const accessToken = await getAccessTokenFromSession(sessionId);
    if (!accessToken) return NextResponse.json({ error: "Access token not found" }, { status: 401 });

    const events = await getEventsInRange(accessToken, new Date(start), new Date(end));

    // Map Graph events → FullCalendar event shape
    const fcEvents = (events || []).map((e) => ({
      id: e.id,
      title: e.subject || "(No subject)",
      start: e.start?.dateTime || undefined,
      end: e.end?.dateTime || undefined,
      allDay: Boolean(e.isAllDay),
      extendedProps: {
        location: e.location?.displayName,
        onlineMeetingUrl: e.onlineMeetingUrl,
      },
    }));

    return NextResponse.json({ events: fcEvents });
  } catch (e: any) {
    console.error("/api/calendar/month error", e);
    return NextResponse.json({ error: e?.message || "Failed to fetch month events" }, { status: 500 });
  }
}
