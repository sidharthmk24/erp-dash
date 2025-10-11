"use client";
import React from "react";
import UploadIcon from "../Icons/UploadIcon";

export default function UpdateCollabStatsModal({
  open,
  onClose,
  data,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  data: { hired: number; shortlisted: number; applications: number } | null;
  onSave: (s: { hired: number; shortlisted: number; applications: number }) => void;
}) {
  const [hired, setHired] = React.useState(0);
  const [shortlisted, setShortlisted] = React.useState(0);
  const [applications, setApplications] = React.useState(0);

  React.useEffect(() => {
    if (open && data) {
      setHired(data.hired);
      setShortlisted(data.shortlisted);
      setApplications(data.applications);
    }
  }, [open, data]);

  if (!open || !data) return null;

  const save = () => {
    onSave({ hired: Number(hired) || 0, shortlisted: Number(shortlisted) || 0, applications: Number(applications) || 0 });
  };

  return (
<div className="fixed inset-0 z-[60] flex items-center justify-center">
  <div className="absolute inset-0 bg-black/40" onClick={onClose} />
  <div className="relative min-w-[350px] min-h-[380px] bg-white rounded-xl shadow-lg border border-[#E3E3E3] py-0 pt-5 pb-5 flex flex-col items-stretch">
    {/* Header */}
    <div className="flex items-center border-b-2 border-[#F9F9F9] justify-between px-6 pt-2 pb-4">
      <h3 className="text-[24px] text-[#202020] ">Update Details</h3>
      <button
        className="text-[16px] text-[#7A7A7A] hover:text-[#202020] font-medium"
        onClick={onClose}
      >
        Go Back
      </button>
    </div>
    {/* Inputs */}
    <div className="flex flex-col gap-4 px-8 py-8">
      <div className="flex items-center justify-between">
        <label className="text-[16px] text-[#57534E] whitespace-nowrap">Hired</label>
        <input
          type=""
          className="w-[45px] h-[40px] text-center rounded border border-[#E3E3E3] px-2 py-[3px]  font-medium text-[#8F8881] bg-[#FAFAFA] focus:outline-none focus:ring-1 text-[16px] transition"
          value={hired}
          onChange={e => setHired(parseInt(e.target.value || "0"))}
        />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-[16px] text-[#57534E] whitespace-nowrap">Shortlisted</label>
        <input
          type=""
          className="w-[45px] h-[40px] text-center rounded border border-[#E3E3E3] px-2 py-[3px]  font-medium text-[#8F8881] bg-[#FAFAFA] focus:outline-none focus:ring-1 text-[16px] transition"
          value={shortlisted}
          onChange={e => setShortlisted(parseInt(e.target.value || "0"))}
        />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-[16px] text-[#57534E] whitespace-nowrap">Application</label>
        <input
          type=""
          className="w-[45px] h-[40px] flex items-center justify-center text-center rounded border border-[#E3E3E3]   font-medium text-[#8F8881] bg-[#FAFAFA] focus:outline-none focus:ring-1 text-[16px] transition"
          value={applications}
          onChange={e => setApplications(parseInt(e.target.value || "0"))}
        />
      </div>
    </div>
    {/* Update Button */}
    <div className="flex flex-col items-center mt-6">
      <button
        type="button"
        className="text-[13px] px-9 py-3 rounded-full bg-[#F43F46] text-white hover:bg-[#ea2b34] active:scale-95 duration-100"
        onClick={save}
      >
        Update
      </button>
    </div>
  </div>
</div>

  );
}
