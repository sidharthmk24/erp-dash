"use client";

import { createPortal } from "react-dom";
import { useEffect, useState, useRef } from "react";
import { ChevronRight, Search, X } from "lucide-react";
import UploadDocumentModal from "./UploadDocumentModal";

interface EmployeeDocumentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  name?: string;
  subtitle?: string;
  onEmployeeProfile?: () => void; // navigate back to employee profile (parent modal/tab)
}

export default function EmployeeDocumentsModal({ isOpen, onClose, name = "Employee Name", subtitle = "Employee", onEmployeeProfile }: EmployeeDocumentsModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"personal" | "employment">("personal");
  const [query, setQuery] = useState("");
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isOpen) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  }, [isOpen]);

  useEffect(() => {
    const activeTabIndex = activeTab === "personal" ? 0 : 1;
    const activeTabElement = tabsRef.current[activeTabIndex];
    if (activeTabElement) {
      setUnderlineStyle({
        width: activeTabElement.offsetWidth,
        left: activeTabElement.offsetLeft,
      });
    }
  }, [activeTab]);


  if (!isOpen || !mounted) return null;

  const personalDocs = [
    { id: 1, name: "MMFT015_ Aadhaar Card", size: "1MB" },
    { id: 2, name: "MMFT015_ Pan Card", size: "1MB" },
    { id: 3, name: "MMFT015_ Passbook", size: "1MB" },
    { id: 4, name: "MMFT015_ Edu Docs", size: "1MB" },
    { id: 9, name: "MMFT015_ Prev Salary Slip #1", size: "1MB" },
    { id: 10, name: "MMFT015_ Prev Salary Slip #2", size: "1MB" },
    { id: 11, name: "MMFT015_ Prev Salary Slip #3", size: "1MB" },
  ];

  const employmentDocs = [
    { id: 5, name: "MMFT015_ Prev Exp Letter", size: "1MB" },
    { id: 6, name: "MMFT015_ Prev Rel Letter", size: "1MB" },
    { id: 7, name: "MMFT015_ Prev Offer Letter", size: "1MB" },
    { id: 8, name: "MMFT015_ Prev App Letter", size: "1MB" },
  ];

  const docs = activeTab === "personal" ? personalDocs : employmentDocs;
  const filtered = docs.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className={`absolute inset-0 bg-black/50 ${showUpload ? "invisible" : ""}`} onClick={onClose} />
      {/* Card */}
      <div className={`bg-white rounded-xl shadow-xl w-full max-w-6xl min-h-[90vh] relative overflow-hidden ${showUpload ? "invisible" : ""}`}>
        {/* Close Button */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition"
        >
          <X size={20} />
        </button>
        {/* Header */}
        <div className="px-8 pt-6 pb-3 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-[#202020] font-medium flex items-center text-xl">
            <button type="button" onClick={onClose} className="text-left font-light text-[#202020]">
              Employee Profile
            </button>
            <ChevronRight className="mx-2 text-[#F43F46] w-5 h-5" />
            <span className="text-[#202020] font-normal">Employee Documents</span>
          </h3>
        </div>
        {/* Tabs (full width, 1/2 each) */}
        <div className="py-2">
          <div className="relative  ">
            <div className="grid grid-cols-2 text-sm text-center text-[#202020]">
              <button
                ref={el => (tabsRef.current[0] = el)}
                className={`py-3 transition-colors ${activeTab === "personal" ? "text-black" : "text-black"}`}
                onClick={() => setActiveTab("personal")}
              >
                Personal Documents
              </button>
              <button
                ref={el => (tabsRef.current[1] = el)}
                className={`py-3 transition-colors ${activeTab === "employment" ? "text-black" : "text-black"}`}
                onClick={() => setActiveTab("employment")}
              >
                Employment Documentation
              </button>
            </div>
            {/* Underline spans active half */}
            <div
              className="absolute bottom-0 left-0 h-[4px] bg-[#F43F46] transition-all duration-300"
              style={{ width: "50%", left: activeTab === "personal" ? "0%" : "50%" }}
            />
          </div>
        </div>

        {/* Actions row: search (left, reduced width) + button (right) */}
        <div className="px-8   flex items-center justify-between gap-4 pt-6 pb-12 ">
          <div className="relative w-full max-w-xs">
            <img src="/svgs/searchIcon.svg" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8F8881]" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by document name"
              className="w-full border border-gray-300 rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 placeholder:text-[#B8B8B8]"
            />
          </div>
          <button onClick={() => setShowUpload(true)} className="px-3 py-3 flex-shrink-0 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-xs font-normal flex items-center gap-2">
            <img src="/svgs/addEmpIcon.svg" className="w-4 h-4" alt="Add"/>
            Add More Employee Documents
          </button>
        </div>
        {/* Content Grid */}
        <div className="px-8 pb-8 overflow-y-auto max-h-[60vh]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {filtered.map(d => (
              <div key={d.id} className="flex flex-col items-start gap-2">
                {/* PDF tile with SVG icon */}
                <div className="relative w-12 h-14 bg-transparent rounded-md flex items-center justify-center">
                  <svg width="46" height="54" viewBox="0 0 46 54" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0">
                    <path d="M4.5 0H41.5C43.9853 0 46 2.01472 46 4.5V49.5C46 51.9853 43.9853 54 41.5 54H4.5C2.01472 54 0 51.9853 0 49.5V4.5C0 2.01472 2.01472 0 4.5 0Z" fill="#F43F46"/>
                    <path d="M29.5 0L46 16.5H35.5C32.9147 16.5 30.5 14.4853 30.5 12V0H29.5Z" fill="#FFE5E5"/>
                    <text x="23" y="38" fontSize="16" fontWeight="bold" fontFamily="Arial" fill="white" textAnchor="middle" alignmentBaseline="middle" className="uppercase">pdf</text>
                  </svg>
                </div>
                <div className="text-[12px] text-[#202020] line-clamp-2 leading-4 max-w-[130px] font-medium">{d.name}</div>
                <div className="text-[10px] text-[#B8B8B8]">{d.size}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Upload modal overlayed above, restores underlying when closed */}
      <UploadDocumentModal
        isOpen={showUpload}
        onClose={() => setShowUpload(false)}
        onGoEmployeeDocuments={() => setShowUpload(false)}
        onGoEmployeeProfile={() => {
          // Close both upload and documents modals, then signal parent to show profile
          setShowUpload(false);
          if (onEmployeeProfile) onEmployeeProfile();
          else onClose();
        }}
        name={name}
        subtitle={subtitle}
      />
    </div>,
    document.body
  );
}