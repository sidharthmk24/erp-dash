import { Client } from "@microsoft/microsoft-graph-client";
import "isomorphic-fetch";

export function createGraphClient(accessToken: string) {
  return Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    },
  });
}

export async function getEventsInRange(accessToken: string, start: Date, end: Date) {
  const client = createGraphClient(accessToken);
  const startIso = start.toISOString();
  const endIso = end.toISOString();

  const res = await client
    .api("/me/calendarView")
    .query({ startDateTime: startIso, endDateTime: endIso })
    .top(1000)
    .header("Prefer", 'outlook.timezone="UTC"')
    .get();

  return (res?.value || []) as Array<{
    id: string;
    subject?: string;
    start?: { dateTime?: string; timeZone?: string };
    end?: { dateTime?: string; timeZone?: string };
    isAllDay?: boolean;
    onlineMeetingUrl?: string;
    location?: { displayName?: string };
  }>;
}

export function groupEventsByDateUTC(events: Array<{ start?: { dateTime?: string } }>) {
  const map: Record<string, number> = {};
  for (const ev of events) {
    const dt = ev.start?.dateTime;
    if (!dt) continue;
    const d = new Date(dt);
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(
      d.getUTCDate()
    ).padStart(2, "0")}`;
    map[key] = (map[key] || 0) + 1;
  }
  return map;
}
