"use client";
import React from "react";
import InfoButton from "../OverviewComponent/InfoButton";
import UploadIcon from "../Icons/UploadIcon";
import UpdateCollabStatsModal from "./UpdateCollabStatsModal";
import type { Collaboration, CollaborationLog } from "@/utils/collaborations";

export default function CollabModal({
  open,
  onClose,
  data,
  onAddLog,
  onUpdateStats,
}: {
  open: boolean;
  onClose: () => void;
  data: Collaboration | null;
  onAddLog?: (log: CollaborationLog) => void;
  onUpdateStats?: (s: { hired: number; shortlisted: number; applications: number }) => void;
}) {
  const [logText, setLogText] = React.useState("");
  const [showUpdate, setShowUpdate] = React.useState(false);

  React.useEffect(() => {
    if (!open) setLogText("");
  }, [open]);

  if (!open || !data) return null;

  const addLog = () => {
    const note = logText.trim();
    if (!note) return;
    const log: CollaborationLog = {
      note,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    onAddLog?.(log);
    setLogText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center ">
      <div className="absolute inset-0  bg-black/40" onClick={onClose} />
      <div className="relative mt-12 w-[80vw] h-[80vh] max-w-[95vw] bg-white rounded-xl shadow-xl border flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b-2 border-[#989898]/20">
          <div className="flex items-center gap-2">
            <span className="text-[24px] text-[#202020]">
              Collaborator Profile
            </span>
            <InfoButton
              tooltip="Collaboration Snapshot"
              style1="top-full"
              style2="-top-1"
            />
          </div>
          <button
            type="button"
            className="p-1.5 rounded hover:bg-gray-100"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="#777"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {/* Middle content (scrollable area) */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-12 pl-5 py-4 h-full items-stretch">
            {/* Left sidebar */}
            <aside className="col-span-3 border-r pr-4 bg-white h-full flex flex-col justify-start">
              <div className="text-[22px] font-medium text-[#202020] mt-4 mb-2 leading-7 tracking-tight">
                St. Aloysius College
              </div>
              <div className="mt-6 space-y-12 text-[16px] text-[#7A7A7A] font-normal">
                <div className=" px-2 space-y-3 mt-6">
                  <div className="flex items-center  justify-start gap-3">
                    <span className="text-[#202020] ">Start Date:</span>
                    <span className="text-[#202020] font-semibold">
                      07 Nov 2022
                    </span>
                  </div>
                  <div className="flex items-center justify-start gap-3">
                    <span className="text-[#202020]">End Date:</span>
                    <span className="text-[#202020] font-semibold">
                      07 Nov 2026
                    </span>
                  </div>
                </div>
                <div className="px-2 space-y-8">
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-[16px]">Hired</span>
                    <span className="text-[#202020] text-[24px] font-semibold tracking-wide">
                      50
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[16px]"> Shortlisted</span>
                    <span className="text-[#202020] text-[24px] font-semibold tracking-wide">
                      10
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[16px]">Applications</span>
                    <span className="text-[#202020] text-[24px] font-semibold tracking-wide">
                      05
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right content */}
            <section className="col-span-9 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2 px-6">
                <div className="flex items-center gap-2">
                  <span className="text-[24px] text-[#202020]">
                    Collaboration Summary
                  </span>
                  <InfoButton
                    tooltip="Auto-generated Summary of Previous Logs"
                    style2="-bottom-1"
                  />
                </div>
                <button
                  type="button"
                  className="text-[12px] px-3 py-1.5 rounded-full bg-[#F43F46] text-white hover:bg-[#b9252a] inline-flex items-center gap-2"
                  onClick={() => setShowUpdate(true)}
                >
                  <UploadIcon color="#FFFFFF" />
                  Update
                </button>
              </div>

              {/* Summary + Logs (scrollable content area) */}
              <div className="space-y-3 pr-1 flex-1 overflow-y-auto ">
                <div className="bg-white p-5">
                  <div className="bg-white border-2 border-[#E8E8E8]/80 rounded-lg p-3  text-[16px] text-[#656565] leading-relaxed h-[140px] overflow-y-auto mx-1">
                    {data.summary}
                  </div>
                </div>
                {data.logs?.map((l, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between  border-b-2  px-9 py-2 text-[16px]"
                  >
                    <div className="text-[#989898]">{l.note}</div>
                    <div className="text-[#7A7A7A]">{l.date}</div>
                  </div>
                ))}
              </div>

              {/* Right panel footer: Add log */}
              <div className="mt-3 flex items-center gap-5 px-7">
                <input
                  value={logText}
                  onChange={(e) => setLogText(e.target.value)}
                  type="text"
                  placeholder="Add latest happenings.."
                  className="flex-1 rounded-lg border-2 border-[#7A7A7A]/10 px-4 py-4 text-[12px] placeholder:text-[#7A7A7A] text-[#7A7A7A]"
                />
                <button
                  type="button"
                  className="text-[12px] px-4 py-2 rounded-full border border-[#F43F46] text-[#F43F46] hover:bg-[#FFE1E2] hover:text-[#821A1E] inline-flex items-center gap-2"
                  onClick={addLog}
                >
                  <UploadIcon color="#F43F46" />
                  Upload Log
                </button>
              </div>
            </section>
          </div>
        </div>
        {/* Child modal for updating stats */}
        <UpdateCollabStatsModal
          open={showUpdate}
          onClose={() => setShowUpdate(false)}
          data={data ? { hired: data.hired, shortlisted: data.shortlisted, applications: data.applications } : null}
          onSave={(vals) => {
            onUpdateStats?.(vals);
            setShowUpdate(false);
          }}
        />
      </div>
    </div>
  );
}
