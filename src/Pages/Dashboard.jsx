import React, { useState } from "react";
import {
  ClipboardList,
  MessageSquare,
  UserCheck,
  Gift,
  Calendar,
  Briefcase,
  Users,
  X,
} from "lucide-react";
import FeedbackModal from "../Components/Feedback";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleOpen = (candidate) => setSelectedCandidate(candidate);
  const handleClose = () => {
    setSelectedCandidate(null);
    setFeedback("");
  };
  const handleSubmit = () => {
    alert(`Feedback submitted for ${selectedCandidate.name}: ${feedback}`);
    handleClose();
  };

  // 4 arrays for 4 sections
  const profilePending = [
    { name: "Rajesh Kumar", position: "Senior Software Engineer" },
    { name: "Priya Singh", position: "Product Manager" },
  ];
  const interviewPending = [
    { name: "Amit Shah", position: "Backend Developer" },
    { name: "Neha Gupta", position: "Frontend Developer" },
  ];
  const joiningPending = [
    { name: "Sneha Gupta", position: "Backend Developer" },
    { name: "Vikram Reddy", position: "Senior Software Engineer" },
  ];
  const offerPending = [
    { name: "Vikram Reddy", position: "Senior Software Engineer" },
    { name: "Anjali Mehta", position: "Product Manager" },
  ];

  const sections = [
    {
      title: "Profile Feedback Pending",
      color: "yellow",
      icon: ClipboardList,
      candidates: profilePending,
    },
    {
      title: "Interview Feedback Pending",
      color: "purple",
      icon: MessageSquare,
      candidates: interviewPending,
    },
    {
      title: "Joining Pending",
      color: "blue",
      icon: UserCheck,
      candidates: joiningPending,
    },
    {
      title: "Offer Pending",
      color: "green",
      icon: Gift,
      candidates: offerPending,
    },
  ];
  const navigate=useNavigate();

  return (
    
    <div className="p-6 bg-gray-50 min-h-screen text-gray-800">
      {/* Active Positions */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="w-6 h-6 text-blue-600" />
          <h2 className="font-semibold text-gray-800 text-2xl">
            Active Positions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-5 bg-blue-50 rounded-2xl shadow-sm flex justify-between items-center hover:shadow-md transition" onClick={() => navigate("/positions/1")}>
            <div>
              <h4 className="font-semibold text-lg text-gray-800">
                Senior Software Engineer
              </h4>
              <p className="text-sm text-gray-500 mt-1">15/25 Submissions</p>
            </div>
            <div className="text-right">
              <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">
                High
              </span>
              <p className="text-blue-700 text-sm mt-1 font-medium">
                15-20 LPA
              </p>
            </div>
          </div>

          <div className="p-5 bg-blue-50 rounded-2xl shadow-sm flex justify-between items-center hover:shadow-md transition" onClick={() => navigate("/positions/2")}>
            <div>
              <h4 className="font-semibold text-lg text-gray-800">
                Product Manager
              </h4>
              <p className="text-sm text-gray-500 mt-1">8/20 Submissions</p>
            </div>
            <div className="text-right">
              <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
                Medium
              </span>
              <p className="text-blue-700 text-sm mt-1 font-medium">
                25-30 LPA
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Sections */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {sections.map((section, i) => {
          const Icon = section.icon;
          return (
            <div
              key={i}
              className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon className={`w-5 h-5 text-${section.color}-600`} />
                <h3 className="font-semibold text-xl text-gray-800">
                  {section.title}
                </h3>
                <span
                  className={`ml-auto bg-${section.color}-100 text-${section.color}-700 text-xs px-2 py-0.5 rounded-full`}
                >
                  {section.candidates.length}
                </span>
              </div>

              <div className="space-y-2">
                {section.candidates.map((c, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleOpen(c)}
                    className={`p-3 bg-${section.color}-50 rounded-lg cursor-pointer hover:bg-${section.color}-100 transition`}
                  >
                    <p className="text-sm font-medium text-gray-800">
                      {c.name}
                    </p>
                    <p className="text-xs text-gray-500">{c.position}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        candidate={selectedCandidate}
        feedback={feedback}
        setFeedback={setFeedback}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
      {/* Interviews Scheduled This Week */}
      <div className="bg-white rounded-2xl shadow-sm p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-xl text-gray-800">
            Interviews Scheduled This Week
          </h3>
        </div>

        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2">Candidate</th>
              <th className="p-2">Position</th>
              <th className="p-2">Time</th>
              <th className="p-2">Last Follow-up</th>
              <th className="p-2">Next Follow-up</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t hover:bg-gray-50 transition">
              <td className="p-2">John Doe</td>
              <td className="p-2">Frontend Developer</td>
              <td className="p-2">2024-07-19 10:00</td>
              <td className="p-2">2024-07-18</td>
              <td className="p-2">2024-07-19</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Offered Candidates This Week */}
      <div className="bg-white rounded-2xl shadow-sm p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Gift className="w-5 h-5 text-green-600" />
          <h3 className="font-semibold text-xl text-gray-800">
            Offered Candidates This Week
          </h3>
        </div>

        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2">Candidate</th>
              <th className="p-2">Position</th>
              <th className="p-2">Offer Date</th>
              <th className="p-2">Status</th>
              <th className="p-2">Resignation</th>
              <th className="p-2">Joining</th>
              <th className="p-2">CTC</th>
              <th className="p-2">Follow-up</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t hover:bg-gray-50 transition">
              <td className="p-2">Sneha Gupta</td>
              <td className="p-2">Backend Dev</td>
              <td className="p-2">July 14</td>
              <td className="p-2">
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                  Accepted
                </span>
              </td>
              <td className="p-2">July 16</td>
              <td className="p-2">Aug 15</td>
              <td className="p-2 font-medium">₹16,50,000</td>
              <td className="p-2 text-gray-600 text-xs">July 13–20</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Candidate Synopsis */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-xl text-gray-800">
            Candidate Synopsis
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          {[
            { label: "R1", count: 15 },
            { label: "R2", count: 8 },
            { label: "R3", count: 3 },
            { label: "R4", count: 12 },
            { label: "R5", count: 5 },
            { label: "F2F", count: 6 },
            { label: "OFFERED", count: 4 },
            { label: "Accepted", count: 3 },
            { label: "Resigned", count: 2 },
            { label: "Joined", count: 1 },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-blue-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <p className="text-3xl font-semibold text-blue-700">
                {item.count}
              </p>
              <p className="text-sm text-gray-600 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
