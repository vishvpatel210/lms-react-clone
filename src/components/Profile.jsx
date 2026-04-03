import React, { useState } from "react";
import Navbar from "../components/Navbar"; // adjust path
const InfoField = ({ label, value, isLink }) => (
  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3">
    <p className="text-[10px] font-semibold tracking-widest text-gray-500 uppercase mb-1">
      {label}
    </p>
    {isLink && value && value !== "—" ? (
      <a                        // ← this was missing
        href={value}
        target="_blank"
        rel="noreferrer"
        className="text-sm text-blue-400 hover:underline break-all"
      >
        {value}
      </a>
    ) : (
      <p className="text-sm text-white">{value || "—"}</p>
    )}
  </div>
);
const SectionCard = ({ title, children }) => (
  <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-6 mb-6">
    <h2 className="text-base font-semibold text-white mb-4">{title}</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>
  </div>
);

export default function Profile() {
  // Replace with your actual API/localStorage data
  const data = localStorage.getItem("user");
  const user = data ? JSON.parse(data) : {};

  const [showResetModal, setShowResetModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">

        {/* Page Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Profile</h1>
            <p className="text-sm text-gray-400 mt-1">
              View and update your personal information
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowResetModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Reset Password
            </button>
            <button
              onClick={() => setShowEditModal(true)}
              className="bg-[#2a2a2a] hover:bg-[#333] text-white text-sm font-medium px-4 py-2 rounded-lg border border-[#3a3a3a] transition"
            >
              Edit
            </button>
          </div>
        </div>

        {/* Profile Hero Card */}
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">

            {/* Left - Avatar */}
            <div className="flex flex-col items-center justify-start gap-3 min-w-[180px]">
              <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#3a3a3a]">
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
                    {user?.name?.charAt(0) || "S"}
                  </div>
                )}
              </div>
              <p className="text-base font-bold text-white uppercase tracking-wide text-center">
                {user?.name || "STUDENT NAME"}
              </p>
              <p className="text-sm text-gray-400">
                {user?.role || "Student"}
              </p>
              <p className="text-xs text-gray-500">
                {user?.university || "SUxCG 714"} • {user?.uid || "108801"}
              </p>
              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[#2a2a2a] hover:bg-[#333] border border-[#3a3a3a] text-white transition"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => setShowResetModal(true)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
                >
                  Reset Password
                </button>
              </div>
            </div>

            {/* Right - Info Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <InfoField label="Enrollment Number" value={user?.enrollmentNumber} />
              <InfoField label="Course" value={user?.course} />
              <InfoField label="Branch" value={user?.branch} />
              <InfoField label="Semester" value={user?.semester} />
              <InfoField label="Gender" value={user?.gender} />
              <InfoField label="Alternate Email" value={user?.alternateEmail} isLink={false} />
              <InfoField label="Alternate Phone" value={user?.alternatePhone} />
              <InfoField label="Guardian" value={user?.guardian} />
            </div>
          </div>
        </div>

        {/* Contact & Links */}
        <SectionCard title="Contact & Links">
          <InfoField label="Mobile" value={user?.mobile || "6729824526"} />
          <InfoField label="Parent Mobile" value={user?.parentMobile || "9427362012"} />
          <InfoField label="University Email" value={user?.universityEmail || "vilishptl@gmail.com"} isLink />
          <InfoField label="Current Email" value={user?.currentEmail || "vishv90ptl@gmail.com"} isLink />
          <InfoField label="Address" value={user?.address || "Unjha, Mahesana"} />
          <InfoField label="Portfolio" value={user?.portfolio} isLink />
          <InfoField label="Resume" value={user?.resume} isLink />
          <InfoField label="GitHub" value={user?.github || "https://github.com/vishvpatel210"} isLink />
          <InfoField label="LinkedIn" value={user?.linkedin || "https://www.linkedin.com/in/vishv-patel-976712394/"} isLink />
          <InfoField label="Twitter" value={user?.twitter || "https://x.com/Vishv_Patel0210"} isLink />
          <InfoField label="YouTube" value={user?.youtube || "https://www.youtube.com/@VishvPatel-k2x"} isLink />
        </SectionCard>

        {/* Academics */}
        <SectionCard title="Academics">
          <InfoField label="University" value={user?.university || "SUxCG 714"} />
          <InfoField label="University UID" value={user?.uid || "108801"} />
          <InfoField label="Date of Birth" value={user?.dob} />
          <InfoField label="Admission Year" value={user?.admissionYear} />
          <InfoField label="Current Year" value={user?.currentYear} />
          <InfoField label="Section" value={user?.section} />
          <InfoField
            label="Subjects"
            value={user?.subjects?.join(", ") || "SU11, SU12, SU13, SU14, SU15, SU16, SU0208, SU0207, SU0201"}
          />
          <InfoField
            label="Mentors"
            value={user?.mentors?.join(", ") || "Ankita"}
          />
        </SectionCard>
      </div>

      {/* Reset Password Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-sm mx-4">
            <h3 className="text-base font-semibold text-white mb-4">Reset Password</h3>
            <div className="flex flex-col gap-3">
              <input
                type="password"
                placeholder="Current Password"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="password"
                placeholder="New Password"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-2 text-sm rounded-lg bg-[#2a2a2a] hover:bg-[#333] border border-[#3a3a3a] text-white transition"
              >
                Cancel
              </button>
              <button className="flex-1 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition">
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 w-full max-w-sm mx-4">
            <h3 className="text-base font-semibold text-white mb-4">Edit Profile</h3>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Alternate Email"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="text"
                placeholder="Alternate Phone"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="text"
                placeholder="Address"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="text"
                placeholder="GitHub URL"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
              <input
                type="text"
                placeholder="LinkedIn URL"
                className="bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
              />
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-2 text-sm rounded-lg bg-[#2a2a2a] hover:bg-[#333] border border-[#3a3a3a] text-white transition"
              >
                Cancel
              </button>
              <button className="flex-1 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}