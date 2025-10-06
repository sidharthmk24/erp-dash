"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useMemo, useState } from "react";

type Props = {
  onExpand?: () => void; // trigger to switch modal design/content
  onOpenDocuments?: () => void; // open EmployeeDocumentsModal
};

export default function LeaveTrackerContent({ onExpand, onOpenDocuments }: Props) {
  // Header weekdays (Mon-first like screenshot)
  const days = useMemo(() => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], []);

  // Calendar view state
  const [viewYear, setViewYear] = useState<number>(2025);
  const [viewMonth, setViewMonth] = useState<number>(8); // 0-indexed: 8 => September
  const [selectedDay] = useState<number>(12); // keep 12 like the screenshot label

  const monthName = useMemo(() =>
    new Date(viewYear, viewMonth, 1).toLocaleString(undefined, { month: "long" }),
  [viewYear, viewMonth]);

  // Build a 6x7 calendar grid starting on Monday
  const calendarDates = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const lastOfMonth = new Date(viewYear, viewMonth + 1, 0);
    // JS getDay: 0=Sun ... 6=Sat; we need Monday=0
    const jsDow = firstOfMonth.getDay();
    const mondayIndex = (jsDow + 6) % 7; // 0..6 where 0 is Monday
    const gridStart = new Date(firstOfMonth);
    gridStart.setDate(firstOfMonth.getDate() - mondayIndex);

    const cells: { date: Date; inMonth: boolean }[] = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart);
      d.setDate(gridStart.getDate() + i);
      const inMonth = d >= firstOfMonth && d <= lastOfMonth;
      cells.push({ date: d, inMonth });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const gotoPrevMonth = () => {
    const m = viewMonth - 1;
    if (m < 0) {
      setViewMonth(11); setViewYear(viewYear - 1);
    } else {
      setViewMonth(m);
    }
  };
  const gotoNextMonth = () => {
    const m = viewMonth + 1;
    if (m > 11) {
      setViewMonth(0); setViewYear(viewYear + 1);
    } else {
      setViewMonth(m);
    }
  };

  return (
    <div className="rounded-lg">
      {/* Header Row: Title + Controls (left-aligned date section) */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-5">
          <h3 className="text-[28px] font-thin text-gray-500">Employee Leave Log</h3>
          <div className="flex items-center gap-1 bg-none  px-3 py-1.5">
            <button className="text-xs border border-[#E8E8E8] rounded-sm px-2 py-1 text-[#7c7c7c] hover:bg-gray-50" onClick={() => { const now = new Date(); setViewYear(now.getFullYear()); setViewMonth(now.getMonth()); }}>Today</button>
            <div className="group relative inline-flex items-center text-[#202020] text-sm">
              {/* left */}
              <button
                onClick={gotoPrevMonth}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-[#838383] hover:text-black px-1"
                aria-label="Previous"
              >
                <ChevronLeft/>
              </button>
              <button
                onClick={gotoNextMonth}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-[#838383] hover:text-black px-1"
                aria-label="Next"
              >
                <ChevronRight/>
              </button>
              <span className="px-2 select-none text-[14px] text-[#838383]">{`${selectedDay} ${monthName} ${viewYear}`}</span>
              {/* right */}
          
      
            </div>
          </div>
        </div>

        {/* Actions right aligned */}
        <div className="flex items-center gap-3">
          <button onClick={onExpand} className="px-3 py-2 rounded-full border border-black text-black bg-white hover:bg-gray-50 inline-flex items-center gap-2">
            <img src="/svgs/plusCircleIcon.svg" alt="" />
            <span className="text-xs">Log New Leave</span>
          </button>
          <button onClick={onOpenDocuments} className="px-3 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] inline-flex items-center gap-2">
            <img src="/svgs/downloadIcon.svg" alt="" />
            <span className="text-xs">Download Attendance Report</span>
          </button>
        </div>
      </div>

      {/* Calendar area */}
      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
        {/* Week header */}
        <div className="grid grid-cols-7 text-xs text-[#7c7c7c] px-4 py-3">
          {days.map((d) => (
            <div key={d} className="capitalize">{d}</div>
          ))}
        </div>
        {/* Grid */}
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {calendarDates.map(({ date, inMonth }, i) => (
            <div key={`${date.toISOString()}-${i}`} className={`min-h-[96px] bg-white p-2 ${inMonth ? "" : "opacity-40"}`}>
              <div className="text-[11px] text-[#9b9b9b]">{date.getDate()}</div>
              {/* sample leave chips to resemble screenshot */}
              {i === 9 && (
                <div className="mt-2 text-[11px] inline-block bg-[#D5F8EF] text-[#1B7F5A] px-2 py-1 rounded-md">
                  Sick Leave
                  <div className="text-[10px] opacity-70">Approved</div>
                </div>
              )}
              {i === 10 && (
                <div className="mt-2 text-[11px] inline-block bg-[#FFE5E5] text-[#B94B4B] px-2 py-1 rounded-md">
                  Sick Leave
                  <div className="text-[10px] opacity-70">Not Approved</div>
                </div>
              )}
              {i === 15 && (
                <div className="mt-2 text-[11px] inline-block bg-[#FFF6C8] text-[#8A6D1D] px-2 py-1 rounded-md">
                  Casual Leave
                  <div className="text-[10px] opacity-70">Applied But Not Approved</div>
                </div>
              )}
              {i === 19 && (
                <div className="mt-2 text-[11px] inline-block bg-[#E8E8E8] text-[#5A5A5A] px-2 py-1 rounded-md">
                  Casual Leave
                  <div className="text-[10px] opacity-70">Rejected</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
