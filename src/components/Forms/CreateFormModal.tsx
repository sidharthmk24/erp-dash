"use client";
import React from "react";
import { ChevronDownIcon, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import InfoButton from "../OverviewComponent/InfoButton";
import { img } from "framer-motion/client";
import { employeesById } from "../../utils/employe";
import DownloadIcon from "../Icons/DownloadIcon";

export type QuestionType =
  | "Text Area (Multi-line)"
  | "Text (Single line)"
  | "Multiple Choice (Single Answer)"
  | "Checkboxes (Multiple Answers)"
  | "File Upload"
  | "Date"
  | "Dropdown"
  | "Email"
  | "Number"
  | "Phone Number"
  | "URL";

export type Question = {
  id: string;
  text: string;
  type: QuestionType;
  description?: string;
  required: boolean;
  options?: string[];
};

const QUESTION_TYPES: QuestionType[] = [
  "Text Area (Multi-line)",
  "Text (Single line)",
  "Multiple Choice (Single Answer)",
  "Checkboxes (Multiple Answers)",
  "File Upload",
  "Date",
  "Dropdown",
  "Email",
  "Number",
  "Phone Number",
  "URL",
];

export default function CreateFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = React.useState<"questions" | "responses">("questions");
  const [formTitleInput, setFormTitleInput] = React.useState("");
  const [formTitle, setFormTitle] = React.useState<string | null>(null);
  const [createdAt, setCreatedAt] = React.useState<Date | null>(null);
  const [formDesc, setFormDesc] = React.useState("");
  const [questions, setQuestions] = React.useState<Question[]>([
    {
      id: crypto.randomUUID(),
      text: "",
      type: "Multiple Choice (Single Answer)",
      description: "",
      required: false,
      options: [""],
    },
  ]);
  const [typeOpenIdx, setTypeOpenIdx] = React.useState<string | null>(null);
  const [activeResponseTab, setActiveResponseTab] = React.useState<"summary" | "individual">("summary");
  // Centralized employees source
  const responses = employeesById;
  const totalResponses = responses.length;
  const [currentRespIdx, setCurrentRespIdx] = React.useState(0);
  const currentResp = responses[currentRespIdx] || null;
  const goPrev = () => setCurrentRespIdx((i) => (totalResponses ? (i - 1 + totalResponses) % totalResponses : 0));
  const goNext = () => setCurrentRespIdx((i) => (totalResponses ? (i + 1) % totalResponses : 0));

  const downloadAsExcel = () => {
    // Generate CSV that opens in Excel
    const headers = ["Name", "Employee ID"];
    const rows = responses.map((r) => [r.name, r.employeeId]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formTitle || "form"}-responses.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sendReminder = () => {
    // Hook up to your notification system
    alert("Reminder sent to non-respondents (demo)");
  };

  if (!open) return null;

  // Small inline icons per question type
  const TypeIcon = ({ type, className = "w-4 h-4" }: { type: QuestionType; className?: string }) => {
    switch (type) {
      case "Text Area (Multi-line)":
        return (
        <img className="w-4 h-4" src="/svgs/questions/paragraph.svg"/>
        );
      case "Text (Single line)":
        return (
         <img className="w-4 h-4" src="/svgs/questions/linearScale.svg"/>
        );
      case "Multiple Choice (Single Answer)":
        return (
       <img className="w-4 h-4" src='/svgs/questions/multipleChoice.svg' />
          
        );
      case "Checkboxes (Multiple Answers)":
        return (
       <img className="w-4 h-4" src='/svgs/questions/checkbox.svg' />
        );
      case "File Upload":
        return (
       <img className="w-4 h-4" src='/svgs/questions/fileUpload.svg' />
        );
      case "Date":
        return (
  //add an svg related to date not image i need it as svg path
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.6">
    <rect x="3" y="5" width="18" height="16" rx="2"/>
    <path d="M8 3v4M16 3v4M3 10h18"/>
  </svg>
   
  
        );
      case "Email":
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.6">
            <rect x="3" y="6" width="18" height="12" rx="2"/>
            <path d="M4 7l8 6 8-6"/>
          </svg>
        );
        case "Dropdown":
          return (
         <img className="w-4 h-4" src='/svgs/questions/dropDown.svg' />
            
          );
      case "Number":
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.6">
            <path d="M8 4l-2 16M18 4l-2 16M4 10h16M3 14h16" strokeLinecap="round"/>
          </svg>
        );
      case "Phone Number":
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.6">
            <path d="M6 3h4l1 4-2 1a11 11 0 005 5l1-2 4 1v4a2 2 0 01-2 2 15 15 0 01-13-13 2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "URL":
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.6">
            <path d="M10 7l-4 4a3 3 0 004 4l4-4M14 17l4-4a3 3 0 00-4-4l-1 1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const saveTitle = () => {
    if (!formTitleInput.trim()) return;
    setFormTitle(formTitleInput.trim());
    setCreatedAt(new Date());
  };

  const addQuestion = () => {
    setQuestions((q) => [
      ...q,
      {
        id: crypto.randomUUID(),
        text: "",
        type: "Multiple Choice (Single Answer)",
        description: "",
        required: false,
        options: [""],
      },
    ]);
  };

  const updateQuestion = (id: string, patch: Partial<Question>) => {
    setQuestions((q) => q.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const duplicateQuestion = (id: string) => {
    setQuestions((q) => {
      const idx = q.findIndex((x) => x.id === id);
      if (idx === -1) return q;
      const copy = { ...q[idx], id: crypto.randomUUID() };
      const next = [...q];
      next.splice(idx + 1, 0, copy);
      return next;
    });
  };

  const deleteQuestion = (id: string) => {
    setQuestions((q) => q.filter((x) => x.id !== id));
  };

  const addOption = (id: string) => {
    setQuestions((q) =>
      q.map((it) => (it.id === id ? { ...it, options: [...(it.options || []), ""] } : it))
    );
  };

  const formatDate = (d?: Date | null) =>
    d
      ? d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
      " " +
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-6 overflow-auto">
      <div className="bg-white w-full max-w-5xl min-h-[90vh] rounded-xl border shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
          <div className="text-[24px] font-medium text-[#202020]">{formTitle || "New Team Form"}</div>
          <div className="flex items-center gap-3">
          <button className="px-1.5 py-1 rounded-full border-2 border-[#DDDDDD]  text-[12px] text-[#727272] hover:bg-gray-50 flex justify-between gap-2 items-center"><Eye className="w-4 h-4 text-[#727272]" />  <span>Preview</span></button>
            <button onClick={onClose} className="text-xl text-gray-500 hover:text-black">&times;</button>
          </div>
        </div>

        {/* Tabs */}
        <div className=" pt-3 bg-[#FAFAFA] border-b">
          <div className="flex w-full">
            <button
              className={`relative w-1/2 py-3  text-[13px] text-center ${activeTab === "questions" ? "text-[#202020]" : "text-[#7A7A7A]"}`}
              onClick={() => setActiveTab("questions")}
            >
              <span className="inline-flex items-center justify-center gap-2 w-full">
                <img src="/svgs/file.svg" className="w-3.5 h-3.5" alt="" />
                Questions
              </span>
              {activeTab === "questions" && <span className="absolute left-0 bottom-0 h-[4px] w-full bg-[#F43F46] rounded-full" />}
            </button>
            <button
              className={`relative w-1/2 py-3 text-[13px] text-center ${activeTab === "responses" ? "text-[#202020]" : "text-[#7A7A7A]"}`}
              onClick={() => setActiveTab("responses")}
            >
              <span className="inline-flex items-center justify-center gap-2 w-full">
                <img src="/svgs/file.svg" className="w-3.5 h-3.5" alt="" />
                Responses
              </span>
              {activeTab === "responses" && <span className="absolute left-0 bottom-0 h-[4px] w-full bg-[#F43F46] " />}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="py-6 px-[8rem] bg-[#FAFAFA]">
          {activeTab === "questions" ? (
            <div className="space-y-4">
              {/* Title card */}
              <div className="bg-white rounded-lg border shadow-sm p-4">
                {!formTitle ? (
                  <div className="space-y-3">
                    <input
                      value={formTitleInput}
                      onChange={(e) => setFormTitleInput(e.target.value)}
                      placeholder="Form Title"
                      className="w-full placeholder:text-[#202020] border-b border-[#202020] outline-none text-[32px] text-[#202020] pb-2"
                    />

                    {/* MODIFIED CONTAINER: Added relative positioning */}
                    <div className="flex items-center gap-2 text-[12px] text-[#7A7A7A]  relative">
                      {/* INPUT FIELD */}
                      <input
                        value={formDesc}
                        onChange={(e) => setFormDesc(e.target.value)}
                        placeholder=""
                        className="w-full   border-b-2 border-[#202020]/20 px-1 py-2 text-sm outline-none focus:border-[#F43F46] focus:ring-[#F43F46]"
                      />
                      {/* CONDITIONAL TOOLTIP AS PLACEHOLDER */}
                      {/* Check if formDesc is empty and position the InfoButton absolutely */}
                      {!formDesc && (
                        <div className="absolute left-1 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
                          <span className="text-[16px] text-[#7A7A7A]/60 pointer-events-none">Form Description</span>
                          <div className="pointer-events-auto">
                            <InfoButton tooltip="Internal Note i.e. Hidden from Filler" style1="top-full" style2="-top-1" />
                          </div>
                        </div>
                      )}
                    </div>
                    {/* <div className="flex justify-end">
                      <button onClick={saveTitle} className="px-4 py-1.5 rounded-full bg-[#F43F46] text-white text-[12px] hover:bg-[#d9363d]">Save Title</button>
                    </div> */}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-[18px] text-[#202020] border-b pb-2">{formTitle}</div>
                    <div className="text-[12px] text-[#7A7A7A]">Created on {formatDate(createdAt)}</div>
                    {formDesc && (
                      <div className="flex items-center gap-2 text-[12px] text-[#7A7A7A]">
                        <span>{formDesc}</span>
                        <InfoButton tooltip="Form description" style1="top-full" style2="-top-1" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Questions list */}
              {questions.map((q) => {
                const isMC = q.type === "Multiple Choice (Single Answer)";
                const isCB = q.type === "Checkboxes (Multiple Answers)";
                return (
                  <div key={q.id} className="bg-white rounded-lg border shadow-sm p-0">
                    <div className="flex">
                      <div className="w-2 bg-[#F43F46] rounded-l-lg" />
                      <div className="flex-1 p-4">
                        {/* Question row */}
                        <div className="flex items-center gap-3">
                          <input
                            value={q.text}
                            onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                            placeholder="Enter question here.."
                            className="flex-1 bg-[#efefef] placeholder:text-[#202020] text-[#202020] rounded-md px-3 py-2 text-sm outline-none "
                          />
                          {/* Middle action button */}
                          <button
                            type="button"
                            className="h-9 w-9 inline-flex items-center justify-center rounded-md  bg-white hover:bg-gray-50"
                            title="Add media"
                          >
                            <img src="/svgs/modalButtonIcon.svg" alt="add" className="h-5 w-5" />
                          </button>
                          {/* Type selector */}
                          <div className="relative">
                            {/** compute open state for this question's type selector */}
                            {(() => {
                              const isTypeOpen = typeOpenIdx === q.id;
                              return (
                                <button
                                  type="button"
                                  className="min-w-[230px] inline-flex items-center justify-between  border-2 border-[#acacac]/30 rounded-md px-3 py-2 text-sm text-[#202020]/60 bg-white"
                                  onClick={() => setTypeOpenIdx((v) => (v === q.id ? null : q.id))}
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <TypeIcon type={q.type} />
                                    {q.type}
                                  </span>
                                  <ChevronDownIcon className={`h-4 w-4 ml-3 transform transition-transform duration-200 ${isTypeOpen ? "rotate-180" : ""}`} />
                                </button>
                              );
                            })()}
                            {typeOpenIdx === q.id && (
                              <div className="absolute text-[#202020]  right-0 mt-1 w-[280px] bg-white rounded-md  shadow z-50 max-h-64 overflow-auto no-scrollbar">
                                {QUESTION_TYPES.map((t) => (
                                  <button
                                    key={t}
                                    className="w-full text-left px-3 py-2 text-sm text-[#202020] hover:bg-gray-50 flex items-center gap-2"
                                    onClick={() => {
                                      setTypeOpenIdx(null);
                                      if (t.includes("Multiple") || t.includes("Checkboxes")) {
                                        updateQuestion(q.id, { type: t, options: q.options?.length ? q.options : [""] });
                                      } else {
                                        updateQuestion(q.id, { type: t, options: [] });
                                      }
                                    }}
                                  >
                                    <TypeIcon type={t} />
                                    <span>{t}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <div className="mt-3 ">
                          {/* <label className="block text-xs text-[#7A7A7A] mb-1">Description</label> */}
                          <input
                            value={q.description || ""}
                            onChange={(e) => updateQuestion(q.id, { description: e.target.value })}
                            placeholder="Description"
                            className="w-full border-dashed border-b border-[#202020]/30    placeholder:text-[#202020]/60 text-[#727272]  px-1 py-2 text-sm outline-none "
                          />
                        </div>

                        {/* Dynamic area */}
                        {(isMC || isCB) && (
                          <div className="mt-3 space-y-2 border-b-2  py-4">
                            {(q.options || []).map((opt, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <input type={isMC ? "radio" : "checkbox"} disabled className="accent-red-500" />
                                <input
                                  value={opt}
                                  onChange={(e) => {
                                    const next = [...(q.options || [])];
                                    next[idx] = e.target.value;
                                    updateQuestion(q.id, { options: next });
                                  }}
                                  placeholder={`Option ${idx + 1}`}
                                  className="flex-1  outline-none text-sm px-1 py-1 text-[#202020] placeholder:text-[#202020]"
                                />
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addOption(q.id)}
                              className="text-[12px] text-[#7A7A7A] hover:text-[#202020]"
                            >
                              + Add Another Option
                            </button>
                          </div>
                        )}

                        {/* Footer actions */}
                        <div className="mt-4 flex items-center justify-end  pt-3">
                          <div className="flex items-center gap-3 text-[#7A7A7A]">
                            <button
                              type="button"
                              onClick={() => duplicateQuestion(q.id)}
                              className="p-1 hover:text-[#202020]"
                              title="Copy"
                            >
                              <img src="/svgs/copyIcon.svg" alt="copy" className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteQuestion(q.id)}
                              className="p-1 hover:text-[#202020] text-red-600"
                              title="Delete"
                            >
                              <img src="/svgs/deleteGreyIcon.svg" alt="delete" className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="text-[#7A7A7A]/50 mx-3">|</span>
                          <label className="inline-flex items-center gap-2 text-sm text-[#7A7A7A]">
                            Required
                            <span
                              className={`relative inline-flex h-4 w-9 items-center rounded-full px-[2px] transition-colors duration-200 cursor-pointer ${
                                q.required ? "bg-[#F43F46]/20 justify-end" : "bg-gray-200 justify-start"
                              }`}
                              onClick={() => updateQuestion(q.id, { required: !q.required })}
                              role="switch"
                              aria-checked={q.required}
                            >
                              <span
                                className={`h-3.5 w-3.5 rounded-full shadow transition-colors duration-200 ${
                                  q.required ? "bg-[#F43F46]" : "bg-white"
                                }`}
                              />
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Add a Question */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={addQuestion}
                  className="w-full border rounded-lg py-2 text-sm text-[#7A7A7A] hover:bg-gray-50"
                >
                  + Add a Question
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 rounded-lg">
              {/* Top header: count + actions */}
              <div className="bg-white rounded-lg border shadow-sm ">
                <div className="flex items-center justify-between p-4">
                  <div className="text-[22px] text-[#202020]">{totalResponses} Responses</div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={downloadAsExcel}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-[#F43F46]/20 text-[12px] text-[#F43F46] hover:bg-[#FFF7F8]"
                    >
                      <DownloadIcon color="#F43F46" width={16} height={16} />
                      Download as an Excel
                    </button>
                    <button
                      onClick={sendReminder}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F43F46] text-white text-[12px] hover:bg-[#d9363d]"
                    >
                      <img src="/svgs/reminderNotificationIcon.svg" className="w-4 h-4" alt="" />
                      Send Reminder Notification
                    </button>
                  </div>
                </div>
                {/* Sub-tabs (match main tabs: two halves + full underline) */}
                <div className="mt-4 bg-white rounded-lg">
                  <div className="flex w-full">
                    <button
                      className={`relative w-1/2 py-3 text-[13px] text-center  ${activeResponseTab === "summary" ? "text-[#202020]" : "text-[#7A7A7A]"}`}
                      onClick={() => setActiveResponseTab("summary")}
                    >
                      <span className="inline-flex items-center justify-center gap-2 w-full">Summary</span>
                      {activeResponseTab === "summary" && (
                        <span className="absolute left-0 bottom-0 h-[3px] w-full bg-[#F43F46] " />
                      )}
                    </button>
                    <button
                      className={`relative w-1/2 py-3 text-[13px] text-center ${activeResponseTab === "individual" ? "text-[#202020]" : "text-[#7A7A7A]"}`}
                      onClick={() => setActiveResponseTab("individual")}
                    >
                      <span className="inline-flex items-center justify-center gap-2 w-full">Individual</span>
                      {activeResponseTab === "individual" && (
                        <span className="absolute left-0 bottom-0 h-[3px] w-full bg-[#F43F46] rounded-full" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {activeResponseTab === "summary" ? (
                <div className="space-y-4">
                  {/* Name section */}
                  <div className="bg-white rounded-lg border shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3 border-b">
                      <div className="text-[16px] text-[#202020]">Name</div>
                      <div className="text-[12px] text-[#7A7A7A]">{totalResponses.toString().padStart(2, "0")} Responses</div>
                    </div>
                    <div className="max-h-64 overflow-auto no-scrollbar p-2">
                      {responses.map((r, idx) => (
                        <div key={idx} className="px-3 py-2 text-[14px] text-[#202020] bg-[#F5F5F5] rounded-md mb-2">
                          {r.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Employee ID section */}
                  <div className="bg-white rounded-lg border shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3 border-b">
                      <div className="text-[16px] text-[#202020]">Employee ID</div>
                      <div className="text-[12px] text-[#7A7A7A]">{totalResponses.toString().padStart(2, "0")} Responses</div>
                    </div>
                    <div className="max-h-64 overflow-auto no-scrollbar p-2">
                      {responses.map((r, idx) => (
                        <div key={idx} className="px-3 py-2 text-[14px] text-[#202020] bg-[#F5F5F5] rounded-md mb-2">
                          {r.employeeId}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 ">
                  {/* Section 1: Name with left/right chevrons */}
                  <div className="bg-white flex justify-between items-center rounded-lg border shadow-sm px-6 py-3" >
                     <div className="text-[24px] text-[#202020]">
                        {currentResp ? currentResp.name : "-"}
                      </div>
                    <div className="relative px-4 py-3 flex items-center justify-between">
                      <button
                        type="button"
                        aria-label="Previous respondent"
                        className=" p-1 rounded "
                        onClick={goPrev}
                        disabled={!totalResponses}
                      >
                        <ChevronLeft className="w-5 h-5 text-[#7A7A7A]" />
                      </button>
                     
                      <button
                        type="button"
                        aria-label="Next respondent"
                        className=" p-1 rounded "
                        onClick={goNext}
                        disabled={!totalResponses}
                      >
                        <ChevronRight className="w-5 h-5 text-[#7A7A7A]" />
                      </button>
                    </div>
                  </div>

                  {/* Section 2: Employee ID (syncs with name) */}
                  <div className="bg-white rounded-lg border shadow-sm p-3">
                    <div className="px-4 py-3 text-[24px] text-[#202020]">
                      {currentResp ? currentResp.employeeId : "-"}
                    </div>
                  </div>

                  {/* Section 3: Questions preview */}
                  <div className="bg-white rounded-lg border shadow-sm p-4">
                    {questions.length === 0 ? (
                      <div className="text-[13px] text-[#7A7A7A]">No questions configured.</div>
                    ) : (
                      <div className="space-y-4">
                        {questions.map((q) => {
                          const isMC = q.type === "Multiple Choice (Single Answer)";
                          const showScale = isMC && (!q.options || q.options.length === 0);
                          const opts = showScale ? ["1", "2", "3", "4", "5"] : (q.options || []);
                          const selectedIdx = showScale ? 3 : -1; // preview selects 4 when using scale
                          return (
                            <div key={q.id} className="rounded-md  bg-white">
                              <div className="flex items-start justify-between px-4 py-3 border-b">
                                <div className="text-[16px] text-[#202020]">
                                  {q.text || "Question"}
                                  {q.required && <span className="text-[#F43F46]"> *</span>}
                                </div>
                                {isMC && (
                                  <button className="text-[12px] text-[#7A7A7A] hover:text-[#202020]">Clear Selection</button>
                                )}
                              </div>
                              {isMC ? (
                                <div className="px-4 py-3 flex items-center justify-between max-w-md">
                                  {opts.map((o, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1 text-[12px] text-[#202020]">
                                      <span>{o}</span>
                                      <span
                                        className={`inline-block w-3.5 h-3.5 rounded-full border ${i === selectedIdx ? "bg-[#F43F46] border-[#F43F46]" : "border-[#BDBDBD]"}`}
                                      />
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="px-4 py-3 text-[13px] text-[#7A7A7A]">
                                  Preview not available for this question type.
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
