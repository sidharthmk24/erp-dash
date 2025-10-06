"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

interface ExportDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  name?: string;
  subtitle?: string;
  onEmployeeProfile?: () => void;
}

export default function ExportDateModal({ isOpen, onClose, name = "Employee Name", subtitle = "Employee", onEmployeeProfile }: ExportDateModalProps) {
  const [mounted, setMounted] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // keep only numbers and format as DD/MM/YYYY
  const formatDateInput = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 8); // DDMMYYYY (max 8 digits)
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  };

  const handleFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFromDate(formatDateInput(e.target.value));
  };
  const handleToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setToDate(formatDateInput(e.target.value));
  };
  useEffect(() => setMounted(true), []);
  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1000]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      {/* Card */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-xl">
          {/* Header */}
          <div className="px-6 pt-5 pb-3 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-[16px] text-[#202020] font-medium flex items-center">
              <button type="button" onClick={onEmployeeProfile} className="text-left text-[#202020] text-[24px]">
                Employee Profile
              </button>
              <ChevronRight className="mx-2 text-[#F43F46] w-5 h-5" />
              <span className="text-[#202020] text-[24px]">Log A New Leave</span>
            </h3>
            <button
              aria-label="Close"
              onClick={onClose}
              className="text-gray-500 hover:text-black font-bold"
            >
              ✕
            </button>
          </div>
          {/* Body */}
          <div className="px-6 py-5 space-y-5">
            <div>
              <div className="text-[28px] text-[#202020] font-light leading-6">{name}</div>
              <div className="text-[#F43F46] text-[14px] mt-0.5">{subtitle}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-3">
              <label className="text-sm text-[#57534E] md:col-span-1">Enter Time Period</label>
              <div className="md:col-span-2 flex items-center gap-3">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="DD/MM/YYYY"
                  value={fromDate}
                  onChange={handleFromChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-[#8F8881] focus:outline-none focus:ring-2 focus:ring-red-200 placeholder:text-[#8F8881]"
                />
                <span className="text-[#8F8881]">–</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="DD/MM/YYYY"
                  value={toDate}
                  onChange={handleToChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-[#8F8881] focus:outline-none focus:ring-2 focus:ring-red-200 placeholder:text-[#8F8881]"
                />
              </div>
            </div>
            <div className=" flex justify-center py-4">
              <button className="w-1/2 px-6 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-sm font-medium shadow-sm transition">
                Download as Excel Sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
