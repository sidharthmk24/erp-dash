"use client";
import React from "react";
import InfoButton from "../OverviewComponent/InfoButton";
import { people, Person } from "@/utils/employe";

export type CalendarEvent = {
  id: string;
  date: Date;
  title: string;
  subtitle?: string;
  color: string;
  tone?: "light" | "solid";
  icon?: string;
  avatarSrc?: string;
  accentColor?: string;
  subtitleColor?: string;
  iconPath?: string;
  iconColor?: string;
  panelType?: "editable" | "info"; // controls which button appears
  // Extended fields to mirror CalendarCreateModal payload
  dateEnd?: Date; // optional end date for range display
  assignees?: string[]; // names to show in attendee list
  publishedBy?: string; // e.g., "HR Team"
  notifyText?: string; // optional callout under title
};

// Darken/lighten a hex color by a factor (-1..1)
function shadeHex(hex: string, factor: number) {
  const m = hex?.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return hex;
  const to = (i: number) => {
    const v = Math.max(
      0,
      Math.min(255, Math.round(parseInt(m[i], 16) * (1 + factor)))
    );
    return v.toString(16).padStart(2, "0");
  };
  return `#${to(1)}${to(2)}${to(3)}`;
}

export default function ReminderCard({
  ev,
  side = "right",
  onEdit,
}: {
  ev: CalendarEvent;
  side?: "left" | "right";
  onEdit?: (ev: CalendarEvent) => void;
}) {
  const textColor = "#202020";
  const pillBg = ev.tone === "light" ? ev.color : ev.color;
  const pillText = ev.tone === "light" ? "#202020" : "#202020";

  const derivedAccent = React.useMemo(() => {
    if (ev.accentColor) return ev.accentColor;
    return shadeHex(ev.color, -0.18);
  }, [ev.accentColor, ev.color]);

  const subtitleClr = ev.iconColor || ev.subtitleColor || derivedAccent;
  const hasAvatar = Boolean(ev.avatarSrc);

  // helpers to display date header and attendee list
  const formatRange = React.useMemo(() => {
    const start = ev.date instanceof Date ? ev.date : new Date(ev.date);
    const end = ev.dateEnd
      ? ev.dateEnd instanceof Date
        ? ev.dateEnd
        : new Date(ev.dateEnd)
      : undefined;
    const fmt = (d: Date) =>
      d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    if (end && end.getTime() !== start.getTime()) {
      // If same month+year, compact like "26 - 30 Sep 2025"
      const sameMonth =
        start.getMonth() === end.getMonth() &&
        start.getFullYear() === end.getFullYear();
      if (sameMonth) {
        const dayStart = start.toLocaleDateString("en-GB", { day: "2-digit" });
        const dayEnd = end.toLocaleDateString("en-GB", { day: "2-digit" });
        const rest = end.toLocaleDateString("en-GB", {
          month: "short",
          year: "numeric",
        });
        return `${dayStart} - ${dayEnd} ${rest}`;
      }
      return `${fmt(start)} - ${fmt(end)}`;
    }
    return fmt(start);
  }, [ev.date, ev.dateEnd]);

  const resolvePerson = (name: string): Person | undefined =>
    people.find((p) => p.name === name);

  const getInitials = (n: string) =>
    (n || "")
      .split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const iconMaskStyle: any = ev.iconPath
    ? {
        WebkitMaskImage: `url(${ev.iconPath})`,
        maskImage: `url(${ev.iconPath})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        backgroundColor: ev.iconColor || subtitleClr,
      }
    : undefined;

  // whether this event is published by HR (used to control whether the published-by UI appears)
  const publishedByHR = React.useMemo(() => {
    return Boolean(
      ev.publishedBy && String(ev.publishedBy).toLowerCase().includes("hr")
    );
  }, [ev.publishedBy]);

  // notification UI state (local to this card)
  const [showNotifyCTA, setShowNotifyCTA] = React.useState(false);
  const [showNotifyPanel, setShowNotifyPanel] = React.useState(false);
  const notifyOptions = [
    "The Day before at 04:00pm",
    "The Day before at 06:00pm",
    "The Day of at 09:00am",
    "The Day of at 12:00pm",
    "The Day of at 04:00pm",
    "The Day of at 06:00pm",
    "The Day of at 08:00pm",
    "The Day of at 10:00pm",
  ];
  const [notifyDraft, setNotifyDraft] = React.useState<string>(
    notifyOptions[0]
  );
  const [notifyAdded, setNotifyAdded] = React.useState<string | null>(
    ev.notifyText || null
  );

  React.useEffect(() => {
    // keep local added notification in sync if parent passes notifyText
    setNotifyAdded(ev.notifyText || null);
  }, [ev.notifyText]);

  return (
    <div className="group/card relative">
      {/* Card core */}
      <div
        className="relative rounded-lg w-full px-3 py-3 shadow-sm border "
        style={{ background: pillBg, borderColor: "#EDEDED" }}
      >
        {/* Accent strip */}
        <div
          aria-hidden
          className="absolute left-0 top-0 h-full w-[8px] rounded-l-[12px]"
          style={{ background: derivedAccent }}
        />

        <div className="flex items-start gap-2">
          <div className="min-w-0 ms-1">
            <div
              className="text-[14px] leading-3 font-normal tracking-wider"
              style={{ color: textColor }}
            >
              {ev.title}
            </div>
            {ev.subtitle && (
              <div className="mt-1 flex items-center gap-2 min-w-0">
                {ev.iconPath ? (
                  <span
                    className="h-4 w-4 inline-block flex-shrink-0"
                    style={iconMaskStyle}
                  />
                ) : ev.icon ? (
                  ev.icon.startsWith("/svgs/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={ev.icon}
                      alt=""
                      className="h-4 w-4 flex-shrink-0"
                    />
                  ) : (
                    <span
                      className="text-[10px]"
                      style={{ color: subtitleClr }}
                    >
                      {ev.icon}
                    </span>
                  )
                ) : null}
                <span className="text-[10px]" style={{ color: subtitleClr }}>
                  {ev.subtitle}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hover side panel */}
      <div
        className={`pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 opacity-0 transition-opacity duration-150
          group-hover/card:opacity-100 group-hover/card:pointer-events-auto hover:opacity-100 hover:pointer-events-auto
          ${side === "left" ? "right-full -mr-px" : "left-full -ml-px"}
        `}
      >
        <div className="relative">
          {/* Tail shape */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-0 h-0  
              ${
                side === "left"
                  ? "border-l-[32px] border-l-white border-y-transparent right-2 translate-x-full"
                  : "border-r-[32px] border-r-white border-y-transparent left-3 -translate-x-full "
              }
              border-y-[15px] border-y-transparent rounded-[2px]`}
            style={{ filter: "drop-shadow(0 0 4px rgba(0,0,0,0.08))" }}
          />

          {/* Panel container */}
          <div
            className="relative ms-2 min-w-[250px] max-h-[512px] overflow-y-auto overflow-x-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] border py-2"
            style={{ borderColor: "#ECECEC" }}
          >
            {/* Header: date and edit button */}
            <div className="flex items-start justify-between px-4 pb-0">
              <div className="text-[12px] text-[#7A7A7A]">{formatRange}</div>
              <div className="flex items-center">
                {ev.panelType === "editable" ? (
                  <button
                    className=" rounded-md transition-colors w-6"
                    onClick={() =>
                      onEdit ? onEdit(ev) : alert(`Edit ${ev.title}`)
                    }
                  >
                    <img
                      src="/svgs/events/edit.svg"
                      alt="edit"
                      className="h-5 w-5"
                    />
                  </button>
                ) : ev.panelType === "info" ? (
                  <InfoButton
                    tooltip="Only selected members will see this event"
                    style1="top-full"
                    style2="-top-1"
                  />
                ) : null}
              </div>
            </div>

            {/* Title */}
            <div className="px-3 text-[18px] font-semibold text-[#202020]">
              {ev.title}
            </div>

            {/* Subtitle callout */}
            {ev.subtitle && (
              <div className="px-3  flex items-center gap-2">
                {ev.iconPath ? (
                  <span
                    className="h-4 w-4 inline-block flex-shrink-0"
                    style={iconMaskStyle}
                  />
                ) : ev.icon ? (
                  ev.icon.startsWith("/svgs/") ? (
                    <img
                      src={ev.icon}
                      alt=""
                      className="h-4 w-4 flex-shrink-0"
                    />
                  ) : (
                    <span
                      className="text-[12px]"
                      style={{ color: subtitleClr }}
                    >
                      {ev.icon}
                    </span>
                  )
                ) : null}
                <span className="text-[12px]" style={{ color: subtitleClr }}>
                  {ev.subtitle}
                </span>
              </div>
            )}

            {/* Published by (click to add notification) */}
            {publishedByHR && (notifyAdded || ev.panelType === "editable") && (
              <div className="px-3 mt-3 flex items-start gap-2 relative">
                <img
                  src="/svgs/publishedByIcon.svg"
                  alt="published by"
                  className="h-4 w-4 mt-0.5"
                />
                <div>
                  <button
                    type="button"
                    // Only allow click if in editable mode AND no notification is set yet
                    onClick={() => {
                      if (ev.panelType === "editable" && !notifyAdded) {
                        setShowNotifyCTA((s) => !s);
                        setShowNotifyPanel(false);
                      }
                    }}
                    className={`text-left text-[12px] ${
                      ev.panelType === "editable" && !notifyAdded
                        ? "text-[#7A7A7A] hover:text-[#6a6a6a]" // Clickable style
                        : "text-[#7A7A7A]" // Static style
                    }`}
                  >
                    {`Published by ${ev.publishedBy || "HR Team"}`}
                  </button>
                  {notifyAdded && (
                    <div className="text-[12px] text-[#505050] mt-1">
                      {notifyAdded}
                    </div>
                  )}
                </div>

                {/* Add Notification CTA (Visible only if editable and not yet added) */}
                {ev.panelType === "editable" &&
                  !notifyAdded &&
                  showNotifyCTA &&
                  !showNotifyPanel && (
                    <div className="mt-3 w-56 flex items-center gap-2 absolute left-6 top-8 z-20">
                      <img
                        src="/svgs/bellIcon.svg"
                        alt=""
                        className="h-4 w-4 mt-1"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNotifyPanel(true)}
                        className="text-[12px] text-[#F43F46] hover:text-[#821A1E]"
                      >
                        Add Notification
                      </button>
                    </div>
                  )}

                {/* Notification Options Panel (Visible only if editable) */}
                {ev.panelType === "editable" && showNotifyPanel && (
                  <div className="absolute left-6 top-8 z-30 w-56 rounded-md border bg-white shadow-md p-2">
                    <div className="text-[12px] text-[#202020] mb-2">
                      Add notification
                    </div>
                    <div className="max-h-40 overflow-auto">
                      {notifyOptions.map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-2 py-1 text-[12px] text-[#505050] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={`notify-opt-${ev.id}`}
                            value={opt}
                            checked={notifyDraft === opt}
                            onChange={() => setNotifyDraft(opt)}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        className="text-[12px] text-[#838383] hover:text-[#505050]"
                        onClick={() => setShowNotifyPanel(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="text-[12px] px-2 py-1 rounded bg-[#F43F46] text-white hover:opacity-90"
                        onClick={() => {
                          setNotifyAdded(notifyDraft);
                          setShowNotifyPanel(false);
                          setShowNotifyCTA(false);
                        }}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Attendees list */}
            {Array.isArray(ev.assignees) && ev.assignees.length > 0 && (
              <div className="px-3 mt-2 pb-3 max-h-56 overflow-auto pr-1">
                {ev.assignees.map((name, idx) => {
                  const p = resolvePerson(name);
                  const initials = getInitials(name);
                  return (
                    <div
                      key={`${name}-${idx}`}
                      className="flex items-center gap-3 py-1"
                    >
                      <div
                        className="h-8 w-8 rounded-full border-2 overflow-hidden flex items-center justify-center bg-[#FFEDEF] text-[#821A1E] text-xs font-semibold"
                        style={{ borderColor: ev.color }}
                      >
                        {p?.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.avatar as string}
                            alt={name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          initials
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] text-[#202020] truncate">
                          {name}
                        </div>
                        {idx === 0 && (
                          <div className="text-[11px] text-gray-400 -mt-0.5">
                            Organizer
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {/* end panel container */}
        </div>
        {/* end relative wrapper */}
      </div>
      {/* end hover side panel wrapper */}
    </div>
  );
}
