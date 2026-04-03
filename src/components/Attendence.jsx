import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar"; // adjust path

const statusColors = {
  present: "text-green-400 border border-green-600 bg-green-900/30",
  absent: "text-red-400 border border-red-600 bg-red-900/30",
  late: "text-yellow-400 border border-yellow-600 bg-yellow-900/30",
};

export default function Attendance() {
  const today = new Date().toISOString().split("T")[0];

  // Mock data - replace with your API call
  const [records, setRecords] = useState([
    {
      id: 1,
      code: "SU0207",
      subject: "Industry Readiness 01",
      markedBy: "Ankita",
      status: "present",
    },
    // Add more records or fetch from API
  ]);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Overview Card */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
          {/* Card Header */}
          <h2 className="text-base font-semibold text-white mb-5">Overview</h2>

          {/* Today's Attendance Section */}
          <div className="bg-[#111111] border border-[#2a2a2a] rounded-lg p-5">
            {/* Section Header */}
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-white">
                Today's Attendance
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Date: {today}</p>
            </div>

            {/* Records */}
            {records.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-sm">
                No attendance records for today.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {record.code} - {record.subject}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Marked by: {record.markedBy}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold capitalize ${
                        statusColors[record.status] || statusColors.present
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}