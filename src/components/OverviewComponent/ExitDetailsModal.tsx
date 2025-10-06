"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface ExitDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  subtitle: string;
  onUpdate?: (resignationDate: string, lastWorkingDate: string) => void;
}

export default function ExitDetailsModal({ isOpen, onClose, name, subtitle, onUpdate }: ExitDetailsModalProps) {
  const [mounted, setMounted] = useState(false);
  const [resignDate, setResignDate] = useState("");
  const [lastWorking, setLastWorking] = useState("");

  useEffect(() => setMounted(true), []);
  if (!isOpen || !mounted) return null;

  // Format to DD/MM/YYYY as user types: keep digits only, add slashes after DD and MM
  const formatDate = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8); // DDMMYYYY (max 8 digits)
    const len = digits.length;
    if (len <= 2) return digits;
    if (len <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  };

  return createPortal(
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="bg-white rounded-xl shadow-xl w-full max-w-[350px] relative overflow-hidden">
        

        {/* Header */}
        <div className="px-6 pt-5 pb-3 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-[#202020] text-[24px] font-medium">Exit Details</h3>
          <button onClick={onClose} className="text-sm text-[#8F8881] hover:text-[#202020]">Go Back</button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <div className="text-[28px] text-center text-[#202020] font-medium">{name}</div>
          <div className="text-[13px] text-center text-[#F43F46] mb-4">{subtitle}</div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[14px] text-[#57534E]">Resignation Date</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="DD/MM/YYYY"
                value={resignDate}
                onChange={(e) => setResignDate(formatDate(e.target.value))}
                className="w-full text-[#8F8881] placeholder:text-[#8F8881] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[14px] text-[#57534E]">Last Working Day</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="DD/MM/YYYY"
                value={lastWorking}
                onChange={(e) => setLastWorking(formatDate(e.target.value))}
                className="w-full text-[#8F8881] placeholder:text-[#8F8881] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              className="px-8 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#d9363d] text-sm font-medium"
              onClick={() => {
                onUpdate?.(resignDate, lastWorking);
                onClose();
              }}
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
