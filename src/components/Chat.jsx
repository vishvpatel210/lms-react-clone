import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { MessageSquare, Users, Search } from "lucide-react";

// Mock data - replace with API
const mockGroups = [];
// Uncomment below to test with groups:
// const mockGroups = [
//   { id: 1, name: "SU0207 - Industry Readiness", members: 42, lastMessage: "Assignment due tomorrow", time: "2m ago", unread: 3 },
//   { id: 2, name: "General - SUxCG 714", members: 120, lastMessage: "Welcome everyone!", time: "1h ago", unread: 0 },
// ];

const GroupCard = ({ group, onClick }) => (
  <div
    onClick={() => onClick(group)}
    className="flex items-center gap-4 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#3a3a3a] hover:bg-[#202020] rounded-xl px-5 py-4 cursor-pointer transition-all"
  >
    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
      <Users size={18} className="text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-white truncate">{group.name}</p>
      <p className="text-xs text-gray-400 mt-0.5 truncate">{group.lastMessage}</p>
    </div>
    <div className="flex flex-col items-end gap-1 shrink-0">
      <span className="text-xs text-gray-500">{group.time}</span>
      {group.unread > 0 && (
        <span className="text-[10px] font-bold bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center">
          {group.unread}
        </span>
      )}
    </div>
  </div>
);

const ChatWindow = ({ group, onClose }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, sender: "Ankita", text: "Welcome to the group!", time: "10:00 AM", self: false },
    { id: 2, sender: "You", text: "Thank you!", time: "10:01 AM", self: true },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([
      ...messages,
      {
        id: Date.now(),
        sender: "You",
        text: message.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        self: true,
      },
    ]);
    setMessage("");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl w-full max-w-lg flex flex-col h-[520px]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Users size={15} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{group.name}</p>
              <p className="text-xs text-gray-400">{group.members} members</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.self ? "items-end" : "items-start"}`}
            >
              {!msg.self && (
                <span className="text-[10px] text-gray-500 mb-1">{msg.sender}</span>
              )}
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.self
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : "bg-[#252525] text-white rounded-tl-sm"
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-gray-500 mt-1">{msg.time}</span>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-[#2a2a2a] flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-[#252525] border border-[#333] text-sm text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white text-sm font-medium transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Chat() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState(null);

  const filtered = mockGroups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white">Chat Groups</h1>
          <p className="text-sm text-gray-400 mt-1">
            Groups assigned to you and universal groups.
          </p>
        </div>

        {/* Search - only show if groups exist */}
        {mockGroups.length > 0 && (
          <div className="relative mb-5">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search groups..."
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-sm text-white rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-600"
            />
          </div>
        )}

        {/* Groups List or Empty State */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center">
              <MessageSquare size={28} className="text-gray-600" />
            </div>
            <p className="text-gray-300 font-medium text-sm">
              No groups assigned to you yet.
            </p>
            <p className="text-gray-600 text-xs max-w-xs">
              When your mentor or admin adds you to a group, it will appear here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((group) => (
              <GroupCard key={group.id} group={group} onClick={setActiveGroup} />
            ))}
          </div>
        )}
      </div>

      {/* Chat Window Modal */}
      {activeGroup && (
        <ChatWindow group={activeGroup} onClose={() => setActiveGroup(null)} />
      )}
    </div>
  );
}