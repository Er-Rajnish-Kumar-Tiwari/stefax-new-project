import React from "react";
import { Search, Filter, MapPin } from "lucide-react";

const Positions = () => {
  const positions = [
    {
      title: "Senior Software Engineer",
      spoc: "Priya Sharma",
      priority: "High",
      progress: "15/25",
      ctc: "15-20 LPA",
      location: "Bangalore",
      exp: "4-6 years • Hybrid",
      daysSince: "Active",
      daysColor: "bg-green-100 text-green-700",
      priorityColor: "bg-red-100 text-red-600",
    },
    {
      title: "Product Manager",
      spoc: "Rahul Kumar",
      priority: "Medium",
      progress: "8/20",
      ctc: "25-30 LPA",
      location: "Mumbai",
      exp: "5-8 years • Remote",
      daysSince: "9 days",
      daysColor: "bg-orange-100 text-orange-600",
      priorityColor: "bg-yellow-100 text-yellow-700",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Search and Buttons */}
      <div className="flex flex-wrap items-center justify-between mt-6 mb-4 bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center gap-2 w-full md:w-1/3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search positions by title, or location..."
            className="flex-1 border-none outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
        <div className="flex items-center gap-3 mt-3 md:mt-0">
          <button className="flex items-center gap-2 border px-3 py-2 text-sm rounded-lg hover:bg-gray-100">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="bg-blue-600 text-white px-3 py-2 text-sm rounded-lg hover:bg-blue-700">
            + Create Position
          </button>
        </div>
      </div>

      {/* Position List */}
      <div className="space-y-4">
        {positions.map((pos, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm p-5 border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Left Info */}
              <div>
                <p className="text-xs text-gray-500 uppercase">
                  Postion Details
                </p>
                <h3 className="text-base font-semibold text-gray-800 ">
                  {pos.title}
                </h3>
                <p className="text-sm text-gray-500">{pos.exp}</p>
              </div>

              {/* Middle Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                <div>
                  <p className="text-xs text-gray-500 uppercase">SPOC</p>
                  <p className="text-sm font-medium text-gray-800">
                    {pos.spoc}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Priority</p>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${pos.priorityColor}`}
                  >
                    {pos.priority}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Progress</p>
                  <p className="text-sm font-medium text-blue-600">
                    {pos.progress}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">
                    CTC & Location
                  </p>
                  <p className="text-sm font-medium text-gray-800">{pos.ctc}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-0.5">
                    <MapPin className="w-3 h-3 mr-1" />
                    {pos.location}
                  </div>
                </div>
              </div>

              {/* Right Tag */}
              <div className="flex flex-col items-center gap-2">
                <p className="text-xs text-gray-500 uppercase">Day Since </p>
                <p
                  className={`text-xs font-medium px-3 py-1 rounded-full ${pos.daysColor}`}
                >
                  {pos.daysSince}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Positions;
