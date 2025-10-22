import React from "react";
import {
  ClipboardList,
  MessageSquare,
  UserCheck,
  Gift,
  Calendar,
  Briefcase,
  Users,
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-screen text-gray-800">
      {/* Active Positions */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-700 text-xl">Active Positions</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 bg-blue-50 rounded-lg shadow flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-lg">Senior Software Engineer</h4>
              <p className="text-sm text-gray-500">15/25 Submissions</p>
            </div>
            <div className="text-right">
              <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full">
                High
              </span>
              <p className="text-blue-600 text-sm mt-1">15-20 LPA</p>
            </div>
          </div>

          <div className="p-3 bg-blue-50 rounded-lg shadow flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-lg">Product Manager</h4>
              <p className="text-sm text-gray-500">8/20 Submissions</p>
            </div>
            <div className="text-right">
              <span className="bg-yellow-100 text-yellow-600 text-[10px] px-2 py-0.5 rounded-full">
                Medium
              </span>
              <p className="text-blue-600 text-sm mt-1">25-30 LPA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
        {/* Profile Feedback Pending */}
        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-1 mb-1.5">
            <ClipboardList className="w-4 h-4 text-yellow-600" />
            <h3 className="font-semibold text-xl">Profile Feedback Pending</h3>
          </div>
          <div className="space-y-1.5">
            <div className="p-2 bg-yellow-50 rounded">
              <p className="text-sm font-medium">Rajesh Kumar</p>
              <p className="text-sm text-gray-500">Senior Software Engineer</p>
              <p className="text-sm text-orange-600">Waiting 3 days</p>
            </div>
            <div className="p-2 bg-yellow-50 rounded">
              <p className="text-sm font-medium">Priya Singh</p>
              <p className="text-sm text-gray-500">Product Manager</p>
              <p className="text-sm text-orange-600">Waiting 5 days</p>
            </div>
          </div>
        </div>

        {/* Interview Feedback Pending */}
        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-1 mb-1.5">
            <MessageSquare className="w-4 h-4 text-purple-600" />
            <h3 className="font-semibold text-xl">Interview Feedback Pending</h3>
          </div>
          <div className="space-y-1.5">
            <div className="p-2 bg-purple-50 rounded">
              <p className="text-sm font-medium">Amit Shah</p>
              <p className="text-sm text-gray-500">Backend Developer</p>
              <p className="text-sm text-gray-500">R2 | 2024-07-16</p>
            </div>
            <div className="p-2 bg-purple-50 rounded">
              <p className="text-sm font-medium">Neha Gupta</p>
              <p className="text-sm text-gray-500">Frontend Developer</p>
              <p className="text-sm text-gray-500">R2 | 2024-07-17</p>
            </div>
          </div>
        </div>

        {/* Joining Pending */}
        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-1 mb-1.5">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-xl">Joining Pending</h3>
          </div>
          <div className="space-y-1.5">
            <div className="p-2 bg-blue-50 rounded">
              <p className="text-sm font-medium">Sneha Gupta</p>
              <p className="text-sm text-gray-500">Backend Dev</p>
              <p className="text-sm text-blue-600">Joining Aug 15 (25 days)</p>
            </div>
            <div className="p-2 bg-blue-50 rounded">
              <p className="text-sm font-medium">Vikram Reddy</p>
              <p className="text-sm text-gray-500">Senior Software Engineer</p>
              <p className="text-sm text-blue-600">Joining Aug 20 (30 days)</p>
            </div>
          </div>
        </div>

        {/* Offer Pending */}
        <div className="bg-white p-3 rounded-lg shadow">
          <div className="flex items-center gap-1 mb-1.5">
            <Gift className="w-4 h-4 text-green-600" />
            <h3 className="font-semibold text-xl">Offer Pending</h3>
          </div>
          <div className="space-y-1.5">
            <div className="p-2 bg-green-50 rounded">
              <p className="text-sm font-medium">Vikram Reddy</p>
              <p className="text-sm text-gray-500">Senior Software Engineer</p>
              <p className="text-sm text-green-600">Waiting 7 days</p>
            </div>
            <div className="p-2 bg-green-50 rounded">
              <p className="text-sm font-medium">Anjali Mehta</p>
              <p className="text-sm text-gray-500">Product Manager</p>
              <p className="text-sm text-green-600">Waiting 2 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interviews Scheduled This Week */}
      <div className="bg-white rounded-lg shadow p-3 mb-5">
        <div className="flex items-center gap-1 mb-2">
          <Calendar className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-xl">Interviews Scheduled This Week</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-1.5">Candidate</th>
              <th className="p-1.5">Position</th>
              <th className="p-1.5">Time</th>
              <th className="p-1.5">Last Follow-up</th>
              <th className="p-1.5">Next Follow-up</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-1.5">John Doe</td>
              <td className="p-1.5">Frontend Developer</td>
              <td className="p-1.5">2024-07-19 10:00</td>
              <td className="p-1.5">2024-07-18</td>
              <td className="p-1.5">2024-07-19</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Offered Candidates This Week */}
      <div className="bg-white rounded-lg shadow p-3 mb-5">
        <div className="flex items-center gap-1 mb-2">
          <Gift className="w-4 h-4 text-green-600" />
          <h3 className="font-semibold text-xl">Offered Candidates This Week</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-1.5">Candidate</th>
              <th className="p-1.5">Position</th>
              <th className="p-1.5">Offer Date</th>
              <th className="p-1.5">Status</th>
              <th className="p-1.5">Resignation</th>
              <th className="p-1.5">Joining</th>
              <th className="p-1.5">CTC</th>
              <th className="p-1.5">Follow-up</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-1.5">Sneha Gupta</td>
              <td className="p-1.5">Backend Dev</td>
              <td className="p-1.5">July 14</td>
              <td className="p-1.5 text-green-600 font-medium">Accepted</td>
              <td className="p-1.5">July 16</td>
              <td className="p-1.5">Aug 15</td>
              <td className="p-1.5">₹16,50,000</td>
              <td className="p-1.5">July 15–20</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Candidate Synopsis */}
      <div className="bg-white rounded-lg shadow p-3">
        <div className="flex items-center gap-1 mb-2">
          <Users className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-xl">Candidate Synopsis</h3>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2 text-center">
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
              className="bg-blue-50 p-2 rounded-md shadow-sm"
            >
              <p className="text-3xl text-blue-600  font-semibold">{item.count}</p>
              <p className="text-[11px] text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
