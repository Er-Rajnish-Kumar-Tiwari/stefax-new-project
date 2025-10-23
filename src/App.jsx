import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Positions from "./Pages/Postion";
import Submissions from "./Pages/Submission";
import PositionDetails from "./Components/PostionsDetails";

export default function App() {
  return (
      <div className="min-h-screen bg-gray-50">
        {/* Navbar har page pe common hoga */}
        <Navbar />

        {/* Page Content */}
        <div className="py-6 px-40">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/positions" element={<Positions />} />
            <Route
              path="/positions/:id"
              element={<PositionDetails />}
            />
            <Route path="/submissions" element={<Submissions />} />
          </Routes>
        </div>
      </div>
  );
}
