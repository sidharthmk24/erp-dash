"use client";
import React from "react";
import CreateFormModal from "./CreateFormModal";

function KebabMenu({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  // Click outside to close
  React.useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!open) return;
      const el = menuRef.current;
      if (el && e.target instanceof Node && !el.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div ref={menuRef} className="relative ">
      <button
        type="button"
        className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#FFF7F8]"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="5" height="20" viewBox="0 0 5 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.4 4.91548C1.07452 4.91548 -5.79387e-08 3.84725 0 2.52952C5.79387e-08 1.21179 1.07452 0.143555 2.4 0.143555C3.72548 0.143555 4.8 1.21179 4.8 2.52952C4.8 3.84725 3.72548 4.91548 2.4 4.91548Z" fill="#F43F46" />
          <path d="M2.4 12.0734C1.07452 12.0734 -5.79387e-08 11.0051 0 9.68742C5.79387e-08 8.36968 1.07452 7.30145 2.4 7.30145C3.72548 7.30145 4.8 8.36968 4.8 9.68742C4.8 11.0051 3.72548 12.0734 2.4 12.0734Z" fill="#F43F46" />
          <path d="M2.4 19.2313C1.07452 19.2313 -5.79387e-08 18.163 0 16.8453C5.79387e-08 15.5276 1.07452 14.4593 2.4 14.4593C3.72548 14.4593 4.8 15.5276 4.8 16.8453C4.8 18.163 3.72548 19.2313 2.4 19.2313Z" fill="#F43F46" />
        </svg>

      </button>
      {open && (
        <div className="absolute -left-12 mt-3 w-32 bg-white rounded-xl shadow border z-50 overflow-hidden">
          <button
            className="w-full text-[#202020] px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
            onClick={() => {
              setOpen(false);
              if (typeof window !== "undefined") {
                window.dispatchEvent(new Event("forms-open-create"));
              }
              onEdit();
            }}
          >
          <img src="/svgs/editIcon1.svg" className="w-4 h-4"  alt="" />

            Edit
          </button>
          <button
            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-red-600 flex items-center gap-2"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
          >
          <img src="/svgs/deleteIcon.svg" className="w-4 h-4" alt="" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}


export default function FormsPage() {
  const [openCreate, setOpenCreate] = React.useState(false);

  // Listen for header button trigger
  React.useEffect(() => {
    const handler = () => setOpenCreate(true);
    if (typeof window !== "undefined") {
      window.addEventListener("forms-open-create", handler as EventListener);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("forms-open-create", handler as EventListener);
      }
    };
  }, []);

  return (
    <div className="flex-1 bg-[#F5F5F5]">
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
          <div className="w-[260px] bg-white rounded-xl border shadow-sm relative">
            <div className="h-[120px] bg-gray-100 relative rounded-t-xl overflow-hidden">
              <img src="/svgs/forms-banner.svg" alt="Form Banner" className="w-full h-full object-cover" onError={(e: any) => { e.currentTarget.style.display = 'none'; }} />
              <img src="/svgs/mmlogo.svg" alt="megamind" className="absolute left-3 top-3 h-4" />
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[14px] text-[#202020]">Application Form</div>
                  <div className="text-[12px] text-[#7A7A7A]">Created on 13 Aug 2025</div>
                </div>
                <KebabMenu onEdit={() => { }} onDelete={() => { }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CreateFormModal open={openCreate} onClose={() => setOpenCreate(false)} />
    </div>
  );
}
