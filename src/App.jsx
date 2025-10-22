import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Positions from "./Pages/Postion";
import Submissions from "./Pages/Submission";

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="py-6 px-40">
        {activeTab === "Dashboard" && <Dashboard />}
        {activeTab === "Positions" && <Positions />}
        {activeTab === "Submissions" && <Submissions />}
      </div>
    </div>
  );
}
