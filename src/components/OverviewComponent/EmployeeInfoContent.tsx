"use client";
import React from "react";

export default function EmployeeInfoContent({ person }: { person: any }) {
  return (
    <div className="rounded-lg">
      {/* Employee Information */}
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-[28px] font-thin text-gray-500">Employee Information</h3>
        <span className="text-red-500 text-sm cursor-pointer" title="Edit">
          <img className="h-5 w-5" src="/svgs/editIcon.svg" alt="" />
        </span>
      </div>

      {/* Personal Details */}
      <div className="mt-6">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Personal Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Marital Status:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.maritalStatus || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Nationality:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.nationality || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Emergency Contact Name:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.emergencyContactName || "-"}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Aadhaar No.:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.aadhaar || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">PAN:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.pan || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Emergency Contact Phone:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.personalDetails?.emergencyContactPhone || "-"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Address Details */}
      <div className="mt-6">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Contact & Address</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Gender:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.gender || "-"}</p>
            </div> 
              
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Residential Address:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.address || "-"}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex gap-3">
                <p className="text-gray-500 w-24 shrink-0">City:</p>
                <p className="font-semibold text-[#7c7c7c]">{person?.city || "-"}</p>
              </div>
              <div className="flex gap-3">
                <p className="text-gray-500 w-24 shrink-0">Country:</p>
                <p className="font-semibold text-[#7c7c7c]">{person?.country || "-"}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Secondary Contact Number:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.altPhone || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Postal Address:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.postal || "-"}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex gap-3">
                <p className="text-gray-500 w-24 shrink-0">State:</p>
                <p className="font-semibold text-[#7c7c7c]">{person?.state || "-"}</p>
              </div>
              <div className="flex gap-3">
                <p className="text-gray-500 w-24 shrink-0">Pin Code:</p>
                <p className="font-semibold text-[#7c7c7c]">{person?.pincode || "-"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Family Details */}
      <div className="mt-8">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Family Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Father's Name:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.familyDetails?.fatherName || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Mother's Name:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.familyDetails?.motherName || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Spouse Name:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.familyDetails?.spouseName || "-"}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Dependents:</p>
              <p className="font-semibold text-[#7c7c7c]">{typeof person?.familyDetails?.dependents === 'number' ? String(person.familyDetails.dependents) : (person?.familyDetails?.dependents ?? "-")}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Family Address:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.familyDetails?.address || "-"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Information */}
      <div className="mt-8">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Educational Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Highest Qualification:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.education?.highestQualification || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Institution:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.education?.institution || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Year of Passing:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.education?.yearOfPassing || "-"}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Grade:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.education?.grade || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Certifications:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.education?.certifications?.length ? person.education.certifications.join(", ") : "-"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* More Employee Details */}
      <div className="mt-8">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">More Employee Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Employee ID:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.employeeId || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Department:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.department || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Team:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.team || "-"}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Reporting Manager:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.manager || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Location:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.location || "-"}</p>
            </div>
            <div className="flex gap-3">
              <p className="text-gray-500 w-56 shrink-0">Work Mode:</p>
              <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.workMode || "-"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="mt-8 mb-2 max-w-1/3">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Documents</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(person?.documents || []).slice(0, 3).map((doc: any, idx: number) => (
            <a
              key={idx}
              href={doc?.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border rounded-md px-4 py-3 hover:bg-gray-50 transition"
            >
              <img className="h-4 w-4" src="/svgs/attachment.svg" alt="Doc" />
              <span className="text-sm text-gray-800 truncate">{doc?.title || "Document"}</span>
            </a>
          ))}
          {(!person?.documents || person.documents.length === 0) && (
            <div className="text-sm text-gray-500">No documents uploaded.</div>
          )}
        </div>
      </div>
    </div>
  );
}
