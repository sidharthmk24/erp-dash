"use client";
import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically load FullCalendar to avoid SSR/build issues
const FullCalendar = dynamic(() => import("@fullcalendar/react"), { ssr: false }) as any;

export default function OutlookMonthCalendar() {
  const [plugins, setPlugins] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  // Load plugins on client
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [{ default: dayGridPlugin }, { default: interactionPlugin }] = await Promise.all([
        import("@fullcalendar/daygrid"),
        import("@fullcalendar/interaction"),
      ]);
      if (mounted) setPlugins([dayGridPlugin, interactionPlugin]);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const headerToolbar = useMemo(
    () => ({ left: "prev,next today", center: "title", right: "" }),
    []
  );

  async function loadEvents(start: Date, end: Date) {
    const url = new URL("/api/calendar/month", window.location.origin);
    url.searchParams.set("start", start.toISOString());
    url.searchParams.set("end", end.toISOString());
    const res = await fetch(url.toString());
    if (res.status === 401) {
      // Not authenticated → kick off MS login (Option B endpoints)
      window.location.href = "/api/auth/login";
      return;
    }
    if (!res.ok) return;
    const data = await res.json();
    setEvents(data.events || []);
  }

  // Render nothing until plugins loaded
  if (plugins.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-sm text-gray-500">Loading calendar…</div>
    );
  }

  return (
    <div className="min-h-0 h-full">
      <FullCalendar
        plugins={plugins}
        initialView="dayGridMonth"
        headerToolbar={headerToolbar}
        height="100%"
        fixedWeekCount={false}
        firstDay={1} // Monday
        eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
        events={events}
        datesSet={(arg: any) => {
          // arg.start/arg.end are the visible range
          loadEvents(arg.start, arg.end);
        }}
      />
    </div>
  );
}
