"use client";
import React from "react";
import { people } from "@/utils/employe";
import { Clipboard, Check, ChevronUp, ChevronDown } from "lucide-react";

export default function CredentialsPage() {
  const [query, setQuery] = React.useState("");
  const [copiedFor, setCopiedFor] = React.useState<number | null>(null);
  const [toast, setToast] = React.useState<null | { text: string }>(null);
const [nameSort, setNameSort] = React.useState<"asc" | "desc">("asc");

  React.useEffect(() => {
    const onSearch = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail || "";
      setQuery(String(detail));
    };
    if (typeof window !== "undefined") {
      window.addEventListener("credentials-search", onSearch as EventListener);
      return () =>
        window.removeEventListener(
          "credentials-search",
          onSearch as EventListener
        );
    }
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q ? people.filter((e) => e.name.toLowerCase().includes(q)) : people;
    const sorted = [...base].sort((a, b) =>
      nameSort === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
    return sorted;
  }, [query, nameSort]);

  const copy = async (text: string, id: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFor(id);
      setToast({ text: "Copied to Clipboard" });
      setTimeout(() => setCopiedFor(null), 1500);
      setTimeout(() => setToast(null), 1500);
    } catch (err) {
      setToast({ text: "Copy failed" });
      setTimeout(() => setToast(null), 1500);
    }
  };

  return (
    <div className="flex-1 bg-white">
     

      {/* Table */}
      <div className=" py-3">
        <div className=" overflow-hidden">
          <div className="grid grid-cols-12 border-b-2 mx-2 border-[#F9F9F9]  text-[16px] text-[#989898] px-4 py-2">
            <div className="col-span-2 ">S. No.</div>
               <div className="col-span-3 flex items-center gap-2">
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
            <div className="col-span-2">Employment Type</div>
            <div className="col-span-2">Joining Date</div>
            <div className="col-span-2  pr-6">Temp Password</div>
            <div className="col-span-1  pr-6">
              <img src="/svgs/plusIcon.svg" alt="" />
            </div>
          </div>
          <div className="divide-y">
            {filtered.map((row, idx) => {
              const serial = `#${String(filtered.length - idx).padStart(
                2,
                "0"
              )}`;
              return (
                <div
                  key={`${row.name}-${idx}`}
                  className="grid grid-cols-12 items-center px-4 py-2 font-medium border-b-2 mx-2 border-[#f0ededb7] text-[#202020] text-[14px] hover:bg-[#FAFAFA]  "
                >
                  <div className="col-span-2  ">{serial}</div>
                  <div className="col-span-3 ">{row.name}</div>
                  <div className="col-span-2 ">{row.type}</div>
                  <div className="col-span-2 ">{row.joining}</div>
              <div className="col-span-2 ">
                     {row.tempPassword || "—"}
                  </div>
                  <div className="col-span-1 ">
                    {" "}
                    <button
                      type="button"
                      aria-label="Copy temp password"
                      onClick={() =>
                        row.tempPassword && copy(row.tempPassword, idx)
                      }
                      className="p-1 rounded hover:bg-gray-100"
                    >
                      {copiedFor === idx ? (
                        <Check className="w-4 h-4 text-[#cb1e1b]" />
                      ) : (
                        <img
                          src="/svgs/copyIcon.svg"
                          className="w-4 h-4 text-[#727272]"
                        />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="relative flex items-center bg-[#FFE9EC] rounded-lg shadow px-3 py-3 w-[173px]">
            <div className="absolute left-0 top-0 h-full w-2 rounded-l-lg bg-[#FFA6BC]" />
            <span className=" text-[#202020] text-[14px] font-medium pl-4">
              Copied to Clipboard
            </span>
          </div>
        </div>
      )}
    </div>
  );
  
}
