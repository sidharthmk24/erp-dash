"use client";
import React from "react";
import InfoButton from "@/components/OverviewComponent/InfoButton";
import { people, Person } from "@/utils/employe";
import { ChevronDownIcon, Clock, MapPin } from "lucide-react";

type TabKey = "Team Holiday" | "Review Meeting" | "HR Initiatives" | "Last Day";

export default function CalendarCreateModal({
  open,
  date,
  onClose,
  onPublish,
  editMode = false,
  initialTitle,
}: {
  open: boolean;
  date: Date;
  onClose: () => void;
  onPublish?: (payload: any) => void;
  editMode?: boolean;
  initialTitle?: string;
}) {
  const [title, setTitle] = React.useState("");
  const [tab, setTab] = React.useState<TabKey>("Team Holiday");
  const [holidayType, setHolidayType] = React.useState<
    "Team-wide" | "Optional Holiday"
  >("Team-wide");
  const [lastDayType, setLastDayType] = React.useState<
    "Last Day" | "Full Time" | "Probation" | "Internship"
  >("Last Day");
  const [desc, setDesc] = React.useState("");
  const [editingAssignees, setEditingAssignees] = React.useState(false);
  const [editingDesc, setEditingDesc] = React.useState(false);
  const [editingTime, setEditingTime] = React.useState(false);
  const [editingLocation, setEditingLocation] = React.useState(false);
  const [openHolidayMenu, setOpenHolidayMenu] = React.useState(false);
  const [openLastDayMenu, setOpenLastDayMenu] = React.useState(false);
  // notifications under Published by HR Team
  const [showNotifyPanel, setShowNotifyPanel] = React.useState(false);
  const [notifyValue, setNotifyValue] = React.useState(
    "The day before at 04:00pm"
  );
  const [openNotifyMenu, setOpenNotifyMenu] = React.useState(false);
  const [showNotifyCTA, setShowNotifyCTA] = React.useState(false);
  // edit-mode specific notify-all checkbox
  const [notifyAllChange, setNotifyAllChange] = React.useState(false);

  // subtitle and icon under the title
  const [subtitleText, setSubtitleText] = React.useState("");
  const [subtitleIconPath, setSubtitleIconPath] = React.useState<string | undefined>(undefined);
  const [openSubtitleIconMenu, setOpenSubtitleIconMenu] = React.useState(false);
  const eventIconOptions: { label: string; path: string }[] = [
    { label: "Building", path: "/svgs/events/building.svg" },
    { label: "Bell", path: "/svgs/events/bell.svg" },
    { label: "Star", path: "/svgs/events/star.svg" },
  ];

  // time input state (numeric-only HHMM) and meridiem - separate for start and end
  const [timeDigitsFrom, setTimeDigitsFrom] = React.useState(""); // up to 4 digits HHMM
  const [timeDigitsTo, setTimeDigitsTo] = React.useState(""); // up to 4 digits HHMM
  const [timeValidFrom, setTimeValidFrom] = React.useState(true);
  const [timeValidTo, setTimeValidTo] = React.useState(true);
  const [fromMeridiem, setFromMeridiem] = React.useState<"am" | "pm">("am");
  const [toMeridiem, setToMeridiem] = React.useState<"am" | "pm">("am");
  const [publishedByHR, setPublishedByHR] = React.useState(false);


  // location state (persist value between edit/view)
  const [location, setLocation] = React.useState("");

  // helpers for assignee avatar/initials list rendering
  const getInitials = (n: string) =>
    n
      .split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  // chosen calendars (employees)
  const [assignees, setAssignees] = React.useState<string[]>([]);
  const [assigneeInput, setAssigneeInput] = React.useState("");
  const suggestions = React.useMemo<Person[]>(() => {
    const q = assigneeInput.trim().toLowerCase();
    if (!q) return [] as Person[];
    return people
      .filter(
        (p) => p.name.toLowerCase().includes(q) && !assignees.includes(p.name)
      )
      .slice(0, 6);
  }, [assigneeInput, assignees]);

  React.useEffect(() => {
    if (!open) {
      setTitle("");
      setHolidayType("Team-wide");
      setLastDayType("Last Day");
      setDesc("");
      setEditingTime(false);
      setEditingLocation(false);
      setAssignees([]);
      setAssigneeInput("");
      setTab("Team Holiday");
      setOpenHolidayMenu(false);
      setOpenLastDayMenu(false);
      setShowNotifyPanel(false);
      setOpenNotifyMenu(false);
      setShowNotifyCTA(false);
      setSubtitleText("");
      setSubtitleIconPath(undefined);
      // reset time inputs and meridiem
      setTimeDigitsFrom("");
      setTimeDigitsTo("");
      setTimeValidFrom(true);
      setTimeValidTo(true);
      setFromMeridiem("am");
      setToMeridiem("am");
      setLocation("");
      setNotifyAllChange(false);
    } else {
      // when opening in edit mode, prefill title if provided
      if (editMode && initialTitle) {
        setTitle(initialTitle);
      }
    }
  }, [open, editMode, initialTitle]);

  // Prevent background scroll when modal is open
  React.useEffect(() => {
    if (open && typeof document !== "undefined") {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  if (!open) return null;

  const formattedDate = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Helpers to format and validate time based on digits
  const formatFromTimeFromDigits = (d: string) => {
    const digits = (d || "").replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits; // show hours as typed
    return `${digits.slice(0, 2)}:${digits.slice(2)}`; // HH:MM when >=3 digits
  };
  const formatToTimeFromDigits = (d: string) => {
    const digits = (d || "").replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits; // show hours as typed
    return `${digits.slice(0, 2)}:${digits.slice(2)}`; // HH:MM when >=3 digits
  };

  const validateTimeDigits12h = (d: string) => {
    if (d.length !== 4) return false;
    const hh = parseInt(d.slice(0, 2), 10);
    const mm = parseInt(d.slice(2, 4), 10);
    if (Number.isNaN(hh) || Number.isNaN(mm)) return false;
    // 12-hour: 01..12
    if (hh < 1 || hh > 12) return false;
    if (mm < 0 || mm > 59) return false;
    return true;
  };

  // Build a human-readable time string for display when not editing
  const getTimeDisplay = () => {
    const fromOk = timeValidFrom && timeDigitsFrom.length === 4;
    const toOk = timeValidTo && timeDigitsTo.length === 4;
    if (!fromOk && !toOk) return "";
    const fromStr = fromOk
      ? `${formatFromTimeFromDigits(timeDigitsFrom)} ${fromMeridiem}`
      : "";
    const toStr = toOk
      ? `${formatToTimeFromDigits(timeDigitsTo)} ${toMeridiem}`
      : "";
    return fromOk && toOk ? `${fromStr} - ${toStr}` : fromStr || toStr;
  };

  const publish = () => {
    const fromOk = timeValidFrom && timeDigitsFrom.length === 4;
    const toOk = timeValidTo && timeDigitsTo.length === 4;
    const fromStr = fromOk
      ? `${formatFromTimeFromDigits(timeDigitsFrom)} ${fromMeridiem}`
      : "";
    const toStr = toOk
      ? `${formatToTimeFromDigits(timeDigitsTo)} ${toMeridiem}`
      : "";
    const timeForPayload =
      fromOk || toOk ? `${fromStr}${fromOk && toOk ? " - " : ""}${toStr}` : "";
    const payload: any = {
      title,
      tab,
      holidayType,
      lastDayType,
      desc,
      assignees,
      time: timeForPayload,
      subtitle: subtitleText,
      iconPath: subtitleIconPath,
      location,
      date,
      editMode,
      notifyAllChange,
    };

    // only set publishedBy / notifyText when user has opted to publish by HR
    if (publishedByHR) {
      payload.publishedBy = "HR Team";
      // include notifyValue if user selected one
      if (notifyValue) payload.notifyText = notifyValue;
    }
    onPublish?.(payload);
    onClose();
  };

  const tabColors: Record<TabKey, string> = {
    "Team Holiday": "#4F4CA9", // violet
    "Review Meeting": "#FFBA00", // yellow
    "HR Initiatives": "#19C6EC", // blue
    "Last Day": "#F95255", // red
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center ">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Card */}
      <div className="relative z-[101] w-full max-w-2xl rounded-2xl bg-white shadow-xl lg:min-w-[1036px] lg:min-h-[80vh]  overflow-hidden">
        {/* Header bar */}
        <div className="flex items-center justify-between px-10 pt-7 ">
          <div className="text-sm text-[#7A7A7A]">{formattedDate}</div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 inline-flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-10 pt-2 pb-2 max-h-[70vh] overflow-y-auto">
          {/* Title */}
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add Tittle"
            className="w-full text-[24px] md:text-[28px] font-medium text-[#202020] tracking-wide placeholder:text-[#000000] outline-none border-b-2 border-[#F43F46] pb-1"
          />

          {/* Subtitle + Icon */}
          <div className="mt-3 flex items-center gap-3">
            {/* Custom Icon dropdown showing icons, not names */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenSubtitleIconMenu((o) => !o)}
                className="inline-flex items-center gap-2 bg-[#F6F6F6] text-sm text-[#505050] px-3 py-2 rounded-md border border-transparent hover:border-[#F43F46]"
                aria-haspopup="listbox"
                aria-expanded={openSubtitleIconMenu}
              >
                {subtitleIconPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={subtitleIconPath} alt="icon" className="h-4 w-4" />
                ) : (
                  <span className="text-[#838383]">Select icon</span>
                )}
                <ChevronDownIcon className="h-4 w-4 text-[#838383]" />
              </button>
              {openSubtitleIconMenu && (
                <div className="absolute z-10 mt-1 w-36 rounded-md border bg-white shadow-md p-2 grid grid-cols-4 gap-2">
                  {eventIconOptions.map((opt) => (
                    <button
                      key={opt.path}
                      type="button"
                      className={`h-8 w-8 inline-flex items-center justify-center rounded hover:bg-gray-100 ${
                        subtitleIconPath === opt.path ? "ring-1 ring-[#F43F46]" : ""
                      }`}
                      onClick={() => {
                        setSubtitleIconPath(opt.path);
                        setOpenSubtitleIconMenu(false);
                      }}
                      aria-label={opt.label}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={opt.path} alt={opt.label} className="h-5 w-5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <input
              value={subtitleText}
              onChange={(e) => setSubtitleText(e.target.value)}
              placeholder="Add subtitle..."
              className="flex-1 bg-[#F6F6F6] text-sm text-[#505050] px-3 py-2 rounded-md border border-transparent focus:border-[#F43F46]"
            />
          </div>

          {/* Tabs */}
          <div className="mt-6 ">
            <div className="flex items-center gap-10 relative px-4 py-6">
              {(
                [
                  "Team Holiday",
                  "Review Meeting",
                  "HR Initiatives",
                  "Last Day",
                ] as TabKey[]
              ).map((t) => {
                const active = tab === t;
                if (t === "Team Holiday") {
                  return (
                    <div key={t} className="relative">
                      <button
                        onClick={() => setTab(t)}
                        className={`px-3 py-1.5 rounded-md text-[16px] inline-flex items-center gap-2 ${
                          active
                            ? "bg-[#FFEAEC] text-[#821A1E]"
                            : "text-[#838383] hover:bg-gray-100"
                        }`}
                      >
                        <span>{holidayType}</span>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenHolidayMenu((o) => !o);
                          }}
                          className="inline-flex items-center justify-center h-4 w-4 rounded-sm bg-white/10"
                          aria-label="Change holiday type"
                        >
                          <ChevronDownIcon className="h-5 w-5" />
                        </span>
                      </button>
                      {openHolidayMenu && active && (
                        <div
                          className="absolute left-0 mt-1 w-40 rounded-md border bg-white shadow-md z-10"
                          onMouseLeave={() => setOpenHolidayMenu(false)}
                        >
                          {[
                            "Team-wide",
                            "Optional Holiday ",
                            "Team Holiday",
                          ].map((opt) => (
                            <button
                              key={opt}
                              className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                                holidayType === (opt as any)
                                  ? "text-[#821A1E]"
                                  : "text-[#838383]"
                              }`}
                              onClick={() => {
                                setHolidayType(opt as any);
                                setOpenHolidayMenu(false);
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                if (t === "Last Day") {
                  return (
                    <div key={t} className="relative">
                      <button
                        onClick={() => setTab(t)}
                        className={`px-3 py-1.5 rounded-md text-[16px] inline-flex items-center gap-2 ${
                          active
                            ? "bg-[#FFEAEC] text-[#821A1E]"
                            : "text-[#838383] hover:bg-gray-100"
                        }`}
                      >
                        <span className="">{lastDayType}</span>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenLastDayMenu((o) => !o);
                          }}
                          className="inline-flex items-center justify-center h-4 w-4 rounded-sm bg-white/10"
                          aria-label="Change last day type"
                        >
                          <ChevronDownIcon className="h-5 w-5" />
                        </span>
                      </button>
                      {openLastDayMenu && active && (
                        <div
                          className="absolute left-0 mt-1 w-44 rounded-md border bg-white shadow-md z-10"
                          onMouseLeave={() => setOpenLastDayMenu(false)}
                        >
                          {[
                            "Last Day",
                            "Full Time",
                            "Probation",
                            "Internship",
                          ].map((opt) => (
                            <button
                              key={opt}
                              className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                                lastDayType === (opt as any)
                                  ? "text-[#F43F46]"
                                  : "text-[#838383]"
                              }`}
                              onClick={() => {
                                setLastDayType(opt as any);
                                setOpenLastDayMenu(false);
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-3 py-1.5 rounded-md text-sm ${
                      active
                        ? "bg-[#FFEAEC] text-[#821A1E]"
                        : "text-[#838383] hover:bg-gray-100"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab contents */}
          <div className="mt-4 space-y-12 w-full">
            {/* {tab === "Review Meeting" && (
              <div className="text-sm text-gray-600">
                Review Meeting details can go here (time, attendees, etc.).
              </div>
            )} */}
            {/* {tab === "HR Initiatives" && (
              <div className="text-sm text-gray-600">
                Describe the HR initiative and related info.
              </div>
            )} */}

            {/* Add to chosen calendars - inline editable */}
            {/* <div className="flex items-center gap-2"> ... </div> */}
            <div>
              <div className="px-10 grid grid-cols-[24px_1fr] items-start gap-5">
                <img
                  className="h-5 w-5 mt-1.5 "
                  src="/svgs/profilePlus2.svg"
                  alt=""
                />
                {editingAssignees ? (
                  <div
                    className="w-full md:w-3/4 rounded-md  "
                    onBlur={(e) => {
                      // if focus leaves this block, close edit mode
                      if (!e.currentTarget.contains(e.relatedTarget as Node))
                        setEditingAssignees(false);
                    }}
                    tabIndex={-1}
                  >
                    <input
                      autoFocus
                      value={assigneeInput}
                      onChange={(e) => setAssigneeInput(e.target.value)}
                      placeholder="Type a name to add..."
                      className="w-full outline-none bg-[#F6F6F6] text-sm placeholder:text-gray-400 text-[#505050] px-3 py-2 rounded-md border-b-2 border-transparent focus:border-[#F43F46] z-[10000]"
                    />
                    {assignees.length > 0 && (
                      <div className="mb-2 space-y-3">
                        {assignees.map((name, idx) => {
                          const p = people.find((pp) => pp.name === name);
                          const initials = getInitials(name);
                          return (
                            <div
                              key={name}
                              className="flex items-center gap-3 mt-3 group"
                            >
                              <div className="h-8 w-8 rounded-full border-2 border-[#F43F46] overflow-hidden flex items-center justify-center bg-[#FFEDEF] text-[#821A1E] text-xs font-semibold">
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
                              <div className="flex-1">
                                <div className="text-sm text-[#202020] leading-tight">
                                  {name}
                                </div>
                                {idx === 0 && (
                                  <div className="text-[11px] text-gray-400 -mt-0.5">
                                    Organizer
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-2 ml-auto">
                                {idx !== 0 && (
                                  <button
                                    type="button"
                                    className="text-[11px] flex items-center justify-center text-[#838383] border border-[#DBDBDB] px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity "
                                    onClick={() =>
                                      setAssignees((arr) => {
                                        const i = arr.indexOf(name);
                                        if (i <= 0) return arr;
                                        const next = [...arr];
                                        const [person] = next.splice(i, 1);
                                        next.unshift(person);
                                        return next;
                                      })
                                    }
                                  >
                                    Make Organizer
                                  </button>
                                )}
                                <button
                                  className="text-gray-400 hover:text-gray-600 text-sm"
                                  onClick={() =>
                                    setAssignees((arr) =>
                                      arr.filter((n) => n !== name)
                                    )
                                  }
                                  aria-label={`Remove ${name}`}
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {suggestions.length > 0 && (
                      <div className="mt-2 rounded-md overflow-hidden border border-gray-200 shadow-sm bg-white">
                        {suggestions.map((s) => (
                          <button
                            key={s.name}
                            onClick={() => {
                              setAssignees((arr) => [...arr, s.name]);
                              setAssigneeInput("");
                            }}
                            className="block w-full text-left text-sm px-4 py-3 hover:bg-gray-100 focus:bg-gray-200 text-[#404040]"
                          >
                            <span className="font-semibold text-[#202020]">
                              {s.name}
                            </span>
                            {s.role || s.type ? (
                              <span className="text-gray-400">{` - ${
                                s.role ?? s.type
                              }`}</span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500">
                    {" "}
                    <button
                      className="text-[18px] text-[#838383]"
                      onClick={() => setEditingAssignees(true)}
                    >
                      {assignees.length > 0
                        ? assignees.join(", ")
                        : "Add to Chosen Calendars"}
                    </button>
                    <InfoButton
                      tooltip="Only selected members will see this event"
                      style1="top-full"
                      style2="-top-1"
                    />
                  </div>
                )}
              </div>
            </div>

            {tab === "Review Meeting" && (
              <>
                {/* Add Time */}
                <div>
                  <div className="px-10 grid grid-cols-[24px_1fr] items-start gap-5">
                    <img
                      src="/svgs/clockIcon.svg"
                      className="h-5 w-5 mt-1.5 text-[#838383]"
                    />
                    {editingTime ? (
                      <div
                        className="w-full md:w-3/4 rounded-md flex items-center gap-2"
                        onBlur={(e) => {
                          if (
                            !e.currentTarget.contains(e.relatedTarget as Node)
                          )
                            setEditingTime(false);
                        }}
                        tabIndex={-1}
                      >
                        <div className="relative inline-block  mr-4">
                          <input
                            autoFocus
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="00:00"
                            value={formatFromTimeFromDigits(timeDigitsFrom)}
                            onKeyDown={(e) => {
                              const allowed = [
                                "Backspace",
                                "Delete",
                                "ArrowLeft",
                                "ArrowRight",
                                "Tab",
                              ];
                              if (allowed.includes(e.key)) return;
                              if (!/^[0-9]$/.test(e.key)) {
                                e.preventDefault();
                              }
                            }}
                            onChange={(e) => {
                              const digits = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 4);
                              setTimeDigitsFrom(digits);
                              setTimeValidFrom(
                                digits.length < 4
                                  ? true
                                  : validateTimeDigits12h(digits)
                              );
                            }}
                            className={`w-full outline-none bg-[#F6F6F6] text-sm placeholder:text-gray-400 text-[#505050] pl-3 pr-12 py-2 rounded-md border-b-2 ${
                              timeValidFrom
                                ? "border-transparent focus:border-[#F43F46]"
                                : "border-red-400 focus:border-red-500"
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setFromMeridiem((m) => (m === "am" ? "pm" : "am"))
                            }
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm text-[#505050] bg-transparent border-none focus:outline-none"
                            aria-label="Toggle AM/PM"
                          >
                            {fromMeridiem.toUpperCase()}
                          </button>
                        </div>
                        <h3 className="mr-3 text-[#202020] ">To</h3>
                        <div className="relative inline-block ">
                          <input
                            autoFocus
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="00:00"
                            value={formatToTimeFromDigits(timeDigitsTo)}
                            onKeyDown={(e) => {
                              const allowed = [
                                "Backspace",
                                "Delete",
                                "ArrowLeft",
                                "ArrowRight",
                                "Tab",
                              ];
                              if (allowed.includes(e.key)) return;
                              if (!/^[0-9]$/.test(e.key)) {
                                e.preventDefault();
                              }
                            }}
                            onChange={(e) => {
                              const digits = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 4);
                              setTimeDigitsTo(digits);
                              setTimeValidTo(
                                digits.length < 4
                                  ? true
                                  : validateTimeDigits12h(digits)
                              );
                            }}
                            className={`w-full outline-none bg-[#F6F6F6] text-sm placeholder:text-gray-400 text-[#505050] pl-3 pr-12 py-2 rounded-md border-b-2 ${
                              timeValidTo
                                ? "border-transparent focus:border-[#F43F46]"
                                : "border-red-400 focus:border-red-500"
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setToMeridiem((m) => (m === "am" ? "pm" : "am"))
                            }
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm text-[#505050] bg-transparent border-none focus:outline-none"
                            aria-label="Toggle AM/PM"
                          >
                            {toMeridiem.toUpperCase()}
                          </button>
                        </div>
                        {(!timeValidFrom || !timeValidTo) && (
                          <div className="mt-1 text-xs text-red-500">
                            Enter a valid 12-hour time like 09:30 with AM/PM.
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-full md:w-3/4">
                        <button
                          type="button"
                          className="text-[18px] text-[#838383]"
                          onClick={() => setEditingTime(true)}
                        >
                          {getTimeDisplay() || "Add Time"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Add Location */}
                <div>
                  <div className="px-10 grid grid-cols-[24px_1fr] items-start gap-5">
                    <img
                      src="/svgs/locationIcon.svg"
                      className="h-5 w-5 mt-1.5 text-[#838383]"
                    />
                    {editingLocation ? (
                      <div
                        className="w-full md:w-3/4 rounded-md"
                        onBlur={(e) => {
                          if (
                            !e.currentTarget.contains(e.relatedTarget as Node)
                          )
                            setEditingLocation(false);
                        }}
                        tabIndex={-1}
                      >
                        <input
                          autoFocus
                          type="text"
                          placeholder="Add location..."
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full outline-none bg-[#F6F6F6] text-sm placeholder:text-gray-400 text-[#505050] px-3 py-2 rounded-md border-b-2 border-transparent focus:border-[#F43F46]"
                        />
                      </div>
                    ) : (
                      <div className="w-full md:w-3/4">
                        <button
                          type="button"
                          className="text-[18px] text-[#838383]"
                          onClick={() => setEditingLocation(true)}
                        >
                          {location || "Add Location"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Description - inline editable */}
            <div>
              <div className="px-10 grid grid-cols-[24px_1fr] items-start gap-5">
                <img
                  className="h-5 w-5 mt-1.5 "
                  src="/svgs/threelineIcon.svg"
                  alt=""
                />

                {editingDesc ? (
                  <div
                    className="w-full md:w-3/4 rounded-md  "
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node))
                        setEditingDesc(false);
                    }}
                    tabIndex={-1}
                  >
                    <textarea
                      autoFocus
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      rows={1}
                      className="w-full outline-none bg-[#F6F6F6] text-sm placeholder:text-gray-400 text-[#505050] px-3 py-2 rounded-md border-b-4 border-transparent focus:border-[#F43F46] z-[10000]"
                      placeholder="Add description..."
                    />
                  </div>
                ) : (
                  <div className="w-full md:w-3/4">
                    <button
                      type="button"
                      className="text-[18px] text-[#838383] "
                      onClick={() => setEditingDesc(true)}
                    >
                      {desc ? desc : "Add Description"}
                    </button>
                  </div>
                )}
              </div>
            </div>
            {/* Visibility note */}
            <div className=" flex justify-between items-center ">

                 <div className="relative px-10 grid grid-cols-[24px_1fr] items-center gap-5 mb-2">
              <img className="h-5 w-5" src="/svgs/publishedByIcon.svg" alt="" />
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setShowNotifyCTA((s) => !s);
                    setShowNotifyPanel(false);
                    setPublishedByHR((prev) => !prev)
                  }}
                  className={`text-left ${publishedByHR?'text-[#e7e7e7]':'text-[#838383]'} text-[18px] hover:text-[#c2bdbd]`}
                >
                  Published by HR Team
                </button>
                <br />
                <span className="text-[#a5a5a586] text-[14px]">
                  Default visibility | HR Only at Time of Addition
                </span>
              </div>
              {showNotifyCTA && !showNotifyPanel && (
                <div className="mt-3 w-80   flex items-center gap-2">
                  <img
                    src="/svgs/bellIcon.svg"
                    alt=""
                    className="h-5 w-5 mt-1"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNotifyPanel(true)}
                    className="text-[15px]    text-[#F43F46] hover:text-[#821A1E] "
                  >
                    Add Notification
                  </button>
                </div>
              )}

              {showNotifyPanel && (
                <div className="mt-3 w-full ">
                  <div className="flex items-center gap-2">
                    <img
                      src="/svgs/bellIcon.svg"
                      alt=""
                      className="h-5 w-5 mt-1"
                    />
                    <div className="relative flex-1 ">
                      <button
                        type="button"
                        onClick={() => setOpenNotifyMenu((o) => !o)}
                        className="w-full text-left bg-[#F6F6F6] text-[#505050] px-3 py-2 rounded-md border-b-2 border-transparent focus:outline-none focus:border-[#F43F46] inline-flex items-center justify-between"
                      >
                        <span className="truncate">{notifyValue}</span>
                        <ChevronDownIcon className="h-4 w-4 text-[#838383]" />
                      </button>
                      {openNotifyMenu && (
                        <div className="absolute max-h-48 overflow-y-auto left-0 right-0 mt-1 rounded-md border bg-white shadow-md z-[60]">
                          {[
                            "The Day before at 04:00pm",
                            "The Day before at 06:00pm",
                            "The Day of at 09:00am",
                            "The Day of at 12:00pm",
                            "The Day of at 04:00pm",
                            "The Day of at 06:00pm",
                            "The Day of at 08:00pm",
                            "The Day of at 10:00pm",
                          ].map((opt) => (
                            <button
                              key={opt}
                              className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                                notifyValue === opt
                                  ? "text-[#821A1E]"
                                  : "text-[#838383]"
                              }`}
                              onClick={() => {
                                setNotifyValue(opt);
                                setOpenNotifyMenu(false);
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label="Remove notification"
                      className="text-[#838383] hover:text-[#5a5a5a]"
                      onClick={() => setShowNotifyPanel(false)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div
              className="h-6 w-6 rounded-full flex-shrink-0 mx-12"
              style={{ backgroundColor: tabColors[tab] }}
            />
          </div>
            </div>
         

          {/* Footer */}
          <div className={`flex items-center gap-6 pt-16 ${editMode ? "justify-between" : "justify-end"}`}>
            {editMode && (
              <label className="flex items-center gap-2 text-[16px] text-[#838383] select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 border border-[#838383]  accent-[#838383]"
                  checked={notifyAllChange}
                  onChange={(e) => setNotifyAllChange(e.target.checked)}
                />
                <span>Notify All team members of the change made</span>
              </label>
            )}
            <button
              className="px-10 py-4 rounded-full text-sm bg-[#F43F46] text-white"
              onClick={publish}
            >
              Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
