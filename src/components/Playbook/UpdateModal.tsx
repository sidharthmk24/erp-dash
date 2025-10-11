// components/PlaybookModal.js
import React from "react";

type PlaybookModalProps = {
  open: boolean;
  onClose: () => void;
  buttonLabel: string;
  selectedTitle?: string;
  selectedEffectiveOn?: string; // "dd Mon yyyy"
  onSave?: (updated: { title: string; effectiveOn: string }) => void; // effectiveOn in "dd Mon yyyy"
};

export default function PlaybookModal({
  open,
  onClose,
  buttonLabel,
  selectedTitle,
  selectedEffectiveOn,
  onSave,
}: PlaybookModalProps) {
  // prevent background scroll when modal is open
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // local state to control the "Notify Team of Policy Update" checkbox
  const [notifyTeam, setNotifyTeam] = React.useState<boolean>(true);

  // form state & file upload
  const [policyName, setPolicyName] = React.useState<string>("");
  const [effectiveDate, setEffectiveDate] = React.useState<string>(""); // "dd/mm/yyyy"
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    if (f) setSelectedFile(f);
  };

  // Month helpers
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] as const;
  const monToNum = (mon: string) => {
    const idx = MONTHS.findIndex((m) => m.toLowerCase() === mon.toLowerCase());
    return idx >= 0 ? String(idx + 1).padStart(2, "0") : "";
  };
  const numToMon = (num: string) => {
    const n = parseInt(num, 10);
    return MONTHS[n - 1] ?? "";
  };

  const monDateToSlash = (val?: string) => {
    // "dd Mon yyyy" -> "dd/mm/yyyy"
    if (!val) return "";
    const parts = val.trim().split(/\s+/); // [dd, Mon, yyyy]
    if (parts.length !== 3) return "";
    const [dd, mon, yyyy] = parts;
    const mm = monToNum(mon);
    return dd && mm && yyyy ? `${dd}/${mm}/${yyyy}` : "";
  };
  const slashToMonDate = (val: string) => {
    // "dd/mm/yyyy" -> "dd Mon yyyy"
    const [dd, mm, yyyy] = val.split("/");
    if (!dd || !mm || !yyyy) return "";
    const mon = numToMon(mm);
    return mon ? `${dd} ${mon} ${yyyy}` : "";
  };

  // format input into dd/mm/yyyy as the user types
  const formatDateInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 8); // ddmmyyyy
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  };

  // Prefill from selected card when opening
  React.useEffect(() => {
    if (!open) return;
    setPolicyName(selectedTitle || "");
    const converted = monDateToSlash(selectedEffectiveOn);
    setEffectiveDate(converted);
  }, [open, selectedTitle, selectedEffectiveOn]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // convert back to "dd Mon yyyy"
    const effectiveOn = slashToMonDate(effectiveDate);
    onSave?.({ title: policyName || "", effectiveOn });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white min-w-[1000px] max-h-[80vh] overflow-y-auto no-scrollbar rounded-lg border shadow-xl">
        {/* Modal Header */} 
        <div className="flex justify-between items-center px-6 py-3  shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="flex items-center space-x-2">
            <span className="text-[#202020] text-[24px] ">Playbook</span>
            <svg
              className="h-4 w-4 text-[#F43F46]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7"></path>
            </svg>
            <span className="text-[#202020] text-[24px] ">{buttonLabel}</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            &times;
          </button>
        </div>
        {/* Modal Body */}
        <div >
          <form className="" onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 items-center gap-y-5 mb-6 px-8 pt-7 ">
              <label className="col-span-3 text-[#57534E] text-[15px]">
                Name of the Policy
              </label>
              <input
                className="col-span-9 border border-[#D9D9D9] rounded-md px-4 py-1 text-[#8F8881]  outline-none"
                placeholder="Employee Leave Policy"
                value={policyName}
                onChange={(e) => setPolicyName(e.target.value)}
              />

              <label className="col-span-3 text-[#57534E] text-[15px]">
                Effective Date
              </label>
              <input
                className="col-span-9 border border-[#D9D9D9] rounded-md px-4 py-1 text-[#8F8881]  outline-none"
                placeholder="dd/mm/yyyy"
                value={effectiveDate}
                onChange={(e) => setEffectiveDate(formatDateInput(e.target.value))}
              />
            </div>
            <div className=" bg-[#FAFAFA] px-0  mb-6">

                <div className=" py-8 px-8 ">
              <div className="border-2  border-dashed border-[#ECECEC] rounded-[10px] bg-[#FAFAFA] flex flex-col items-center justify-center py-14 min-h-[220px]">
                <svg
                  width="98"
                  height="98"
                  viewBox="0 0 98 98"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M71.1412 36.4509C71.1711 36.4508 71.2015 36.4507 71.2318 36.4507C81.2765 36.4507 89.4193 44.6084 89.4193 54.6718C89.4193 64.0504 82.3464 71.7741 73.2526 72.7812M71.1412 36.4509C71.2011 35.7841 71.2318 35.1087 71.2318 34.4262C71.2318 22.1268 61.2796 12.1562 49.0026 12.1562C37.3757 12.1562 27.8337 21.0991 26.856 32.4936M71.1412 36.4509C70.7278 41.0445 68.9224 45.2357 66.1506 48.5979M26.856 32.4936C16.6045 33.4709 8.58594 42.1208 8.58594 52.6469C8.58594 62.4415 15.5286 70.6117 24.7526 72.4874M26.856 32.4936C27.4939 32.4328 28.1404 32.4016 28.7943 32.4016C33.3445 32.4016 37.5434 33.9083 40.9213 36.4507"
                    stroke="#D6D3D1"
                    stroke-width="5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M49.0026 52.5723V84.9056M49.0026 52.5723C46.1726 52.5723 40.885 60.6326 38.8984 62.6764M49.0026 52.5723C51.8326 52.5723 57.1203 60.6326 59.1068 62.6764"
                    stroke="#D6D3D1"
                    stroke-width="5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>

                <p className="text-[28px] font-semibold text-[#D6D3D1] mb-2 text-center">
                  Select and Upload your Files Here
                </p>
                <p className="text-[16px] text-[#D6D3D1] mb-5 font-normal tracking-wide text-center">
                  [Supported formats: PDF, Docs, JPG, PNG | Max file size: 5 MB]
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  onClick={handleUploadClick}
                  className="bg-[#F43F46] text-[13px] px-6 py-3 rounded-full font-normal shadow hover:bg-[#D93339] transition"
                >
                  Upload New Document
                </button>
                {selectedFile && (
                  <div className="text-sm text-[#505050] mt-3">Selected: {selectedFile.name}</div>
                )}
              </div>
            </div>
            </div>
          
            <div className="flex  justify-between py-4">
             <div className="flex items-center  px-8">
              <input
                type="checkbox"
                checked={notifyTeam}
                onChange={(e) => setNotifyTeam(e.target.checked)}
                className="accent-red-500 h-4 w-4 rounded border-gray-300"
              />
              <span className="ml-2 text-gray-600 text-sm">
                Notify Team of Policy Update
              </span>
             </div>
                 <div className="flex justify-end px-8">
              <button
                type="submit"
                className="bg-red-500 text-white px-8 py-2 rounded-full text-base shadow-md hover:bg-red-600 transition"
              >
                Update
              </button>
            </div>
            </div>
        
          </form>
        </div>
      </div>
    </div>
  );
}
