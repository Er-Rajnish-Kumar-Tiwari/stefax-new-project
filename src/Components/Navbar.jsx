import React from "react";

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = ["Dashboard", "Positions", "Submissions"];

  return (
    <div className="bg-white shadow-sm border-b ">
      {/* 🔹 Top heading */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-4 px-40 py-4">
        Client Dashboard
      </h1>

      {/* 🔹 Tabs row */}
      <div className="flex justify-start space-x-12 text-md font-medium text-gray-600 px-40">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 ${
              activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
