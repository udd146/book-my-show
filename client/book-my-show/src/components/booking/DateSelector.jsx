import React from "react";

const DateSelector = ({ selectedDate, onDateChange }) => {
  // Today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-xl shadow-md p-5 mt-6">
      <label className="block text-lg font-semibold text-gray-800 mb-2">
        Select Date
      </label>

      <input
        type="date"
        min={today}
        value={selectedDate}
        onChange={(e) => onDateChange(e.target.value)}
        className="w-60 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
      />
    </div>
  );
};

export default DateSelector;