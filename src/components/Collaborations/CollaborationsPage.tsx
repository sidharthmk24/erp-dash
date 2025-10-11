"use client";
import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import InfoButton from "../OverviewComponent/InfoButton";
import { collaborations, Collaboration } from "@/utils/collaborations";
import CollabModal from "./CollabModal";

export default function CollaborationsPage() {
  const [query, setQuery] = React.useState("");
  const [nameSort, setNameSort] = React.useState<"asc" | "desc">("asc");
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<Collaboration | null>(null);

  React.useEffect(() => {
    const onSearch = (e: Event) => {
      const q = (e as CustomEvent<string>).detail ?? "";
      setQuery(String(q || "").toLowerCase());
    };
    window.addEventListener("collab-search", onSearch as EventListener);
    return () => window.removeEventListener("collab-search", onSearch as EventListener);
  }, []);

  const rows = React.useMemo(() => {
    let data = collaborations.slice();
    if (query) data = data.filter((r) => r.name.toLowerCase().includes(query));
    data.sort((a, b) => a.name.localeCompare(b.name));
    if (nameSort === "desc") data.reverse();
    return data;
  }, [query, nameSort]);

  return (  
    <div className="flex-1 bg-white items-center">
      <div className="px-6 py-4">
        <div className="bg-white rounded-xl border shadow-sm px-4">
          {/* 8-column grid: S.No | Name | Start | End | Applications | Shortlisted | Hired | Action */}
          <div className="grid grid-cols-9 px-4 py-3 font-medium text-[16px] text-[#989898] border-b-2 border-[#989898]/40 items-center ">
            <div className="col-span-1">S. No.</div>
            <div className="col-span-2 flex items-center gap-2">
              <button
                type="button"
                aria-label="Sort by name"
                className="flex flex-col leading-none text-[#989898] hover:text-[#5f5f5f]"
                onClick={() => setNameSort((s) => (s === "asc" ? "desc" : "asc"))}
              >
                <ChevronUp className={`w-3 h-3 ${nameSort === "asc" ? "opacity-100" : "opacity-50"}`} />
                <ChevronDown className={`w-3 h-3 -mt-0.5 ${nameSort === "desc" ? "opacity-100" : "opacity-50"}`} />
              </button>
              <span>Name</span>
            </div>
            <div className="col-span-1">Start Date</div>
            <div className="col-span-1">End Date</div>
            <div className="col-span-1 flex items-center justify-center  ">
              <span>Applications</span>
              <InfoButton tooltip="Collaboration-based Applications" style1="top-full" style2="-top-1" />
            </div>
            <div className="col-span-1 flex items-center justify-center ">
              <span>Shortlisted</span>
              <InfoButton tooltip="Shortlisted via Collaboration" style1="top-full" style2="-top-1" />
            </div>
            <div className="col-span-1 flex items-center justify-center    ">
              <span>Hired</span>
              <InfoButton tooltip="Hired via Collaboration" style1="top-full" style2="-top-1" />
            </div>
            {/* No header for the action column (shares icon) */}
          </div>
          <div>
            {rows.map((r, idx) => {
              const serial = `#${idx + 1}`; // ascending: #1, #2, #3 ...
              return (
                <div key={`${r.name}-${idx}`} className="grid grid-cols-9 px-4 py-2 text-[16px] text-[#202020] border-b-2 border-[#E5E5E5] hover:bg-gray-50 items-center">
                  <div className="col-span-1">{serial}</div>
                  <div className="col-span-2 mx-3">{r.name}</div>
                  <div className="col-span-1">{r.startDate}</div>
                  <div className="col-span-1">{r.endDate}</div>
                  <div className="col-span-1 text-center">{String(r.applications).padStart(2, "0")}</div>
                  <div className="col-span-1 text-center">{String(r.shortlisted).padStart(2, "0")}</div>
                  <div className="col-span-1 text-center">{String(r.hired).padStart(2, "0")}</div>
                  <div className="col-span-1 flex items-center justify-center">
                    <button
                      type="button"
                      className="p-1.5 rounded hover:bg-gray-100"
                      title="Share"
                      onClick={() => { setSelected(r); setOpen(true); }}
                    >
                      <img src="/svgs/share.svg" className="w-4 h-4" alt="share" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <CollabModal
        open={open}
        onClose={() => setOpen(false)}
        data={selected}
        onAddLog={(log) => {
          if (!selected) return;
          // update in place (demo only; replace with state/store when backed by API)
          selected.logs = [{ ...log }, ...(selected.logs || [])];
          setSelected({ ...selected });
        }}
        onUpdateStats={(vals) => {
          if (!selected) return;
          selected.hired = vals.hired;
          selected.shortlisted = vals.shortlisted;
          selected.applications = vals.applications;
          setSelected({ ...selected });
        }}
      />
    </div>
  );
}
