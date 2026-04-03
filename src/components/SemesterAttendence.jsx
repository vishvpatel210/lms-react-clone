import React, { useState } from "react";
import Navbar from "../components/Navbar";

const semesters = [
  {
    id: 1,
    name: "Semester 1",
    startDate: "7/31/2025",
    endDate: "1/28/2026",
    duration: "181 days",
    attendance: 93,
    totalMarked: 272,
    presentCount: 253,
    absentCount: 19,
    leaveDays: 0,
    internLeaveDays: 0,
  },
  {
    id: 2,
    name: "Semester 2",
    startDate: "1/29/2026",
    endDate: "6/30/2026",
    duration: "152 days",
    attendance: 0,
    totalMarked: 0,
    presentCount: 0,
    absentCount: 0,
    leaveDays: 0,
    internLeaveDays: 0,
  },
];

const StatCard = ({ label, value, color }) => (
  <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl px-5 py-4">
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className={`text-2xl font-bold ${color}`}>{value}</p>
  </div>
);

const BadgePill = ({ value, color }) => (
  <span
    className={`inline-flex items-center justify-center w-9 h-6 rounded-full text-xs font-bold text-white ${color}`}
  >
    {value}
  </span>
);

const getAttendanceMessage = (pct) => {
  if (pct >= 90) return { msg: "Your attendance is good. Keep up the consistent attendance!", color: "text-green-400" };
  if (pct >= 75) return { msg: "Your attendance is average. Try to improve it.", color: "text-yellow-400" };
  return { msg: "Your attendance is low. Please attend more classes.", color: "text-red-400" };
};

export default function SemesterAttendance() {
  const [selected, setSelected] = useState(semesters[0]);
  const { msg, color } = getAttendanceMessage(selected.attendance);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Semester Attendance</h1>
          <p className="text-sm text-gray-400 mt-1">
            View your attendance statistics by semester
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left - Semester List */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
              <h2 className="text-sm font-semibold text-white mb-3">Semesters</h2>
              <div className="flex flex-col gap-2">
                {semesters.map((sem) => (
                  <button
                    key={sem.id}
                    onClick={() => setSelected(sem)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selected.id === sem.id
                        ? "bg-blue-600 text-white"
                        : "bg-[#111111] hover:bg-[#252525] text-white border border-[#2a2a2a]"
                    }`}
                  >
                    <p className="text-sm font-semibold">{sem.name}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        selected.id === sem.id ? "text-blue-200" : "text-gray-400"
                      }`}
                    >
                      {sem.startDate} - {sem.endDate}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Detail */}
          <div className="flex-1 flex flex-col gap-5">
            {/* Top Card */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
              {/* Semester Title + % */}
              <div className="flex items-start justify-between mb-1">
                <div>
                  <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {selected.startDate} - {selected.endDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-white">{selected.attendance}%</p>
                  <p className="text-xs text-gray-400 mt-0.5">Attendance</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-5 mb-1 flex items-center justify-between text-sm text-gray-300">
                <span>Overall Attendance</span>
                <span>{selected.attendance}%</span>
              </div>
              <div className="w-full bg-[#2a2a2a] rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    selected.attendance >= 75 ? "bg-green-500" : "bg-red-500"
                  }`}
                  style={{ width: `${selected.attendance}%` }}
                />
              </div>

              {/* Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                <StatCard label="Total Marked" value={selected.totalMarked} color="text-white" />
                <StatCard label="Present Count" value={selected.presentCount} color="text-green-400" />
                <StatCard label="Absent Count" value={selected.absentCount} color="text-red-400" />
                <StatCard label="Attendance %" value={`${selected.attendance}%`} color="text-blue-400" />
              </div>

              {/* Status Breakdown + Period Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                {/* Status Breakdown */}
                <div>
                  <p className="text-sm font-semibold text-white mb-3">Status Breakdown</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "Present Count", value: selected.presentCount, color: "bg-green-600" },
                      { label: "Absent Count", value: selected.absentCount, color: "bg-red-600" },
                      { label: "Leave Days", value: selected.leaveDays, color: "bg-orange-700" },
                      { label: "Intern Leave Days", value: selected.internLeaveDays, color: "bg-purple-700" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">{item.label}</span>
                        <BadgePill value={item.value} color={item.color} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Period Information */}
                <div>
                  <p className="text-sm font-semibold text-white mb-3">Period Information</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "Start Date", value: selected.startDate },
                      { label: "End Date", value: selected.endDate },
                      { label: "Duration", value: selected.duration },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">{item.label}</span>
                        <span className="text-sm text-white font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Status Card */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5">
              <p className="text-sm font-semibold text-white mb-3">Attendance Status</p>
              <div className="flex items-center gap-2">
                <span className={`text-base ${color}`}>✓</span>
                <p className={`text-sm ${color}`}>{msg}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}