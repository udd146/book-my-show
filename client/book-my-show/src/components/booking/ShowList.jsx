import React from "react";
import { MapPin } from "lucide-react";

const ShowList = ({ theatres, onShowSelect }) => {
  if (!theatres || theatres.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 mt-6 text-center">
        <h2 className="text-xl font-semibold text-gray-700">
          No shows available for the selected date.
        </h2>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-5">
      {theatres.map((theatre) => (
        <div
          key={theatre._id}
          className="bg-white rounded-xl shadow-md border border-gray-200 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          {/* Theatre Details */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800">
              {theatre.title}
            </h2>

            <div className="flex items-center text-gray-500 mt-2">
              <MapPin size={16} className="mr-2" />
              {theatre.location}
            </div>
          </div>

          {/* Show Timings */}
          <div className="flex flex-wrap gap-4">
            {theatre.shows.map((show) => (
              <button
                key={show._id}
                onClick={() => onShowSelect(show)}
                className="w-24 h-16 border border-green-500 rounded-lg hover:bg-green-50 transition-all duration-200 flex flex-col items-center justify-center"
              >
                <span className="font-semibold text-green-600">
                  {show.time}
                </span>

                <span className="text-xs text-gray-500 mt-1">
                  ₹ {show.ticketPrice}
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShowList;