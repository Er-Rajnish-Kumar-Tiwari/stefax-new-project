import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const tabs = [
    { name: "Dashboard", path: "/" },
    { name: "Positions", path: "/positions" },
    { name: "Submissions", path: "/submissions" },
  ];

  return (
    <div className="bg-white shadow-sm border-b">
      {/* 🔹 Top heading */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-4 px-40 py-4">
        Client Dashboard
      </h1>

      {/* 🔹 Tabs row */}
      <div className="flex justify-start space-x-12 text-md font-medium text-gray-600 px-40">
        {tabs.map((tab) => (
          <Link
            key={tab.name}
            to={tab.path}
            className={`pb-2 ${
              currentPath === tab.path
                ? "text-blue-600 border-b-2 border-blue-600"
                : "hover:text-blue-600"
            }`}
          >
            {tab.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
