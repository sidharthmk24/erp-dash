"use client";

import { useState, useEffect } from "react";
import { X, Info, ChevronDown, ChevronUp, ChevronRight } from "lucide-react";
import InfoButton from "./InfoButton";
import EmployeeInfoContent from "./EmployeeInfoContent";
import LeaveTrackerContent from "./LeaveTrackerContent";
import FeedbackFormsLogContent from "./FeedbackFormsLogContent";
import JobRoleContent from "./JobRoleContent";
import ExportDateModal from "./ExportDateModal";
import EmployeeDocumentsModal from "./EmployeeDocumentsModal";
import ExitDetailsModal from "./ExitDetailsModal";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

export default function EmployeeProfileModal({ isOpen, onClose, person, openToShare = false }: any) {
  const [activeTab, setActiveTab] = useState("Employee Info");
  const [expandedLogLeave, setExpandedLogLeave] = useState(false);
  const [isOptionOpen, setIsOptionOpen] = useState(false);
  const [expandedShare, setExpandedShare] = useState(false);
  const [selected, setSelected] = useState("");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [resignation, setResignation] = useState<{ resignDate?: string; lastWorking?: string } | null>(null);
  

  // Options shown in the custom dropdown (title + description)
  const leaveTypes = [
    {
      value: "casual",
      label: "Casual Leaves",
      desc: "Planned time off to run personal errands",
    },
    {
      value: "sick",
      label: "Sick Leave",
      desc: "Time-off when you are ill or need medical attention",
    },
    {
      value: "emergency",
      label: "Emergency Leave",
      desc: "Leave for urgent, unforeseen work or family commitments",
    },
    {
      value: "compOff",
      label: "Compensation Leave",
      desc: "Additional leave approved to compensate for work commitments",
    },
    {
      value: "paternity",
      label: "Paternity / Maternity Leave",
      desc: "Leave for welcoming a newborn and related responsibilities",
    },
    {
      value: "marriage",
      label: "Marriage Leave",
      desc: "Short leave for wedding ceremonies or related commitments",
    },
    {
      value: "bereavement",
      label: "Bereavement Leave",
      desc: "Time to attend funeral rituals and be with close family",
    },
  ];



  // Prevent background scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // On open, navigate directly to Share pane if requested
  useEffect(() => {
    if (isOpen) {
      setExpandedShare(!!openToShare);
      // ensure leave pane is closed when share is open
      if (openToShare) setExpandedLogLeave(false);
    } else {
      // reset when closing
      setExpandedShare(false);
      setExpandedLogLeave(false);
    }
  }, [isOpen, openToShare]);

  if (!isOpen) return null;

  const tabs = ["Employee Info", "Leave Tracker", "Feedback Forms Log", "Job Role"];
  const tabTooltips: Record<string, string> = {
    "Employee Info": "Employee’s core details at a glance",
    "Leave Tracker": "Updated from input & attendance records",
    "Feedback Forms Log": "Previous feedback forms submitted",
    "Job Role": "Roles and responsibilities at a glance",
  };

  const isLeaveActive = activeTab === "Leave Tracker";

  return (
    <div className={`fixed inset-0 z-[60] flex items-start justify-center bg-black/50 overflow-auto ${showExportModal || showDocsModal || showExitModal ? "invisible" : "visible"}`} aria-hidden={showExportModal || showDocsModal || showExitModal}>
      {/* width adapts to content: tighter for expanded log view */}
      <div className={`bg-white rounded-lg w-full ${expandedLogLeave ? "max-h-[78vh]" : "max-h-[90vh]"} mt-10 relative shadow-xl max-w-7xl  overflow-hidden`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:text-black transition z-30"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Modal Title */}
        <div className="px-6 pt-6 pb-2 border-b border-gray-200 flex items-center gap-2 group relative">
          {/* Hover-only header action (only on Leave Tracker) */}
          {isLeaveActive && (
            <button
              onClick={() => setShowExitModal(true)}
              className="absolute right-14 top-4 opacity-0 group-hover:opacity-100 transition px-3 py-2 rounded-full border border-[#E8E8E8] text-[#838383] inline-flex items-center gap-2 pointer-events-none group-hover:pointer-events-auto z-20"
              title="Update Exit Details"
            >
              <img className="h-3.5 w-3.5" src="/svgs/iconXgrey.svg" alt="" />
              <span className="text-xs">Update Exit Details</span>
            </button>
          )}
          {/* Last working date badge (if present) */}
          {resignation?.lastWorking && (
            <div className="absolute right-14 -top-3 md:top-4 md:-translate-y-full md:translate-y-0 px-3 py-2 rounded-sm bg-[#FFE5E5] text-[#F43F46] text-xs inline-flex items-center gap-2 pointer-events-none z-10">
              <img className="h-3.5 w-3.5" src="/svgs/iconX.svg" alt="" />
              <span>Last Working Date: {resignation.lastWorking}</span>
            </div>
          )}
          {!expandedLogLeave && !expandedShare ? (
            <>
              <h2 className="text-[20px] font-semibold text-[#202020]">Employee Profile</h2>
              <Info size={16} className="text-gray-400" />
            </>
          ) : expandedLogLeave ? (
            <h2 className=" font-light text-[#202020] flex">
              <button onClick={() => { setExpandedLogLeave(false); setActiveTab("Leave Tracker"); }} className="text-[24px]">Employee Profile</button>
              <span className="text-[#F43F46]  font-light mt-1.5"> <ChevronRight /> </span>
              <span className="text-[#202020] text-[24px] font-normal">Log A New Leave</span>
            </h2>
          ) : (
            <h2 className="text-[20px] font-light text-gray-500">
              <button onClick={() => { setExpandedShare(false); }} className="hover:underline">Employee Profile</button>
              <span className="text-[#B8B8B8]"> › </span>
              <span className="text-[#202020] font-normal">Share</span>
            </h2>
          )}
        </div>
        {/* Sliding Container: two panes */}
        <div className="relative overflow-hidden">
          <div
            className="flex w-[300%] transition-transform duration-500 ease-in-out"
            style={{ transform: expandedShare ? "translateX(-66.6667%)" : expandedLogLeave ? "translateX(-33.3333%)" : "translateX(0%)" }}
          >
            {/* Pane 1: Profile header + tabs + content */}
            <div className="w-1/3 flex-none px-0">
              {/* Profile Header */}
              <div className="px-12 pt-4 pb-5 border-b border-gray-200 flex items-start gap-8">
                <div className="rounded-lg border-2 border-red-300 shrink-0">
                  <img src={person?.avatar || "/images/profile-Img.png"} alt={person?.name || "Employee Avatar"} className="w-[179px] h-[202px] rounded-md object-cover" />
                </div>
                <div className="flex-1 ms-7">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[28px] font-normal text-gray-500">{person?.name || "Employee Name"}</h3>
                      <p className="text-sm text-red-500 mt-0.5">{person?.role || person?.type || "Employee"}</p>
                    </div>
                    {isLeaveActive ? (
                      <div className="hidden md:flex items-center gap-12 text-[17px] text-[#202020]">
                        <div className="inline-flex items-center gap-2"><img className="w-5 h-5" src="/svgs/mobileIcon.svg" alt="" /><span className="font-medium">{person?.phone}</span></div>
                        <div className="inline-flex items-center gap-2"><img className="w-5 h-5" src="/svgs/mailIcon.svg" alt="" /><span className="font-medium">{person?.email}</span></div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        {resignation ? (
                          <button onClick={() => setResignation(null)} className="px-3 py-2.5 rounded-full border border-gray-300 text-[#838383] hover:bg-gray-50 inline-flex items-center gap-2 transition">
                            <img className="h-3.5 w-3.5" src="/svgs/cancelRegIcon.svg" alt="" />
                            <span className="text-xs">Cancel Resignation</span>
                          </button>
                        ) : (
                          <button onClick={() => setShowExitModal(true)} className="px-3 py-2.5 rounded-full border border-red-300 text-red-600 hover:bg-red-50 inline-flex items-center gap-2 transition">
                            <img className="h-3.5 w-3.5" src="/svgs/iconX.svg" alt="" />
                            <span className="text-xs">Update Exit Details</span>
                          </button>
                        )}
                        <button className="px-3 py-2.5 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] inline-flex items-center gap-2 transition">
                          <img className="h-3.5 w-3.5" src="/svgs/attachment.svg" alt="" />
                          <span className="text-xs">Employee Documents</span>
                        </button>
                      </div>
                    )}
                  </div>
                  {!isLeaveActive && (
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 mt-9 text-sm text-[#7c7c7c]">
                      <div className="inline-flex items-center gap-2"><img className="w-5 h-5" src="/svgs/mobileIcon.svg" alt="" /><span className="text-[#202020] text-[17px]">{person?.phone}</span></div>
                      <div className="inline-flex items-center gap-2 "><img className="w-5 h-5" src="/svgs/mailIcon.svg" alt="" /><span className="text-[#202020] text-[17px]">{person?.email}</span></div>
                    </div>
                  )}
                  <div className="grid grid-cols-4 mt-8 text-[13px] w-full">
                    <div className="flex gap-2"><p className="text-[#202020] font-medium text-[14px]">Date of Joining:</p><p className="text-[#202020] font-bold text-[14px]">{person?.joining}</p></div>
                    <div className="flex gap-2"><p className="text-[#202020] font-medium text-[14px]">Date of Birth:</p><p className="text-[#202020] font-bold text-[14px]">{person?.birthday}</p></div>
                    <div className="flex gap-2"><p className="text-[#202020] font-medium text-[14px]">Blood Group:</p><p className="text-[#202020] font-bold text-[14px]">{person?.blood}</p></div>
                    <div className="flex gap-2"><p className="text-[#202020] font-medium text-[14px]">Work Tenure:</p><p className="text-[#202020] font-bold text-[14px]">{person?.tenure}</p></div>
                  </div>
                </div>
              </div>
              {/* Tabs */}
              <div className="flex border-b border-gray-200">
                {tabs.map((tab) => (
                  <div
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-medium transition relative inline-flex items-center justify-center gap-2 cursor-pointer ${activeTab === tab ? "text-red-600 border-b-2" : "text-[#7c7c7c] hover:text-black"}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActiveTab(tab); }}
                  >
                    <span>{tab}</span>
                    <span className="inline-flex items-center"><InfoButton tooltip={tabTooltips[tab] || `${tab} details`} style1="bottom-full" style2="-bottom-1" /></span>
                    {activeTab === tab && (<span className="absolute bottom-0 left-0 w-full h-[2px] bg-red-500" />)}
                  </div>
                ))}
              </div>
              {/* Pane 1 Content (scrollable) */}
              <div className="px-6 py-5 bg-gray-50 max-h-[60vh] overflow-auto">
                <div className="rounded-lg">
                  {activeTab === "Employee Info" && <EmployeeInfoContent person={person} />}
                  {activeTab === "Leave Tracker" && (
                    <LeaveTrackerContent
                      onExpand={() => setExpandedLogLeave(true)}
                      onOpenDocuments={() => setShowDocsModal(true)}
                    />
                  )}
                  {activeTab === "Feedback Forms Log" && <FeedbackFormsLogContent />}
                  {activeTab === "Job Role" && <JobRoleContent person={person} />}
                </div>
              </div>
            </div>

            {/* Pane 2: Expanded Log A New Leave */}
            <div className="w-1/2 px-0">
              {/* Compact Header */}
              <div className="px-10 pt-6 pb-5 border-b border-gray-200">
                <div className="flex items-start gap-9 ">
                  <img src={person?.avatar || "/images/profile-Img.png"} alt={person?.name || "Employee Avatar"} className="w-[169px] h-[202px] rounded-md object-cover border border-[#F43F46]" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between ">
                      <div className="px-6 py-3 pt-3">
                        <div className="text-[28px] text-[#202020] font-light leading-7  ">{person?.name || "Employee Name"}</div>
                        <div className="text-red-500 text-[14px]  mt-0.5">{person?.role || person?.type || "Employee"}</div>
                      </div>
                      <div className="hidden md:flex items-center gap-12 text-[17px] text-[#202020] mt-1 px-6">
                        <div className="inline-flex items-center gap-2"><img className="w-5 h-5" src="/svgs/mobileIcon.svg" alt="" /><span className="font-medium">{person?.phone}</span></div>
                        <div className="inline-flex items-center gap-2"><img className="w-5 h-5" src="/svgs/mailIcon.svg" alt="" /><span className="font-medium">{person?.email}</span></div>
                      </div>
                    </div>
                    {/* Metrics row 1: 4 items */}
                    <div className="mt-5 text-[16px] text-[#202020] flex flex-wrap gap-x-12 px-6 ">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Leave Balance:</span>
                        <span className="font-semibold text-[#57534E]">{person?.leaveStats?.leaveBalance || "3.5/15"}</span>
                        <span className="inline-flex items-center"><InfoButton tooltip="Updated in real-time based on leave policy" style1="bottom-full" style2="-bottom-1" /></span>
                      </div>
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Casual Leaves Taken:</span>
                        <span className="font-semibold text-[#57534E]">{person?.leaveStats?.casualTaken || "03"}</span>
                      </div>
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Sick Leaves Taken:</span>
                        <span className="font-semibold text-[#57534E]">{person?.leaveStats?.sickTaken || "00"}</span>
                      </div>
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Emergency Leaves Taken:</span>
                        <span className="font-semibold text-[#57534E]">{person?.leaveStats?.emergencyTaken || "00"}</span>
                      </div>
                    </div>
                    {/* Metrics row 2: 2 items (bottom) */}
                    <div className=" text-[16px] text-[#202020] flex flex-wrap gap-x-13 gap-y-4 mt-4 px-6">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Comp Off Balance:</span>
                        <span className="font-semibold text-[#202020]">{person?.leaveStats?.compOffBalance || "00"}</span>
                        <span className="inline-flex items-center"><InfoButton tooltip="Updated in real-time based on Attendance Reports" style1="bottom-full" style2="-bottom-1" /></span>
                      </div>
                      <div className="inline-flex items-center gap-2">
                        <span className="text-[#202020]">Comp Off Taken:</span>
                        <span className="font-semibold text-[#57534E]">{person?.leaveStats?.compOffTaken || "0"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Expanded Pane Content (scrollable content + bottom footer) */}
              <div className="px-10 py-6 bg-white max-h-[60vh] flex flex-col">
                {/* Scrollable content area */}
                <div className="flex-1 overflow-auto">
                  <div className="border-b border-gray-200 pb-7 mb-6 space-y-6">
                    {/* Leave Type Row */}
                    <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
                      <label className="text-[16px] font-medium text-[#7c7c7c] col-span-1">
                        Select leave type
                      </label>
                      <div className="relative col-span-3">
                        {/* Input Box */}
                        <div
                          tabIndex={0}
                          onClick={() => setIsOptionOpen(!isOptionOpen)}
                          onBlur={() => setIsOptionOpen(false)}
                          className="peer w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-[#202020] 
                   focus:outline-none focus:ring-2 focus:ring-red-200 cursor-pointer relative z-[1000]"
                        >
                          {selected ? (
                            <span>{selected}</span>
                          ) : (
                            <span className="text-[#B8B8B8]">Select a leave type to proceed</span>
                          )}

                          {/* Animated chevrons */}
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F43F46] flex items-center justify-center w-5 h-5">
                            <ChevronDown
                              size={18}
                              className={`absolute transition-all duration-500 ease-in-out transform
              ${isOptionOpen ? "opacity-0 rotate-90 scale-90" : "opacity-100 rotate-0 scale-100"}`}
                            />
                            <ChevronUp
                              size={18}
                              className={`absolute transition-all duration-500 ease-in-out transform
              ${isOptionOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-90"}`}
                            />
                          </span>
                        </div>

                        {/* Dropdown Options */}
                        <AnimatePresence>
                          {isOptionOpen && (
                            <motion.ul
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              className="absolute left-0 right-0 mt-2 w-full bg-white rounded-lg border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.12)] z-[2000] max-h-80 overflow-auto divide-y divide-gray-100"
                            >
                              {leaveTypes.map((type, idx) => (
                                <li
                                  key={type.value}
                                  onMouseDown={() => {
                                    setSelected(type.label);
                                    setIsOptionOpen(false);
                                  }}
                                  onMouseEnter={() => setHoveredIdx(idx)}
                                  onMouseLeave={() => setHoveredIdx(null)}
                                  className={`px-4 py-3 cursor-pointer transition-colors duration-150 ${
                                    hoveredIdx === idx ? "bg-gray-100" : "bg-white"
                                  }`}
                                >
                                  <div className="text-[14px] text-[#202020] font-medium leading-5">{type.label}</div>
                                  {type.desc && (
                                    <div className="text-[12px] text-[#7c7c7c] mt-0.5 leading-4">{type.desc}</div>
                                  )}
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Reporting Manager Row */}
                    <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
                      <label className="text-[16px] font-medium text-[#7c7c7c] col-span-1">
                        Reporting Manager
                      </label>
                      <div className="text-[#57534E] text-[16px] font-semibold  col-span-3">
                        {person?.moreDetails?.manager || "-"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer anchored at bottom of this section */}
                <div className="pt-3 pb-2 bg-white z-0">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    {/* Checkbox */}
                    <label className="inline-flex items-center gap-3 text-[#202020]">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 accent-red-500"
                      />
                      <span className="text-sm leading-tight">
                        Notify Reporting Manager (Have it appear on their Calendar)
                      </span>
                    </label>

                    {/* Button */}
                    <button onClick={() => setShowExportModal(true)} className="px-8 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-sm font-medium shadow-sm transition">
                      Record Leave
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Pane 3: Share */}
            <div className="w-1/3 flex-none px-0">
              {/* Header */}
              <div className="px-10 pt-6 pb-5 border-b border-gray-200">
                <div className="flex items-start gap-6">
                  <img src={person?.avatar || "/images/profile-Img.png"} alt={person?.name || "Employee Avatar"} className="w-[72px] h-[72px] rounded-md object-cover border-[3px] border-red-300" />
                  <div className="flex-1">
                    <div className="text-[20px] text-[#202020] font-semibold leading-6">{person?.name || "Employee Name"}</div>
                    <div className="text-red-500 text-[12px] mt-0.5">{person?.role || person?.type || "Employee"}</div>
                  </div>
                </div>
              </div>
              {/* Share Content (scrollable) */}
              <div className="px-10 py-6 bg-white max-h-[60vh] overflow-auto">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-[#7c7c7c] mb-2">Share with</label>
                    <input type="email" placeholder="Enter email address" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-200" />
                  </div>
                  <div>
                    <label className="block text-sm text-[#7c7c7c] mb-2">Message</label>
                    <textarea className="w-full border rounded-md px-3 py-2 text-sm min-h-[96px] focus:outline-none focus:ring-2 focus:ring-red-200" placeholder="Add a note (optional)" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-sm text-[#202020]"><input type="checkbox" className="h-4 w-4 accent-red-500" /> Include attachments</label>
                    <button className="px-6 py-2.5 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-sm">Share Profile</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ExportDateModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        name={person?.name || "Employee Name"}
        subtitle={person?.role || person?.type || "Employee"}
        onEmployeeProfile={() => {
          setShowExportModal(false);
          setExpandedLogLeave(false);
          setExpandedShare(false);
          setActiveTab("Employee Info");
        }}
      />

      <EmployeeDocumentsModal
        isOpen={showDocsModal}
        onClose={() => setShowDocsModal(false)}
        name={person?.name || "Employee Name"}
        subtitle={person?.role || person?.type || "Employee"}
      />

      <ExitDetailsModal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        onUpdate={(resignationDate, lastWorkingDate) => {
          setResignation({ resignDate: resignationDate, lastWorking: lastWorkingDate });
          setShowExitModal(false);
        }}
        name={person?.name || "Employee Name"}
        subtitle={person?.role || person?.type || "Employee"}
      />
    </div>
  );
}
