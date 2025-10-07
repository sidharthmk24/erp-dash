"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { X, Search, Info } from "lucide-react";

// Outlook event shape used across components
type OutlookEvent = {
  id: string;
  subject?: string;
  start?: { dateTime?: string };
  end?: { dateTime?: string };
};

import { people, Person } from "@/utils/employe";
import InfoButton from "./InfoButton";
import OutlookMonthCalendar from "@/components/Calendar/OutlookMonth";

export default function AttendanceUpdateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedIdx, setSelectedIdx] = useState<number>(0); // legacy, no longer used for active state
  const [selectedName, setSelectedName] = useState<string>(
    people[0]?.name || ""
  );
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedDateStatus, setSelectedDateStatus] = useState<{
    date: Date | null;
    status: "P" | "L" | "H" | "W" | undefined;
  }>({ date: null, status: undefined });
  const [fromValid, setFromValid] = useState<boolean>(true);
  const [toValid, setToValid] = useState<boolean>(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return people;
    return people.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  const list = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) =>
      sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
    return arr;
  }, [filtered, sortAsc]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [visibleMonthLabel, setVisibleMonthLabel] = useState<string>("");
  useEffect(() => {
    if (!mounted) return;
    const now = new Date();
    const label = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    setVisibleMonthLabel(label);
  }, [mounted]);

  const rightScrollRef = useRef<HTMLDivElement | null>(null);
  const [visibleYM, setVisibleYM] = useState<{
    year: number;
    month: number;
  } | null>(null);
  const [eventsByDate, setEventsByDate] = useState<
    Record<string, OutlookEvent[]>
  >({});
  const [openDayKey, setOpenDayKey] = useState<string | null>(null);
  const [hoverDayKey, setHoverDayKey] = useState<string | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);

  // Fetch events helper for the currently visible year/month
  const refreshVisibleMonth = React.useCallback(async () => {
    if (!open) return;
    if (!visibleYM) return;
    const { year, month } = visibleYM; // month 0-based
    const start = new Date(year, month, 1, 0, 0, 0);
    const end = new Date(year, month + 1, 0, 23, 59, 59);
    const startISO = new Date(
      Date.UTC(start.getFullYear(), start.getMonth(), start.getDate(), 0, 0, 0)
    ).toISOString();
    const endISO = new Date(
      Date.UTC(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59)
    ).toISOString();

    try {
      const url = `/api/calendar/events?start=${encodeURIComponent(
        startISO
      )}&end=${encodeURIComponent(endISO)}`;
      const res = await fetch(url);
      if (res.status === 401) {
        console.warn("Not authenticated with Microsoft. Sign-in required.");
        setNeedsLogin(true);
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const events: OutlookEvent[] = data?.value || [];
      const map: Record<string, OutlookEvent[]> = {};
      for (const ev of events) {
        const dt = ev.start?.dateTime;
        if (!dt) continue;
        const d = new Date(dt);
        // Use UTC parts to match server timezone preference and avoid off-by-one
        const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
          2,
          "0"
        )}-${String(d.getUTCDate()).padStart(2, "0")}`;
        (map[key] = map[key] || []).push(ev);
      }
      setEventsByDate(map);
      console.debug(
        "Outlook events fetched:",
        events.length,
        "visibleYM:",
        visibleYM
      );
    } catch (e) {
      setEventsByDate({});
      console.warn("/api/calendar/events failed", e);
    }
  }, [open, visibleYM]);

  // Auto-refresh every 30s when modal is open
  useEffect(() => {
    if (!open) return;
    const id = setInterval(() => {
      refreshVisibleMonth().catch(console.error);
    }, 30000);
    return () => clearInterval(id);
  }, [open, refreshVisibleMonth]);

  // Set initial visible year/month when modal opens so we fetch immediately
  useEffect(() => {
    if (!open) return;
    if (!visibleYM) {
      const nowInit = new Date();
      setVisibleYM({ year: nowInit.getFullYear(), month: nowInit.getMonth() });
    }
  }, [open]);

  // Fetch on open/visible month changes
  useEffect(() => {
    if (!open) return;
    if (!visibleYM) return;
    refreshVisibleMonth();
  }, [open, visibleYM, refreshVisibleMonth]);

  // Auto-refresh when window regains focus or tab becomes visible
  useEffect(() => {
    if (!open) return;
    const onFocus = () => refreshVisibleMonth();
    const onVis = () => {
      if (document.visibilityState === "visible") refreshVisibleMonth();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [open, refreshVisibleMonth]);

  const selectedPerson: Person | undefined = useMemo(() => {
    const found = list.find((p) => p.name === selectedName);
    return found || list[0];
  }, [list, selectedName]);
  const selectedAttendance = (selectedPerson as any)?.attendance as
    | Record<string, "P" | "L" | "H" | "W" | undefined>
    | undefined;

  const selectedTopRight = useMemo(() => {
    if (!selectedDateStatus.date) return "";
    return selectedDateStatus.date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, [selectedDateStatus.date]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const originalOverflow = body.style.overflow;
    const originalPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      body.style.overflow = originalOverflow;
      body.style.paddingRight = originalPaddingRight;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      {/* Modal Card */}
      <div className="relative z-10 max-w-7xl h-[90vh] rounded-2xl bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="grid grid-cols-12 items-center px-6 py-4 border-b border-gray-200">
          <div className="col-span-4">
            <span className="text-[20px] font-medium text-[#202020]">
              Team Attendance Tracking Log
            </span>
          </div>
          <div className="col-span-6 flex justify-center">
            <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-gray-300 w-full max-w-[220px] shadow-sm">
              <Search size={16} className="text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search employee by name..."
                className="bg-transparent text-[13px] outline-none placeholder:text-gray-400 w-full"
              />
            </div>
          </div>
          <div className="col-span-1" />
          <div className="col-span-1 flex justify-end">
            <button
              onClick={onClose}
              aria-label="Close"
              className="inline-flex items-center justify-center h-8 w-8 rounded-full text-gray-500"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        {/* Body: Table + Calendar */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left: Table */}
          <div className="flex-1 border-r border-gray-200 min-w-0 flex flex-col">
            {/* Sticky Table Header */}
            <div className="grid grid-cols-12 bg-gray-50 text-[12px] text-gray-600 border-y border-gray-200 sticky top-0 z-10">
              <div className="col-span-4 flex items-center justify-start gap-2 pl-4 pr-2 py-2">
                <button
                  type="button"
                  onClick={() => setSortAsc((s) => !s)}
                  aria-label="Sort by name"
                  className="inline-flex items-center justify-center p-1 rounded hover:bg-gray-100"
                  title={`Sort by name (${sortAsc ? "A→Z" : "Z→A"})`}
                >
                  <img
                    src="/svgs/sortIcon.svg"
                    alt="Sort"
                    className={`w-2 h-3 ${sortAsc ? "" : "rotate-180"}`}
                  />
                </button>
                <span className="font-medium">Name</span>
              </div>

              <div className="col-span-2 flex items-center justify-center py-2">
                Designation
              </div>
              <div className="col-span-3 flex items-center justify-center py-2">
                Employment Type
              </div>

              <div className="col-span-1 flex items-center justify-end gap-1 py-2 pr-3">
                <span>Leave Accrual</span>
                <InfoButton
                  tooltip="Total leaves accrued per month"
                  style1="top-full"
                  style2="bottom-6"
                />
              </div>

              <div className="col-span-2 flex items-center justify-end gap-1 py-2 pr-4">
                <span>Leave Balance</span>
                <InfoButton
                  tooltip="Total leaves left for team members this year"
                  style1="top-full"
                  style2="bottom-6"
                />
              </div>
            </div>

            {/* Table Body */}
            <div className="flex-1 min-h-0 overflow-auto">
              {list.map((p) => {
                const active = p.name === selectedName;
                return (
                  <div
                    key={p.name}
                    onClick={() => setSelectedName(p.name)}
                    className={`grid grid-cols-12 items-center px-3 py-2.5 text-[12px] leading-none border-b last:border-0 cursor-pointer transition ${
                      active
                        ? "bg-[#F43F46] text-white border-transparent"
                        : "border-gray-100 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`col-span-4 flex items-center justify-start gap-2 pl-1 ${
                        active ? "text-white" : "text-[#202020]"
                      }`}
                    >
                      <span>{p.name}</span>
                    </div>
                    <div className="col-span-2">
                      <div
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ring-1 ${
                          active
                            ? "bg-[#ffffff26] ring-[#ffffff40]"
                            : "bg-red-50 ring-red-200"
                        }`}
                      >
                        {(p.badges || []).map((b, i) => (
                          <img
                            key={i}
                            src={b}
                            alt="badge"
                            className="object-contain"
                            style={{
                              width: `${
                                (p.badges || []).length === 1 ? 18 : 14
                              }px`,
                              height: "auto",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div
                      className={`col-span-3 flex items-center justify-center ${
                        active ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {p.type}
                    </div>
                    <div
                      className={`col-span-1 flex items-center justify-end ${
                        active ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {mockAccrual(p)}
                    </div>
                    <div className="col-span-2 flex items-center justify-end">
                      <span
                        className={`text-[12px] font-medium ${
                          active
                            ? "text-white"
                            : mockBalance(p) < 0
                            ? "text-red-500"
                            : "text-gray-800"
                        }`}
                      >
                        {mockBalance(p)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Calendar */}
          {mounted && (
            <div className="w-[420px] flex flex-col h-full overflow-hidden">
              <div className="flex items-center justify-between px-6 pt-6 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[20px] font-medium text-[#202020]">
                    Monthly Overview
                  </span>
                  <InfoButton
                    tooltip="Daily breakdown of team attendance"
                    style1="top-full"
                    style2="bottom-6"
                  />
                </div>
                <div className="flex items-center gap-3">
                <span className="text-[16px] text-[#989898]">
                  {selectedTopRight || visibleMonthLabel}
                </span>
                <button
                  type="button"
                  onClick={refreshVisibleMonth}
                  className="text-[12px] px-2 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
                  title="Refresh Outlook events"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => {
                    try { sessionStorage.setItem("reopenAttendanceModal", "1"); } catch {}
                    window.location.href = "/api/auth/login";
                  }}
                  className={`text-[12px] px-2 py-1 rounded-md border ${needsLogin ? "border-red-300 text-red-700 hover:bg-red-50" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
                  title={needsLogin ? "Sign in required" : "Connect Outlook"}
                >
                  {needsLogin ? "Connect Outlook (Sign in)" : "Connect Outlook"}
                  {needsLogin && <span className="text-[10px] text-gray-500 ml-1">(Sign in required)</span>}
                </button>
              </div>
            </div>
              <div className="min-h-0 flex-1 overflow-hidden pr-1">
                <OutlookMonthCalendar />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center  gap-3 border-t px-6 py-4">
          <div className="flex items-center gap-2 text-[20px] text-[#202020]">
            <span>Select Attendance Period</span>
            <input
              type="text"
              placeholder="DD/MM/YYYY"
              value={from}
              onChange={(e) => setFrom(maskDate(e.target.value))}
              onBlur={(e) => setFromValid(validateDateString(e.target.value))}
              inputMode="numeric"
              maxLength={10}
              className="w-[350px] rounded-md border border-gray-300 px-3 py-2 text-[12px] outline-none focus:ring-1 focus:ring-red-300"
            />
            <span>-</span>
            <input
              type="text"
              placeholder="DD/MM/YYYY"
              value={to}
              onChange={(e) => setTo(maskDate(e.target.value))}
              onBlur={(e) => setToValid(validateDateString(e.target.value))}
              inputMode="numeric"
              maxLength={10}
              className="w-[350px] rounded-md border border-gray-300 px-3 py-2 text-[12px] outline-none focus:ring-1 focus:ring-red-300"
            />
          </div>
          <button className="bg-[#F43F46] hover:bg-[#e83b42] text-white text-[12px] font-medium px-4 py-2 rounded-md">
            Export Employee Attendance
          </button>
        </div>
      </div>
    </div>
  );
}

function mockAccrual(p: Person): string {
  if (p.type?.toLowerCase().includes("intern")) return "1";
  if (p.type?.toLowerCase().includes("probation")) return "0";
  return "1.25";
}

function mockBalance(p: Person): number {
  let hash = 0;
  for (let i = 0; i < p.name.length; i++) hash += p.name.charCodeAt(i);
  return (hash % 15) - 5;
}

function MonthScroller({
  onVisibleMonthChange,
  onVisibleYearMonthChange,
  scrollRootRef,
  selectedPerson,
  attendance,
  selectedDateStatus,
  onSelectDay,
  eventsByDate,
  openDayKey,
  setOpenDayKey,
}: {
  onVisibleMonthChange: (label: string) => void;
  onVisibleYearMonthChange: (year: number, month: number) => void;
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  selectedPerson?: Person;
  attendance: Record<string, "P" | "L" | "H" | "W" | undefined>;
  selectedDateStatus: {
    date: Date | null;
    status: "P" | "L" | "H" | "W" | undefined;
  };
  onSelectDay: (date: Date, status: "P" | "L" | "H" | "W" | undefined) => void;
  eventsByDate: Record<string, OutlookEvent[]>;
  openDayKey: string | null;
  setOpenDayKey: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const now = new Date();

  // Build a list of months around current (previous 6, current, next 6)
  const months = useMemo(() => {
    const arr: { year: number; month: number; key: string }[] = [];
    for (let offset = -6; offset <= 6; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
      arr.push({
        year: d.getFullYear(),
        month: d.getMonth(),
        key: `${d.getFullYear()}-${d.getMonth()}`,
      });
    }
    return arr;
  }, [now]);

  // Observe month sections to update the top-right label
  useEffect(() => {
    const rootEl = scrollRootRef.current;
    if (!rootEl) return;
    const sections = Array.from(
      rootEl.querySelectorAll<HTMLElement>("[data-month-section]")
    ).filter(Boolean);
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        // Pick the most visible entry near the top
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? -1 : 1
          )[0];
        if (!visible) return;
        const label = visible.target.getAttribute("data-month-label");
        if (label) onVisibleMonthChange(label);
        const yAttr = visible.target.getAttribute("data-year");
        const mAttr = visible.target.getAttribute("data-month-index");
        if (yAttr && mAttr)
          onVisibleYearMonthChange(Number(yAttr), Number(mAttr));
      },
      {
        root: rootEl,
        threshold: [0.5, 0.75, 1],
        rootMargin: "0px 0px -60% 0px", // bias towards the month closest to the top
      }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onVisibleMonthChange, scrollRootRef]);

  return (
    <div className="pb-2">
      {/* Sticky weekday header with zero gap to grid */}
      <div className="sticky top-0 z-10 bg-white">
        <WeekdayHeader />
      </div>
      {/* Months */}
      <div className="flex flex-col gap-0">
        {months.map(({ year, month, key }) => (
          <MonthSection
            key={key}
            year={year}
            month={month}
            onSelectDay={onSelectDay}
            selectedDate={selectedDateStatus.date}
            now={now}
            selectedPersonAttendance={attendance}
            eventsByDate={eventsByDate}
            openDayKey={openDayKey}
            setOpenDayKey={setOpenDayKey}
          />
        ))}
      </div>
    </div>
  );
}

function WeekdayHeader() {
  const dayHeaders = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="grid grid-cols-7 text-[12px] text-[#202020] border-b border-gray-200">
      {dayHeaders.map((h) => (
        <div key={h} className="h-7 flex items-center justify-center">
          {h}
        </div>
      ))}
    </div>
  );
}

function MonthSection({
  year,
  month,
  selectedDate,
  onSelectDay,
  now,
  selectedPersonAttendance,
  eventsByDate,
  openDayKey,
  setOpenDayKey,
}: {
  year: number;
  month: number; // 0-based
  selectedDate: Date | null;
  onSelectDay: (date: Date, status: "P" | "L" | "H" | "W" | undefined) => void;
  now: Date;
  selectedPersonAttendance: Record<string, "P" | "L" | "H" | "W" | undefined>;
  eventsByDate: Record<string, OutlookEvent[]>;
  openDayKey: string | null;
  setOpenDayKey: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const todayDate = now.getDate();
  const todayMonth = now.getMonth();
  const todayYear = now.getFullYear();

  const firstOfMonth = new Date(year, month, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7; // Monday-first
  const daysInThisMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { day: number; inMonth: boolean; date: Date }[] = [];
  for (let i = 0; i < startOffset; i++) {
    const d = daysInPrevMonth - startOffset + 1 + i;
    cells.push({ day: d, inMonth: false, date: new Date(year, month - 1, d) });
  }
  for (let d = 1; d <= daysInThisMonth; d++) {
    cells.push({ day: d, inMonth: true, date: new Date(year, month, d) });
  }
  while (cells.length < 42) {
    const nextD = cells.length - (startOffset + daysInThisMonth) + 1;
    cells.push({
      day: nextD,
      inMonth: false,
      date: new Date(year, month + 1, nextD),
    });
  }

  const sectionLabel = new Date(
    year,
    month,
    Math.min(12, daysInThisMonth)
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <section
      data-month-section
      data-month-label={sectionLabel}
      data-year={String(year)}
      data-month-index={String(month)}
      className="select-none"
    >
      <span className="sr-only">{sectionLabel}</span>
      <div className="grid grid-cols-7">
        {cells.map((c, idx) => {
          const isToday =
            c.inMonth &&
            year === todayYear &&
            month === todayMonth &&
            c.day === todayDate;
          const isSelected = !!(
            selectedDate &&
            selectedDate.getFullYear() === c.date.getFullYear() &&
            selectedDate.getMonth() === c.date.getMonth() &&
            selectedDate.getDate() === c.date.getDate()
          );

          // Build keys: UTC for events (Graph response normalized to UTC), local for attendance dataset
          const eventsKey = formatDateKeyUTC(c.date);
          const statusKey = formatDateKey(c.date);
          const status = selectedPersonAttendance[statusKey];
          const markerText =
            status === "P" || status === "L" || status === "H" ? status : "";
          const markerClass =
            status === "P"
              ? "bg-gray-100 text-gray-600 ring-1 ring-gray-200"
              : status === "H"
              ? "bg-purple-50 text-[#8B5CF6] ring-1 ring-purple-200"
              : status === "L"
              ? "bg-red-50 text-[#F43F46] ring-1 ring-red-200"
              : "bg-transparent text-transparent";

          const showCross =
            c.inMonth && (status === "W" || (!status && c.date.getDay() === 0));
          return (
            <button
              type="button"
              key={idx}
              onClick={() => {
                onSelectDay(c.date, status);
                const k = formatDateKeyUTC(c.date);
                setOpenDayKey((prev) => (prev === k ? null : k));
              }}
              onMouseEnter={() => {
                const k = formatDateKeyUTC(c.date);
                setHoverDayKey(k);
              }}
              onMouseLeave={() => setHoverDayKey(null)}
              className={`relative w-full aspect-square border transition ${
                c.inMonth
                  ? "bg-white border-gray-200"
                  : "bg-gray-50 border-gray-100 text-gray-400"
              } ${
                isSelected
                  ? "border-2 border-[#F43F46] ring-2 ring-[#F43F46]/40"
                  : ""
              }`}
            >
              {/* day number */}
              <span
                className={`absolute top-1 left-1 text-[10px] ${
                  c.inMonth ? "text-gray-500" : "text-gray-400"
                }`}
              >
                {String(c.day).padStart(2, "0")}
              </span>
              {/* circular marker */}
              {c.inMonth && markerText && (
                <span
                  className={`absolute inset-0 m-auto h-5 w-5 rounded-full flex items-center justify-center text-[10px] ${markerClass}`}
                >
                  {markerText}
                </span>
              )}
              {/* event indicator (from server events) */}
              {c.inMonth && (eventsByDate[eventsKey]?.length || 0) > 0 && (
                <span className="absolute bottom-1 right-1 min-w-[14px] px-1 h-4 rounded-full bg-sky-100 text-sky-700 text-[10px] flex items-center justify-center">
                  {eventsByDate[eventsKey].length}
                </span>
              )}

              {/* simple popover listing events */}
              {openDayKey === eventsKey && (eventsByDate[eventsKey]?.length || 0) > 0 && (
                <div className="absolute z-20 bottom-6 right-1 w-44 max-h-44 overflow-auto rounded-md border border-gray-200 bg-white shadow-md p-2 text-[11px] text-gray-700">
                  {eventsByDate[eventsKey].map((ev) => {
                    const s = ev.start?.dateTime
                      ? new Date(ev.start.dateTime)
                      : null;
                    const e = ev.end?.dateTime
                      ? new Date(ev.end.dateTime)
                      : null;
                    const time =
                      s && e
                        ? `${s.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })} - ${e.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}`
                        : "All day";
                    return (
                      <div key={ev.id} className="mb-1 last:mb-0">
                        <div className="font-medium truncate">
                          {ev.subject || "(No title)"}
                        </div>
                        <div className="text-gray-500">{time}</div>
                      </div>
                    );
                  })}
                </div>
              )}
              {/* cross overlay for weekend/off-day */}
              {showCross && (
                <svg
                  className="absolute inset-0 h-full w-full opacity-10"
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <path d="M10 10 L90 90" stroke="#D1D5DB" strokeWidth="3" />
                  <path d="M90 10 L10 90" stroke="#D1D5DB" strokeWidth="3" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

// Helpers
function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDateKeyUTC(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Date input helpers: enforce DD/MM/YYYY while typing and validate on blur
function maskDate(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8); // DDMMYYYY
  const dd = digits.slice(0, 2);
  const mm = digits.slice(2, 4);
  const yyyy = digits.slice(4, 8);
  if (digits.length <= 2) return dd;
  if (digits.length <= 4) return `${dd}/${mm}`;
  return `${dd}/${mm}/${yyyy}`;
}

function validateDateString(value: string): boolean {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;
  const [ddStr, mmStr, yyyyStr] = value.split("/");
  const dd = Number(ddStr);
  const mm = Number(mmStr);
  const yyyy = Number(yyyyStr);
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;
  const daysInMonth = new Date(yyyy, mm, 0).getDate();
  return dd <= daysInMonth;
}
