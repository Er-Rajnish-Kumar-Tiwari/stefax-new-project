import React, { useState } from "react";
import { Search, Filter, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import FilterBar from "../Components/Filter";

const Submission = () => {
  const submissions = [
    {
      role: "Senior React Developer",
      candidatesCount: 2,
      bgColor: "bg-blue-50",
      candidates: [
        {
          name: "John Smith",
          location: "Bangalore",
          status: "Scheduled",
          statusColor: "bg-blue-100 text-blue-600",
          recruiter: "Sarah Johnson",
          resume: "#",
          notice: "30 days",
          currentCTC: "12 LPA",
          budget: "15-18 LPA",
          history: ["Submitted: 2025-01-18", "Interview: 2025-01-25 10:00 AM"],
        },
        {
          name: "Emily Davis",
          location: "Mumbai",
          status: "Profile Shared",
          statusColor: "bg-indigo-100 text-indigo-600",
          recruiter: "David Chen",
          resume: "#",
          notice: "45 days",
          currentCTC: "14 LPA",
          budget: "15-18 LPA",
          history: ["Submitted: 2025-01-18"],
        },
      ],
    },
    {
      role: "Backend Developer",
      candidatesCount: 2,
      bgColor: "bg-blue-50",
      candidates: [
        {
          name: "Raj Kumar",
          location: "Delhi",
          status: "R2 Feedback",
          statusColor: "bg-purple-100 text-purple-600",
          recruiter: "Sarah Johnson",
          resume: "#",
          notice: "60 days",
          currentCTC: "18 LPA",
          budget: "20-25 LPA",
          history: ["Submitted: 2025-01-10", "R1: 2025-01-20"],
        },
        {
          name: "Priya Sharma",
          location: "Pune",
          status: "Offered",
          statusColor: "bg-green-100 text-green-700",
          recruiter: "David Chen",
          resume: "#",
          notice: "30 days",
          currentCTC: "16 LPA",
          budget: "20-25 LPA",
          history: ["Submitted: 2025-01-05", "Offered: 2025-01-22"],
        },
      ],
    },
  ];

  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-wrap items-center justify-between mt-6 mb-4 bg-white p-4 rounded-lg shadow-sm relative">
        {/* Search Input */}
        <div className="flex items-center gap-2 w-full md:w-1/3 relative z-10">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search positions by title, or location..."
            className="flex-1 border-none outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 mt-3 md:mt-0 relative z-10">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 border px-3 py-2 text-sm rounded-lg hover:bg-gray-100"
          >
            <Filter className="w-4 h-4" />
            Filters
            {dropdownOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Dropdown full width below search */}
        {dropdownOpen && (
          <div className="relative w-full mt-2 top-full z-10">
            <FilterBar />
          </div>
        )}
      </div>
      {/* Submissions Section */}
      <div className="space-y-6">
        {submissions.map((group, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border border-gray-100"
          >
            {/* Role Header */}
            <div
              className={`flex justify-between items-center p-3 rounded-t-md border-b ${group.bgColor}`}
            >
              <h3 className="font-medium text-gray-800">{group.role}</h3>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                {group.candidatesCount} Candidates
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                  <tr>
                    <th className="text-left py-3 px-4">Candidate</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Recruiter</th>
                    <th className="text-left py-3 px-4">Resume</th>
                    <th className="text-left py-3 px-4">Notice Period</th>
                    <th className="text-left py-3 px-4">Current CTC</th>
                    <th className="text-left py-3 px-4">CTC Budget</th>
                    <th className="text-left py-3 px-4">History</th>
                  </tr>
                </thead>
                <tbody>
                  {group.candidates.map((c, i) => (
                    <tr key={i} className="border-t hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-800">
                            {c.name}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {c.location}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium ${c.statusColor}`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{c.recruiter}</td>
                      <td className="py-3 px-4">
                        <a
                          href={c.resume}
                          className="text-blue-600 hover:underline"
                        >
                          View Resume
                        </a>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{c.notice}</td>
                      <td className="py-3 px-4 text-gray-700">
                        {c.currentCTC}
                      </td>
                      <td className="py-3 px-4 text-gray-700">{c.budget}</td>
                      <td className="py-3 px-4 text-gray-600">
                        {c.history.map((h, j) => (
                          <div key={j} className="text-xs">
                            {h}
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Submission;
