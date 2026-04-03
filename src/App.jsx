import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import StudentDashboard from "./pages/studentDashboard";
import Calendar from "./components/Calendar";
import ApplyForLeave from "./components/ApplyLeave";
import Attendance from "./components/Attendence";
import Profile from "./components/Profile";
import SemesterAttendance from "./components/SemesterAttendence";
import Chat from "./components/Chat";
import FeedbackPage from "./components/Feedback";
import WeeklyFeedbackPage from "./components/WeeklyFeedback";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/calendar" element={<Calendar />} />
      <Route path="/student/applyforleave" element={<ApplyForLeave />} />
      <Route path="/student/attendance" element={<Attendance />} />
      <Route path="/student/profile" element={<Profile />} />
      <Route path="/student/semesterattendance" element={<SemesterAttendance />} />
      <Route path="/student/chat" element={<Chat />} />
      <Route path="/student/feedback" element={<WeeklyFeedbackPage />} />
    </Routes>
  );
}

export default App;