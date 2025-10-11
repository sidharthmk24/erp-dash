"use client";
import React, { useEffect, useState } from "react";
import UpdateIcon from "@/components/Icons/UpdateIcon";
import PlaybookModal from "@/components/Playbook/UpdateModal";

type PlayItem = {
  title: string;
  lastUpdated: string; // e.g., "05 Sep 2025"
  effectiveOn: string; // e.g., "20 Sep 2025"
};

const initialItems: PlayItem[] = [
  {
    title: "About Megamind",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Code of Conduct Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Attendance & Leave Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "POSH Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Compensation & Benefits Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Probation Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Exit & Off-boarding Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
  {
    title: "Notice Period Policy",
    lastUpdated: "05 Sep 2025",
    effectiveOn: "20 Sep 2025",
  },
];
// state will be declared inside the component

function PdfBadge() {
  return (
    <div className="h-10 w-10 rounded-lg bg-[#F95255] inline-flex items-center justify-center shadow-sm">
      <span className="text-[10px] font-bold tracking-wider text-white">
        PDF
      </span>
    </div>
  );
}

function UpdateButton({
  label = "Update Playbook",
  onClick,
}: {
  label?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className="text-[12px] px-4 py-2 rounded-full border border-[#F43F46] text-[#F43F46] hover:bg-[#FFE1E2] hover:text-[#821A1E] transition-colors inline-flex items-center gap-2"
      onClick={onClick}
    >
      <UpdateIcon size={16} color="#F43F46" />
      {label}
    </button>
  );
}

export default function PlaybookPage() {
  const [modalContextLabel, setModalContextLabel] = useState<string>("");
  const [items, setItems] = useState<PlayItem[]>(initialItems);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Function to open the modal and set the context label
  const handleOpenModal = (label: string, index: number | null) => {
    setModalContextLabel(label);
    setSelectedIndex(index);
    setOpen(true);
  };

  // Function to close the modal and optionally clear the context
  const handleCloseModal = () => {
    setOpen(false);
    // setModalContextLabel(""); // Optionally clear the label on close
  };

  const headerLabel = "Make Addition to Team Playbook";
  const subLabel= "Update Playbook";

  const [open, setOpen] = useState(false);
  const formatToday = () => {
    const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] as const;
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, "0");
    const mon = MONTHS[d.getMonth()];
    const yyyy = d.getFullYear();
    return `${dd} ${mon} ${yyyy}`;
  };
  // Listen for header trigger to open the same modal
  useEffect(() => {
    const onExternalOpen = () => handleOpenModal(headerLabel, null);
    if (typeof window !== "undefined") {
      window.addEventListener("playbook-open-update", onExternalOpen as EventListener);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("playbook-open-update", onExternalOpen as EventListener);
      }
    };
  }, [headerLabel]);
  return (
    <div className="w-full bg-white">
      {/* Header row */}
      {/* <div
        className="flex items-center justify-between px-6 md:px-10 py-4 border-b"
        style={{ borderColor: "#eee" }}
      >
        <h1 className="text-[20px] md:text-[22px] font-semibold tracking-wide text-[#202020]">
          Megamind Team Playbook Updation
        </h1>
        <UpdateButton
          label={headerLabel}
          onClick={() => handleOpenModal(headerLabel)}
        />
      </div> */}
      {/* List */}
      <div className="px-6 md:px-10 py-4 space-y-3">
        {items.map((it, idx) => (
          <div
            key={it.title + idx}
            className="flex items-center justify-between bg-white rounded-xl border px-4 md:px-6 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            style={{ borderColor: "#EDEDED" }}
          >
            {/* Left */}
            <div className="flex items-center gap-4 md:gap-5 min-w-0">
              <PdfBadge />
              <div className="min-w-0">
                <div className="text-[16px] md:text-[18px] font-semibold text-[#202020] truncate">
                  {it.title}
                </div>
                <div className="text-[12px] text-[#7A7A7A] mt-0.5">
                  Last Updated {it.lastUpdated}
                </div>
              </div>
            </div>
            {/* Right */}
            <div className="flex items-center gap-6 flex-shrink-0">
              <div className="text-[12px] text-[#7A7A7A] whitespace-nowrap">
                <span className="text-[#202020] opacity-70 mr-1">
                  Effective as on:
                </span>
                <span className="text-[#202020] font-medium">
                  {it.effectiveOn}
                </span>
              </div>
              <UpdateButton label={subLabel} onClick={() => handleOpenModal(subLabel, idx)} />
            </div>
          </div>
        ))}
      </div>
       {" "}
      <PlaybookModal
        open={open}
        onClose={handleCloseModal}
        buttonLabel={modalContextLabel}
        selectedTitle={selectedIndex !== null ? items[selectedIndex]?.title : undefined}
        selectedEffectiveOn={selectedIndex !== null ? items[selectedIndex]?.effectiveOn : undefined}
        onSave={(updated) => {
          setItems((prev) => {
            if (selectedIndex === null) {
              // Add new item
              const newItem: PlayItem = {
                title: updated.title || "Untitled Policy",
                lastUpdated: formatToday(),
                effectiveOn: updated.effectiveOn || formatToday(),
              };
              return [newItem, ...prev];
            }
            // Update existing
            const next = [...prev];
            next[selectedIndex] = {
              ...next[selectedIndex],
              title: updated.title,
              effectiveOn: updated.effectiveOn,
              lastUpdated: formatToday(),
            };
            return next;
          });
        }}
      />
    </div>
  );
}
