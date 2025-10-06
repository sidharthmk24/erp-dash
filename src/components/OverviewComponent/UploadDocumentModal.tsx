"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  name?: string;
  subtitle?: string;
  onGoEmployeeProfile?: () => void; // breadcrumb: go to Employee Profile (parent modal)
  onGoEmployeeDocuments?: () => void; // breadcrumb: go back to Employee Documents modal
}

export default function UploadDocumentModal({ isOpen, onClose, name = "Employee Name", subtitle = "Employee", onGoEmployeeDocuments, onGoEmployeeProfile }: UploadDocumentModalProps) {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<"personal" | "employment">("personal");
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => setMounted(true), []);
  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Card */}
      <div className="bg-white rounded-xl shadow-xl w-full max-w-5xl relative overflow-hidden">
        {/* Close */}
        <button aria-label="Close" onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black transition">
          <X size={20} />
        </button>

        {/* Header / Breadcrumb */}
        <div className="px-8 pt-6 pb-3 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-[#202020] font-medium flex items-center text-xl">
            <button type="button" onClick={onGoEmployeeProfile ?? onClose} className="font-light">Employee Profile</button>
            <ChevronRight className="mx-2 text-[#F43F46] w-5 h-5" />
            <button type="button" onClick={onGoEmployeeDocuments ?? onClose} className="font-light">Employee Documents</button>
            <ChevronRight className="mx-2 text-[#F43F46] w-5 h-5" />
            <span className="font-normal">Upload New Document</span>
          </h3>
        </div>

        {/* Person */}
        <div className="px-8 pt-4 flex items-center justify-between">
          <div>
            <div className="text-[28px] text-[#202020] font-medium">{name}</div>
            <div className="text-[14px] text-[#F43F46] font-medium">{subtitle}</div>
          </div>
          {/* right pill tabs */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1 select-none">
            <button
              type="button"
              onClick={() => setTab("personal")}
              className={`px-4 py-2 text-xs rounded-full transition-colors ${
                tab === "personal" ? "bg-[#F43F46] text-white" : "text-[#8F8881]"
              }`}
            >
              Personal
            </button>
            <button
              type="button"
              onClick={() => setTab("employment")}
              className={`px-4 py-2 text-xs rounded-full transition-colors ${
                tab === "employment" ? "bg-[#F43F46] text-white" : "text-[#8F8881]"
              }`}
            >
              Employment
            </button>
          </div>
        </div>

        {/* Upload Area */}
        <div className="px-8 py-6">
          <div className="relative custom-dashed border-gray-300 rounded-xl bg-gray-50/60 h-[46vh] flex items-center justify-center">
            {/* SVG dashed border to include rounded corners */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="calc(100% - 5px)" height="calc(100% - px)" rx="12" ry="12" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="16 14" />
            </svg>
            <div className="text-center">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full  flex items-center justify-center text-gray-400"><img src="/svgs/cloudUpload.svg" className="w-[110px] h-[110px]" alt="" /></div>
              <div className="text-[#D6D3D1] text-[28px]">Select and Upload your Files Here</div>
              <div className="text-[16px] text-[#EDEDED] mt-1">[Supported formats: PDF, Docs, JPG, PNG | Max file size: 1MB]</div>
              <button
                className="mt-4 px-4 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-xs"
                onClick={() => fileInputRef.current?.click()}
              >
                Upload New Document
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(e) => {
                  const f = e.target.files ? Array.from(e.target.files) : [];
                  setFiles(f);
                }}
              />
            </div>
          </div>
        </div>
        {/* Selected files preview (simple) */}
        {files.length > 0 && (
          <div className="px-8 pb-6">
            <div className="text-xs text-[#7c7c7c] mb-2">Selected:</div>
            <ul className="list-disc pl-5 text-sm text-[#202020] space-y-1">
              {files.map((f, i) => (
                <li key={i}>{f.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
