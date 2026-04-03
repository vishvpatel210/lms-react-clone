import Navbar from "./Navbar";
import React, { useState } from "react";

// Stat Card Component
const StatCard = ({ value, label, color }) => (
  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 flex flex-col gap-1">
    <span className={`text-3xl font-bold ${color}`}>{value}</span>
    <span className="text-sm text-gray-400">{label}</span>
  </div>
);

// Leave Request Item Component (✅ Navbar removed from here)
const LeaveRequestItem = ({ request }) => {
  const statusColors = {
    Pending: "text-yellow-400 bg-yellow-400/10",
    Approved: "text-green-400 bg-green-400/10",
    Rejected: "text-red-400 bg-red-400/10",
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-[#2a2a2a] last:border-0">
      <div>
        <p className="text-sm font-medium text-white">{request.category}</p>
        <p className="text-xs text-gray-400">
          {request.from} → {request.to}
        </p>
      </div>

      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColors[request.status]}`}>
        {request.status}
      </span>
    </div>
  );
};

export default function ApplyForLeave() {
  const [form, setForm] = useState({
    category: "",
    fromDate: "",
    toDate: "",
    leaveTime: "",
    returnTime: "",
    remarks: "",
  });

  const [requests, setRequests] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const stats = [
    { label: "Total Applications", value: requests.length, color: "text-white" },
    { label: "Pending Review", value: requests.filter((r) => r.status === "Pending").length, color: "text-yellow-400" },
    { label: "Approved", value: requests.filter((r) => r.status === "Approved").length, color: "text-green-400" },
    { label: "Rejected", value: requests.filter((r) => r.status === "Rejected").length, color: "text-red-400" },
  ];

  const categories = [
    "Medical / Health",
    "Family Emergency",
    "Personal Work",
    "Festival / Holiday",
    "Other",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.category || !form.fromDate || !form.toDate) {
      alert("Please fill in all required fields.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      category: form.category,
      from: form.fromDate,
      to: form.toDate,
      leaveTime: form.leaveTime,
      returnTime: form.returnTime,
      remarks: form.remarks,
      status: "Pending",
    };

    setRequests([newRequest, ...requests]);

    setForm({
      category: "",
      fromDate: "",
      toDate: "",
      leaveTime: "",
      returnTime: "",
      remarks: "",
    });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans">

      {/* ✅ Navbar correctly placed */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Apply for Leave</h1>
          <p className="text-gray-400 mt-1 text-sm">Submit your leave application and track your requests</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} color={stat.color} />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Form */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full bg-[#2a2a2a] flex items-center justify-center text-gray-300 text-lg font-bold">+</div>
              <div>
                <h2 className="text-base font-semibold text-white">New Leave Application</h2>
                <p className="text-xs text-gray-400">Fill out the form to submit your leave request</p>
              </div>
            </div>

            {submitted && (
              <div className="mb-4 px-4 py-3 bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-lg">
                ✓ Leave application submitted successfully!
              </div>
            )}

            {/* Category */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-200 mb-2">Leave Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-[#252525] border border-[#333] text-gray-200 text-sm rounded-lg px-3 py-2.5"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              <input type="date" name="fromDate" value={form.fromDate} onChange={handleChange} className="bg-[#252525] border border-[#333] rounded-lg px-3 py-2.5" />
              <input type="date" name="toDate" value={form.toDate} onChange={handleChange} className="bg-[#252525] border border-[#333] rounded-lg px-3 py-2.5" />
            </div>

            {/* Time */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              <input type="time" name="leaveTime" value={form.leaveTime} onChange={handleChange} className="bg-[#252525] border border-[#333] rounded-lg px-3 py-2.5" />
              <input type="time" name="returnTime" value={form.returnTime} onChange={handleChange} className="bg-[#252525] border border-[#333] rounded-lg px-3 py-2.5" />
            </div>

            {/* Remarks */}
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              className="w-full bg-[#252525] border border-[#333] rounded-lg px-3 py-2.5 mb-6"
            />

            <button onClick={handleSubmit} className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg">
              Submit Leave Application
            </button>
          </div>

          {/* Requests */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
            {requests.length === 0 ? (
              <p className="text-gray-400 text-center py-20">No leave requests yet</p>
            ) : (
              requests.map((req) => (
                <LeaveRequestItem key={req.id} request={req} />
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}