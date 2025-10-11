"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import CalendarCreateModal from "./CalendarCreateModal";
import ReminderCard, { CalendarEvent } from "./ReminderCard";
import { getMonthEvents } from "./calendarEvents";

type ViewMode = "month" | "week" | "day";

function formatLongDate(d: Date) {
  return d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function startOfWeek(date: Date) {
  const d = new Date(date);
  // Make Monday the first day of the week (0=Sun, 1=Mon,...)
  const day = (d.getDay() + 6) % 7; // 0..6 for Mon..Sun
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfMonth(date: Date) {
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const weekdayLabels = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function CalendarPage() {
  const [view, setView] = React.useState<ViewMode>("month");
  const [cursor, setCursor] = React.useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = React.useState<Date>(new Date());
  const [createOpen, setCreateOpen] = React.useState(false);
  const [createDate, setCreateDate] = React.useState<Date | null>(null);
  // dynamic events created via the modal
  const [dynamicEvents, setDynamicEvents] = React.useState<CalendarEvent[]>([]);
  // edit mode state for opening modal from ReminderCard edit icon
  const [editMode, setEditMode] = React.useState(false);
  const [editInitialTitle, setEditInitialTitle] = React.useState<string | undefined>(undefined);
  const [editingEventId, setEditingEventId] = React.useState<string | null>(null);

  const today = new Date();

  // Load events for the current visible month (static) and merge with dynamic ones
  const monthEventsStatic = React.useMemo<CalendarEvent[]>(
    () => getMonthEvents(cursor.getFullYear(), cursor.getMonth()),
    [cursor]
  );
  const monthEventsCombined = React.useMemo<CalendarEvent[]>(() => {
    const inView = dynamicEvents.filter(
      (e) => e.date.getFullYear() === cursor.getFullYear() && e.date.getMonth() === cursor.getMonth()
    );
    const dynamicIds = new Set(inView.map((e) => e.id));
    const staticFiltered = monthEventsStatic.filter((e) => !dynamicIds.has(e.id));
    return [...staticFiltered, ...inView];
  }, [monthEventsStatic, dynamicEvents, cursor]);
  const eventsForDate = (d: Date) =>
    monthEventsCombined.filter(
      (e) =>
        e.date.getFullYear() === d.getFullYear() &&
        e.date.getMonth() === d.getMonth() &&
        e.date.getDate() === d.getDate()
    );


  const gotoToday = () => {
    const t = new Date();
    setCursor(t);
    setSelectedDate(t);
  };
  const prev = () => {
    if (view === "month") {
      const d = new Date(cursor);
      d.setMonth(d.getMonth() - 1);
      setCursor(d);
    } else if (view === "week") {
      const d = new Date(cursor);
      d.setDate(d.getDate() - 7);
      setCursor(d);
    } else {
      const d = new Date(cursor);
      d.setDate(d.getDate() - 1);
      setCursor(d);
    }
  };
  const next = () => {
    if (view === "month") {
      const d = new Date(cursor);
      d.setMonth(d.getMonth() + 1);
      setCursor(d);
    } else if (view === "week") {
      const d = new Date(cursor);
      d.setDate(d.getDate() + 7);
      setCursor(d);
    } else {
      const d = new Date(cursor);
      d.setDate(d.getDate() + 1);
      setCursor(d);
    }
  };

  // Listen to header Week/Day controls
  React.useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent;
      const v = ce.detail as "week" | "day";
      if (v === "week" || v === "day") setView(v);
    };
    window.addEventListener("calendar-set-view", handler as EventListener);
    return () => window.removeEventListener("calendar-set-view", handler as EventListener);
  }, []);

  const renderMonthGrid = () => {
    const start = startOfWeek(startOfMonth(cursor));
    const end = endOfMonth(cursor);

    // Build 6 weeks (rows) x 7 days (cols) typical month grid
    const cells: Date[] = [];
    let day = new Date(start);
    while (cells.length < 42) {
      cells.push(new Date(day));
      day.setDate(day.getDate() + 1);
    }

    return (
      <div className="bg-white   overflow-hidden">
        {/* Weekday header */}
        <div className="grid grid-cols-7 text-xs text-gray-500 ">
          {weekdayLabels.map((lbl) => (
            <div key={lbl} className="px-4 py-3 text-left font-medium">
              {lbl}
            </div>
          ))}
        </div>
        {/* Days grid */}
        <div className="grid grid-cols-7">
          {cells.map((date, idx) => {
            const inThisMonth = date.getMonth() === cursor.getMonth();
            const isToday = isSameDay(date, today);
            const isSelected = isSameDay(date, selectedDate);
            return (
              <div
                key={idx}
                onClick={() => {
                  if (!inThisMonth) return;
                  setSelectedDate(date);
                }}
                className={`group h-[179px] border-b border-r last:border-r-0 relative p-2 ${
                  inThisMonth ? "cursor-pointer bg-white" : "cursor-default bg-gray-50"
                }`}
                style={{ borderColor: "#eee" }}
              >
                {/* Bottom-right: hover plus and date */}
                <div className="absolute bottom-2 right-2 flex items-center gap-1">
                  {inThisMonth && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCreateDate(date);
                        setCreateOpen(true);
                      }}
                      className="z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Add event"
                    >
                      <img src="/svgs/plusIconRed.svg" alt="Add" className="h-4 w-4" />
                    </button>
                  )}
                  <span
                    className={`pointer-events-none text-xs ${inThisMonth ? "text-gray-500" : "text-gray-400"} ${
                      isToday ? "border border-[#F43F46] rounded-[3px] px-1 text-[#F43F46]" : ""
                    }`}
                  >
                    {String(date.getDate()).padStart(2, "0")}
                  </span>
                </div>
                {isSelected && (
                  <div className="absolute inset-1 ring-1 ring-[#F43F46]/40 pointer-events-none" />
                )}
                {/* Events area */}
                <div className="absolute inset-x-0 top-2 bottom-6  flex flex-col gap-2 mx-1">
                  {eventsForDate(date).map((ev) => (
                    <ReminderCard
                      key={ev.id}
                      ev={ev}
                      side={date.getDay() === 0 ? 'left' : 'right'}
                      onEdit={(event) => {
                        setEditMode(true);
                        setEditInitialTitle(event.title);
                        setEditingEventId(event.id);
                        // ensure this event is editable in dynamic state; add if missing
                        setDynamicEvents((prev) =>
                          prev.some((p) => p.id === event.id) ? prev : [...prev, { ...event }]
                        );
                        setCreateDate(event.date);
                        setSelectedDate(event.date);
                        setCreateOpen(true);
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekGrid = () => {
    const start = startOfWeek(cursor);
    const days: Date[] = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });

    return (
      <div className="bg-white border overflow-hidden">
        {/* Weekday header */}
        <div className="grid grid-cols-7 text-xs text-gray-500 ">
          {weekdayLabels.map((lbl) => (
            <div key={lbl} className="px-4 py-3 text-left font-medium">
              {lbl}
            </div>
          ))}
        </div>
        {/* Day columns */}
        <div className="grid grid-cols-7">
          {days.map((date, idx) => {
            const isToday = isSameDay(date, today);
            return (
              <div
                key={idx}
                onClick={() => setSelectedDate(date)}
                className={`group h-96 border-r last:border-r-0 cursor-pointer relative ${
                  isSameDay(date, selectedDate) ? "bg-rose-50" : ""
                }`}
                style={{ borderColor: "#eee" }}
              >
                {/* Bottom-right: hover plus and date */}
                <div className="absolute bottom-2 right-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCreateDate(date);
                      setCreateOpen(true);
                    }}
                    className="z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Add event"
                  >
                    <img src="/svgs/plusIconRed.svg" alt="Add" className="h-4 w-4" />
                  </button>
                  <span
                    className={`pointer-events-none text-xs ${
                      isToday ? "border border-[#F43F46] rounded-[3px] px-1 text-[#F43F46]" : "text-gray-500"
                    }`}
                  >
                    {date.toLocaleDateString(undefined, { day: "2-digit" })}
                  </span>
                </div>
                {/* Events placeholder */}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const d = selectedDate;
    return (
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="text-sm text-gray-600">
            {d.toLocaleDateString(undefined, { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}
          </div>
        </div>
        <div className="h-96 flex items-center justify-center text-gray-400 text-sm">
          No events for this day.
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex-1 bg-white">
      <div className="w-full">
        {/* Title */}

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between bg-white border px-3 py-2 md:px-6 md:py-3">
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-1 text-sm rounded-sm border border-[#F9F9F9] text-[#838383]  hover:bg-[#FFE1E2] hover:text-[#821A1E]"
              onClick={gotoToday}
            >
              Today
            </button>

            <div className="flex items-center">
              <button
                aria-label="Previous"
                onClick={prev}
                className=" inline-flex text-[#838383] items-center justify-center hover:text-[#484848]"
              >
                {/* Left */}
                {/* <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg> */}
                <ChevronLeft className="h-5 w-5" />
              </button>
                 <button
                aria-label="Next"
                onClick={next}
                className=" inline-flex items-center justify-center ms-1 text-[#838383] hover:text-[#484848]"
              >
                {/* Right */}
                {/* <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg> */}
                <ChevronRight className="h-5 w-5 " />
              </button>
              <div className=" text-sm text-[#838383] select-none">
                {formatLongDate(cursor)}
              </div>
           
            </div>
          </div>

          <div className="relative h-10 w-[140px] rounded-full bg-[#F5F5F5] overflow-hidden ">
            {/* Sliding background */}
            <div
              className={`absolute top-1 bottom-1 w-[68px] rounded-full bg-[#F43F46] transition-transform duration-200 ease-out ${
                view === "week" ? "translate-x-[70px]" : "translate-x-1"
              }`}
            />
            {/* Options */}
            <div className="absolute inset-0 grid grid-cols-2 text-sm">
              <button
                type="button"
                className={`z-10 flex items-center justify-center px-2  ${
                  view === "month" ? "text-white" : "text-[#838383] hover:text-[#484848]"
                }`}
                onClick={() => setView("month")}
              >
                Month
              </button>
              <button
                type="button"
                className={`z-10 flex items-center justify-center px-2 ${
                  view === "week" ? "text-white" : "text-[#838383] hover:text-[#484848]"
                }`}
                onClick={() => setView("week")}
              >
                Week
              </button>
            </div>
          </div>
        </div>

        {view === "month" ? renderMonthGrid() : view === "week" ? renderWeekGrid() : renderDayView()}
      </div>
      {/* Create Modal */}
      <CalendarCreateModal
        open={createOpen}
        date={createDate || selectedDate}
        onClose={() => {
          setCreateOpen(false);
          setEditMode(false);
          setEditInitialTitle(undefined);
          setCreateDate(null);
          setEditingEventId(null);
        }}
        editMode={editMode}
        initialTitle={editInitialTitle}
        onPublish={(payload) => {
          const dt: Date = payload?.date ? new Date(payload.date) : new Date(selectedDate);
          // Choose some gentle defaults; you can refine colors/icons per tab later
          const tab = payload?.tab as string | undefined;
          const defaultsByTab: Record<string, { color: string; accentColor: string; iconPath?: string; iconColor?: string }> = {
            "Team Holiday": { color: "#F5F1FF", accentColor: "#BFA2FF", iconPath: "/svgs/events/building.svg", iconColor: "#4E4BA9" },
            "Review Meeting": { color: "#FFF5C1", accentColor: "#FFEB80", iconPath: "/svgs/events/bell.svg", iconColor: "#FD9B00" },
            "HR Initiatives": { color: "#CFFBFF", accentColor: "#82F4FE", iconPath: "/svgs/events/star.svg", iconColor: "#19C6EC" },
            "Last Day": { color: "#FEEBEC", accentColor: "#FEB0CD", iconPath: "/svgs/events/bell.svg", iconColor: "#E33939" },
          };
          const dflt = tab && defaultsByTab[tab] ? defaultsByTab[tab] : { color: "#EAF2FF", accentColor: "#BBD4FF", iconPath: "/svgs/events/star.svg", iconColor: "#5A7EC5" };
          if (payload?.editMode && editingEventId) {
            // update just the edited card
            setDynamicEvents((prev) =>
              prev.map((e) =>
                e.id === editingEventId
                  ? {
                      ...e,
                      date: dt,
                      title: payload?.title || e.title,
                      subtitle: payload?.subtitle ?? payload?.time ?? payload?.location ?? e.subtitle,
                      color: dflt.color,
                      accentColor: dflt.accentColor,
                      iconPath: payload?.iconPath ?? dflt.iconPath,
                      iconColor: dflt.iconColor,
                      assignees: Array.isArray(payload?.assignees) ? payload.assignees : e.assignees,
                      publishedBy: e.publishedBy || "HR Team",
                    }
                  : e
              )
            );
          } else {
            // create a new event from the plus button/modal
            const id = `dyn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const newEvent: CalendarEvent = {
              id,
              date: dt,
              title: payload?.title || "Untitled",
              subtitle: payload?.subtitle ?? payload?.time ?? payload?.location ?? undefined,
              tone: "solid",
              color: dflt.color,
              accentColor: dflt.accentColor,
              iconPath: payload?.iconPath ?? dflt.iconPath,
              iconColor: dflt.iconColor,
              panelType: "editable",
              assignees: Array.isArray(payload?.assignees) ? payload.assignees : [],
              publishedBy: "HR Team",
            };
            setDynamicEvents((prev) => [...prev, newEvent]);
          }
          // reset edit mode after publish
          setEditMode(false);
          setEditInitialTitle(undefined);
          setEditingEventId(null);
        }}
      />
    </div>
  );
}
