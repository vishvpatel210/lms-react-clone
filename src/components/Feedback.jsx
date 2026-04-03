import { useState, useEffect } from "react";
import React from "react";  


const CATEGORIES = [
  { value: "general", label: "General", color: "bg-green-900/40 text-green-400" },
  { value: "bug", label: "Bug", color: "bg-red-900/40 text-red-400" },
  { value: "feature", label: "Feature Request", color: "bg-blue-900/40 text-blue-400" },
];

const FILTERS = ["All", "Bug", "Feature Request", "General", "Open", "Resolved"];

function getCategoryStyle(value) {
  return CATEGORIES.find((c) => c.value === value)?.color || "";
}

function getCategoryLabel(value) {
  return CATEGORIES.find((c) => c.value === value)?.label || value;
}

function Modal({ open, onClose, onSubmit, editData }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("general");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(editData?.title || "");
      setCategory(editData?.category || "general");
      setDesc(editData?.desc || "");
    }
  }, [editData, open]);

  if (!open) return null;

  function handleSubmit() {
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), category, desc: desc.trim() });
    setTitle("");
    setCategory("general");
    setDesc("");
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#161616] border border-white/10 rounded-xl p-6 w-full max-w-md mx-4">
        <h2 className="text-white text-lg font-semibold mb-5">
          {editData ? "Edit Feedback" : "Create Feedback"}
        </h2>

        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-1.5">Title</label>
          <input
            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="Brief summary of your feedback"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-1.5">Category</label>
          <select
            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label className="block text-sm text-gray-400 mb-1.5">Description</label>
          <textarea
            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none min-h-[90px]"
            placeholder="Describe your feedback in detail..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-400 border border-white/10 rounded-lg hover:bg-white/5 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors font-medium"
          >
            {editData ? "Update" : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Toast({ message, show }) {
  if (!show) return null;
  return (
    <div className="fixed bottom-6 right-6 bg-green-900/80 border border-green-700/50 text-green-400 text-sm font-medium px-4 py-3 rounded-lg z-50">
      {message}
    </div>
  );
}

function FeedbackCard({ feedback, onEdit, onDelete, onToggleStatus }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="bg-[#161616] border border-white/[0.07] rounded-xl p-5 hover:border-white/[0.12] transition-colors">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-white text-[15px] font-medium">{feedback.title}</h3>
        <span className="text-xs text-gray-600 shrink-0 ml-3 mt-0.5">{feedback.date}</span>
      </div>

      {feedback.desc && (
        <p className="text-gray-500 text-sm leading-relaxed mb-3">{feedback.desc}</p>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getCategoryStyle(feedback.category)}`}>
          {getCategoryLabel(feedback.category)}
        </span>
        <div className="flex items-center gap-2 text-xs">
          <span className={`w-1.5 h-1.5 rounded-full ${feedback.status === "open" ? "bg-amber-400" : "bg-green-500"}`} />
          <span className={feedback.status === "open" ? "text-amber-500" : "text-green-500"}>
            {feedback.status === "open" ? "Open" : "Resolved"}
          </span>
        </div>
      </div>

      <div className="border-t border-white/[0.06] pt-3 flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onEdit(feedback)}
          className="text-xs px-3 py-1.5 rounded-md border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onToggleStatus(feedback.id)}
          className="text-xs px-3 py-1.5 rounded-md border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          {feedback.status === "open" ? "Mark resolved" : "Reopen"}
        </button>

        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="text-xs px-3 py-1.5 rounded-md border border-white/10 text-gray-400 hover:text-red-400 hover:border-red-900 hover:bg-red-900/20 transition-colors"
          >
            Delete
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Sure?</span>
            <button
              onClick={() => { onDelete(feedback.id); setConfirmDelete(false); }}
              className="text-xs px-3 py-1 rounded-md bg-red-900/40 text-red-400 border border-red-900/50 hover:bg-red-900/60 transition-colors"
            >
              Yes, delete
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs px-3 py-1 rounded-md border border-white/10 text-gray-500 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState({ show: false, message: "" });

  function showToast(message) {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  }

  function openCreate() {
    setEditData(null);
    setModalOpen(true);
  }

  function openEdit(feedback) {
    setEditData(feedback);
    setModalOpen(true);
  }

  function handleSubmit({ title, category, desc }) {
    if (editData) {
      setFeedbacks((prev) =>
        prev.map((f) => f.id === editData.id ? { ...f, title, category, desc } : f)
      );
      showToast("Feedback updated!");
    } else {
      setFeedbacks((prev) => [
        {
          id: Date.now(),
          title, category, desc,
          status: "open",
          date: new Date().toLocaleDateString("en-GB", {
            day: "2-digit", month: "short", year: "numeric",
          }),
        },
        ...prev,
      ]);
      showToast("Feedback submitted!");
    }
    setModalOpen(false);
    setEditData(null);
  }

  function handleDelete(id) {
    setFeedbacks((prev) => prev.filter((f) => f.id !== id));
    showToast("Feedback deleted.");
  }

  function handleToggleStatus(id) {
    setFeedbacks((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, status: f.status === "open" ? "resolved" : "open" } : f
      )
    );
  }

  const filtered = feedbacks.filter((f) => {
    if (filter === "All") return true;
    if (filter === "Bug") return f.category === "bug";
    if (filter === "Feature Request") return f.category === "feature";
    if (filter === "General") return f.category === "general";
    if (filter === "Open") return f.status === "open";
    if (filter === "Resolved") return f.status === "resolved";
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* Navbar */}
      <nav className="bg-[#111] border-b border-white/[0.08] px-6 h-12 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center text-xs font-semibold text-white shrink-0">
          PV
        </div>
        <span className="text-white text-sm font-semibold mr-2">Student</span>
        <div className="flex gap-1">
          {["Dashboard", "Attendance", "Calendar", "Chat"].map((item) => (
            <button
              key={item}
              className="text-gray-400 text-sm px-3 py-1 rounded-md hover:text-white hover:bg-white/5 transition-colors"
            >
              {item}
            </button>
          ))}
          <button className="text-white text-sm px-3 py-1 rounded-md bg-white/10">
            More ▾
          </button>
        </div>
        <div className="ml-auto text-gray-400 text-lg cursor-pointer hover:text-white transition-colors">⚙</div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Feedback</h1>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            + Create Feedback
          </button>
        </div>

        {/* Filter Bar */}
        {feedbacks.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs px-4 py-1.5 rounded-full border transition-colors ${
                  filter === f
                    ? "border-blue-600 text-blue-400 bg-blue-900/20"
                    : "border-white/10 text-gray-500 hover:text-gray-300 hover:border-white/20"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {feedbacks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <div className="w-14 h-14 border-2 border-gray-700 rounded-xl flex items-center justify-center mb-1">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <p className="text-lg font-medium">No feedback yet</p>
            <p className="text-sm text-gray-500">Share your thoughts and help us improve!</p>
            <button
              onClick={openCreate}
              className="mt-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Submit Your First Feedback
            </button>
          </div>
        )}

        {/* No filter match */}
        {feedbacks.length > 0 && filtered.length === 0 && (
          <p className="text-center text-gray-600 text-sm py-16">
            No feedback matches this filter.
          </p>
        )}

        {/* Feedback List */}
        {filtered.length > 0 && (
          <div className="flex flex-col gap-4">
            {filtered.map((f) => (
              <FeedbackCard
                key={f.id}
                feedback={f}
                onEdit={openEdit}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditData(null); }}
        onSubmit={handleSubmit}
        editData={editData}
      />

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}