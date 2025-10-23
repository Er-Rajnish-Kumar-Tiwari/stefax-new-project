import React, { useState } from "react";

const FilterBar = () => {
  const [spoc, setSpoc] = useState("All SPOCs");
  const [position, setPosition] = useState("All Positions");
  const [ctc, setCtc] = useState("All CTC Ranges");

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-white rounded-lg shadow-sm">
      {/* SPOC Dropdown */}
      <div className="flex-1">
        <label className="block text-gray-600 mb-1">SPOC</label>
        <select
          value={spoc}
          onChange={(e) => setSpoc(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option>All SPOCS</option>
          <option>John Doe</option>
          <option>Jane Smith</option>
        </select>
      </div>

      {/* Position Dropdown */}
      <div className="flex-1">
        <label className="block text-gray-600 mb-1">Position Name</label>
        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option>All Positions</option>
          <option>Software Engineer</option>
          <option>Product Manager</option>
        </select>
      </div>

      {/* CTC Dropdown */}
      <div className="flex-1">
        <label className="block text-gray-600 mb-1">CTC Range</label>
        <select
          value={ctc}
          onChange={(e) => setCtc(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option>All CTC Ranges</option>
          <option>0-5 LPA</option>
          <option>5-10 LPA</option>
          <option>10-15 LPA</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
