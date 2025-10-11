"use client";

import { Bell, Search, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import SegmentedToggle from "./SegmentedToggle";
import InfoButton from "./InfoButton";
import UpdateIcon from "../Icons/UpdateIcon";

export default function Header() {
  const [mode, setMode] = useState<"Professional" | "Employee">("Professional");
  const [hash, setHash] = useState<string>(
    typeof window !== "undefined"
      ? window.location.hash || "#overview"
      : "#overview"
  );

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#overview");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const inCalendar = hash.toLowerCase() === "#calendar";
  const inPlaybook = hash.toLowerCase() === "#playbook";
  const inForms = hash.toLowerCase() === "#forms";
  const inCollaborations = hash.toLowerCase() === "#collaborations";
  const inCredentials = hash.toLowerCase() === "#leaves";

  const dispatchCalendarView = (view: "week" | "day") => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("calendar-set-view", { detail: view })
    );
  };
  const playbookButtonLabel = "Make Addition to Team Playbook";
  const formsButtonLabel = "Create New Form";

  return (
    <header className="flex items-center px-6 py-3 border-b bg-white">
      {/* Left: Menu + Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Toggle sidebar"
          onClick={() =>
            typeof window !== "undefined" &&
            window.dispatchEvent(new Event("toggle-sidebar"))
          }
          className="inline-flex items-center justify-center rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50"
        >
          <Menu className="h-5 w-5 text-gray-700" />
        </button>
        {inCollaborations ? (
          <div className="flex items-center gap-2">
            <h1 className="text-[24px] font-normal text-black">Megamind Collaborations</h1>
            <InfoButton tooltip="Shows currently valid partnerships and MoUs" style1="top-full" style2="-top-1" />
          </div>
        ) : inCredentials ? (
          <div className="flex items-center gap-2">
            <h1 className="text-[24px] font-normal text-black">Team Credentials</h1>
            <InfoButton tooltip="Temporary passwords for team onboarding" style1="top-full" style2="-top-1" />
          </div>
        ) : (
          <h1
            className={`${inForms ? "text-[18px]" : "text-[24px]"} font-normal text-black`}
          >
            {inCalendar
              ? "Megamind Team Calendar Updation"
              : inPlaybook
              ? "Megamind Team Playbook Updation"
              : inForms
              ? "Team Forms Overview"
              : "HR Overview"}
          </h1>
        )}
      </div>

      {/* Center: search (collaborations only) */}
      <div className="flex-1 hidden md:flex justify-center">
        {inCollaborations && (
          <div className="relative w-[280px] max-w-[520px]">
            <input
              type="text"
              placeholder="Search collaborators by name.."
              className="w-full pl-9 pr-3 py-2 rounded-full border text-[12px] placeholder:text-[#7A7A7A]"
              onChange={(e) =>
                typeof window !== "undefined" &&
                window.dispatchEvent(new CustomEvent("collab-search", { detail: e.target.value }))
              }
            />
            <Search className="w-4 h-4 text-[#7A7A7A] absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        )}
      </div>

      {/* Right: actions (also holds credentials search) */}
      <div className="flex items-center space-x-4">
        {inCredentials && (
          <div className="relative w-[280px] max-w-[520px]">
            <input
              type="text"
              placeholder="Search by name"
              className="w-full pl-9 pr-3 py-2 rounded-md border text-[12px] text-[#202020] font-medium placeholder:font-medium placeholder:text-[#7A7A7A]"
              onChange={(e) =>
                typeof window !== "undefined" &&
                window.dispatchEvent(new CustomEvent("credentials-search", { detail: e.target.value }))
              }
            />
            <Search className="w-4 h-4 text-[#7A7A7A] absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        )}
        {inCollaborations && (
          <button
            type="button"
            className="text-[12px] px-4 py-2 rounded-full bg-[#F43F46] text-white hover:bg-[#b9252a] inline-flex items-center gap-2"
            onClick={() =>
              typeof window !== "undefined" &&
              window.dispatchEvent(new Event("collab-open-create"))
            }
          >
            <UpdateIcon size={16} color="#FFFFFF" />
            Add Collaborator
          </button>
        )}
        {inPlaybook && (
          <button
            type="button"
            className="text-[12px] px-4 py-2 rounded-full border border-[#F43F46] text-[#F43F46] hover:bg-[#FFE1E2] hover:text-[#821A1E] transition-colors inline-flex items-center gap-2"
            onClick={() =>
              typeof window !== "undefined" &&
              window.dispatchEvent(new Event("playbook-open-update"))
            }
          >
            <UpdateIcon size={16} color="#F43F46" />
            {playbookButtonLabel}
          </button>
        )}
        {inForms && (
          <button
            type="button"
            className="text-[12px] px-4 py-2 rounded-full  bg-[#F43F46] text-[#ffffff] hover:bg-[#b9252a]  transition-colors inline-flex items-center gap-2"
            onClick={() =>
              typeof window !== "undefined" &&
              window.dispatchEvent(new Event("forms-open-create"))
            }
          >
            <UpdateIcon size={16}  color="#FFFFFF" />
            {formsButtonLabel}
          </button>
        )}
      </div>
    </header>
  );
}
