import { useState } from "react";

const FilterBar = ({ onFilterChange }) => {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleFilterClick("all")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              activeFilter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleFilterClick("completed")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              activeFilter === "completed"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => handleFilterClick("pending")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              activeFilter === "pending"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Pending
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
