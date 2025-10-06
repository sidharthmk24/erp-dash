"use client";
import React from "react";

export default function JobRoleContent({ person }: { person: any }) {
  return (
    <div className="rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-[28px] font-thin text-gray-500">Job Role</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800">
        <div className="space-y-3">
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Department:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.department || '-'}</p>
          </div>
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Team:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.team || '-'}</p>
          </div>
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Reporting Manager:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.manager || '-'}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Location:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.location || '-'}</p>
          </div>
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Work Mode:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.workMode || '-'}</p>
          </div>
          <div className="flex gap-3">
            <p className="text-gray-500 w-56 shrink-0">Employee ID:</p>
            <p className="font-semibold text-[#7c7c7c]">{person?.moreDetails?.employeeId || '-'}</p>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <h4 className="text-[20px] font-normal text-gray-500 mb-3">Responsibilities</h4>
        <ul className="list-disc pl-6 space-y-1 text-[#7c7c7c]">
          <li>Own and deliver team goals</li>
          <li>Collaborate with cross-functional teams</li>
          <li>Maintain documentation and best practices</li>
        </ul>
      </div>
    </div>
  );
}
