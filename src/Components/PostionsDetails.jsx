import React from "react";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Calendar,
  User,
  Users,
  Building2,
  Layers,
  FileText,
  IndianRupee,
  Video,
  GraduationCap,
  Info,
} from "lucide-react";

const PositionDetails = () => {
  const position = {
    title: "Senior Software Engineer",
    location: "Bangalore",
    experience: "4-6 years",
    type: "Hybrid",
    ctc: "15-20 LPA",
    status: "Active",
    education: "B.Tech/M.Tech in Computer Science",
    reportees: 2,
    deadline: "2025-08-15",
    rounds: 4,
    interviewer: "Sarah Johnson",
    spoc: "Priya Sharma",
    companies: ["Google", "Microsoft", "Amazon"],
    roleType: "New",
    interviewMode: "Video Call",
    industry: "Technology, SaaS",
    ctcStructure: "80% Fixed + 15% Variable + 5% ESOPs",
    diversity: "Gender Diverse",
    applied: [
      {
        name: "Jane Doe",
        email: "jane.doe@email.com",
        status: "Internal Screening",
        ctc: "₹12.0 LPA",
        expected: "₹18.0 LPA",
        notice: "60 days",
      },
      {
        name: "Amit Patel",
        email: "amit.patel@email.com",
        status: "R1 Scheduled",
        ctc: "₹14.0 LPA",
        expected: "₹19.0 LPA",
        notice: "30 days",
      },
      {
        name: "Sarah Wilson",
        email: "sarah.wilson@email.com",
        status: "Profile Shared",
        ctc: "₹13.5 LPA",
        expected: "₹17.0 LPA",
        notice: "45 days",
      },
    ],
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="flex items-center text-sm text-gray-600 mb-6 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Positions
      </button>

      {/* Header Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          {position.title}
        </h2>
        <div className="flex items-center text-gray-600 text-sm gap-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {position.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" /> {position.experience}
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-4 h-4" /> {position.type}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
            {position.status}
          </span>
          <span className="bg-red-100 text-red-600 text-xs font-medium px-3 py-1 rounded-full">
            High Priority
          </span>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-2 gap-5">
        {/* Position Details */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-600" /> Position Details
          </h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>
              <Calendar className="w-4 h-4 inline mr-2 text-gray-500" />
              Deadline: <span className="font-medium">{position.deadline}</span>
            </li>
            <li>
              <User className="w-4 h-4 inline mr-2 text-gray-500" />
              SPOC: <span className="font-medium">{position.spoc}</span>
            </li>
            <li>
              <Users className="w-4 h-4 inline mr-2 text-gray-500" />
              Reportees: {position.reportees}
            </li>
            <li>
              <GraduationCap className="w-4 h-4 inline mr-2 text-gray-500" />
              Education: {position.education}
            </li>
            <li>
              <IndianRupee className="w-4 h-4 inline mr-2 text-gray-500" />
              CTC Budget: {position.ctc}
            </li>
            <li>
              <FileText className="w-4 h-4 inline mr-2 text-gray-500" />
              Interview Rounds: {position.rounds}
            </li>
            <li>
              <User className="w-4 h-4 inline mr-2 text-gray-500" />
              Interviewer: {position.interviewer}
            </li>
          </ul>
        </div>

        {/* Role Description */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" /> Role Description
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            We are looking for a Senior Software Engineer to join our dynamic
            team. The ideal candidate will have strong experience in full-stack
            development, excellent problem-solving skills, and the ability to
            mentor junior developers.
          </p>
        </div>

        {/* Industry & Companies */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" /> Preferred Industry
          </h3>
          <p className="text-sm text-gray-700">{position.industry}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" /> Preferred Companies
          </h3>
          <p className="text-sm text-gray-700">
            {position.companies.join(", ")}
          </p>
        </div>

        {/* Additional Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-600" /> Additional Info
          </h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>CTC Structure: {position.ctcStructure}</li>
            <li>Role Type: {position.roleType}</li>
            <li>Diversity Preference: {position.diversity}</li>
            <li>
              <Video className="w-4 h-4 inline mr-2 text-gray-500" />
              Interview Mode: {position.interviewMode}
            </li>
          </ul>
        </div>

        {/* Applied Candidates */}
        <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" /> Applied Candidates (
            {position.applied.length})
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-gray-100">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Current CTC</th>
                  <th className="px-3 py-2">Expected CTC</th>
                  <th className="px-3 py-2">Notice Period</th>
                </tr>
              </thead>
              <tbody>
                {position.applied.map((c, i) => (
                  <tr
                    key={i}
                    className="border-t hover:bg-gray-50 transition duration-100"
                  >
                    <td className="px-3 py-2 font-medium text-gray-800">
                      {c.name}
                    </td>
                    <td className="px-3 py-2 text-gray-600">{c.email}</td>
                    <td className="px-3 py-2">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        {c.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">{c.ctc}</td>
                    <td className="px-3 py-2">{c.expected}</td>
                    <td className="px-3 py-2">{c.notice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PositionDetails;
