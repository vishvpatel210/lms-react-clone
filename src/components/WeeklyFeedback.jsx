import React, { useState } from "react";
import Navbar from "./Navbar"; // ✅ import your shared navbar

const SUBJECTS = [
  "GIT & GITHUB",
  "C Language",
  "HTML/CSS/JS",
  "UI/UX FIGMA",
  "MATHS",
  "JavaScript",
  "Industry Readiness 01",
  "Industry Readiness 02",
  "ReactJS",
  "NodeJS",
  "NoSQL Database(MongoDB/Redis)",
  "OOPS(C++)",
  "Maths 2",
  "EVS",
  "Industry Readiness 03",
  "Industry Readiness 04",
];

function StarRating({ rating, hovered, onRate, onHover, onLeave }) {
  return (
    <div className="flex flex-col items-center gap-1 my-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onRate(star)}
            onMouseEnter={() => onHover(star)}
            onMouseLeave={onLeave}
            className="text-3xl transition-colors duration-150 focus:outline-none"
          >
            <span className={star <= (hovered || rating) ? "text-yellow-400" : "text-gray-600"}>
              ★
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        {rating ? `${rating} / 5 stars` : "Click stars to rate"}
      </p>
    </div>
  );
}

function SubjectCard({ subject, data, onUpdate }) {
  const [hovered, setHovered] = useState(0);
  const [submitted, setSubmitted] = useState(data.submitted || false);

  function handleRate(star) {
    if (submitted) return;
    onUpdate(subject, { ...data, rating: star });
  }

  function handleTextChange(e) {
    if (submitted) return;
    onUpdate(subject, { ...data, text: e.target.value });
  }

  function handleSubmit() {
    if (!data.rating) {
      alert("Please select a rating before submitting.");
      return;
    }
    const updated = { ...data, submitted: true };
    onUpdate(subject, updated);
    setSubmitted(true);
    const all = JSON.parse(localStorage.getItem("subjectFeedbacks") || "{}");
    all[subject] = updated;
    localStorage.setItem("subjectFeedbacks", JSON.stringify(all));
  }

  return (
    <div className="bg-[#1c1c1c] border border-white/[0.08] rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#2a2a2a] rounded-xl flex items-center justify-center text-gray-400">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>
        <div>
          <h3 className="text-white font-semibold text-[15px]">{subject}</h3>
          <p className="text-gray-500 text-xs">Weekly feedback</p>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gray-400 text-sm">☆</span>
          <span className="text-gray-300 text-sm font-medium">Rating</span>
        </div>
        <StarRating
          rating={data.rating}
          hovered={submitted ? 0 : hovered}
          onRate={handleRate}
          onHover={(s) => !submitted && setHovered(s)}
          onLeave={() => setHovered(0)}
        />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.8">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="text-gray-300 text-sm font-medium">Feedback</span>
        </div>
        <textarea
          className="w-full bg-[#2a2a2a] border border-white/[0.06] rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none min-h-[100px] disabled:opacity-60 disabled:cursor-not-allowed"
          placeholder="Share your thoughts about this subject..."
          value={data.text}
          onChange={handleTextChange}
          disabled={submitted}
        />
      </div>

      {submitted ? (
        <div className="w-full py-3 rounded-xl bg-green-900/30 border border-green-700/30 text-green-400 text-sm font-medium flex items-center justify-center gap-2">
          <span>✓</span> Feedback Submitted
        </div>
      ) : (
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-[#2a2a2a] hover:bg-[#333] border border-white/[0.06] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Submit Feedback
        </button>
      )}
    </div>
  );
}

export default function WeeklyFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("subjectFeedbacks") || "{}");
    const initial = {};
    SUBJECTS.forEach((s) => {
      initial[s] = saved[s] || { rating: 0, text: "", submitted: false };
    });
    return initial;
  });

  function handleUpdate(subject, data) {
    setFeedbacks((prev) => ({ ...prev, [subject]: data }));
  }

  const submittedCount = Object.values(feedbacks).filter((f) => f.submitted).length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ✅ Use your shared Navbar here */}
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Weekly Subject Feedback</h1>
          <p className="text-gray-500 text-sm">Share your thoughts on this week's subjects</p>
          <div className="mt-3 inline-flex items-center gap-2 bg-[#1c1c1c] border border-white/[0.08] rounded-full px-4 py-1.5 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            {submittedCount} of {SUBJECTS.length} submitted
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SUBJECTS.map((subject) => (
            <SubjectCard
              key={subject}
              subject={subject}
              data={feedbacks[subject]}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}