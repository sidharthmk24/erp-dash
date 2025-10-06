"use client";
import React from "react";

export default function FeedbackFormsLogContent() {
  return (
    <div className="rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-[28px] font-thin text-gray-500">Feedback Forms Log</h3>
      </div>
      <div className="space-y-3">
        {[{title:"Quarterly Review Q2", date:"10 Aug 2025"}, {title:"Probation Review", date:"15 May 2025"}, {title:"Pulse Survey", date:"01 Mar 2025"}].map((f, idx) => (
          <div key={idx} className="flex items-center justify-between rounded-md border border-gray-200 bg-white px-4 py-3">
            <div>
              <div className="text-gray-800 text-sm font-medium">{f.title}</div>
              <div className="text-gray-500 text-xs">Submitted on {f.date}</div>
            </div>
            <button className="text-xs rounded-full border px-3 py-1 text-[#7c7c7c] hover:bg-gray-50">View</button>
          </div>
        ))}
      </div>
    </div>
  );
}
