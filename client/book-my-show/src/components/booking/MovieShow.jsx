import React from "react";
import {
  CalendarDays,
  Clock,
  Film,
  Star,
  MapPin,
  Ticket,
} from "lucide-react";

const MovieShow = ({ show }) => {
  if (!show || show.length == 0) return null;
  
  const movie = show.movie;

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">

      <div className="flex flex-col md:flex-row justify-between gap-6">

        {/* Left Section */}
        <div className="flex gap-5">

          <img
            src={movie.posterPath}
            alt={movie.title}
            className="w-28 h-40 object-cover rounded-lg shadow"
          />

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              {movie.title}
            </h1>

            <div className="flex items-center gap-2 mt-2">
              <Star
                size={18}
                className="text-yellow-400 fill-yellow-400"
              />

              <span className="font-semibold text-gray-700">
                {movie.rating}/10
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">

              <div className="flex items-center gap-2 text-gray-600">
                <Film size={18} />
                <span>{movie.genre}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={18} />
                <span>{movie.duration}</span>
              </div>

            </div>

            <div className="flex flex-wrap gap-5 mt-5">

              <div className="flex items-center gap-2 text-gray-600">
                <CalendarDays size={18} />
                <span>
                  {new Date(show.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={18} />
                <span>{show.time}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={18} />
                <span>{show.theatre.title}</span>
              </div>

            </div>

          </div>

        </div>

        {/* Right Section */}

        <div className="flex flex-col justify-center items-end">

          <div className="flex items-center gap-2 text-red-600">
            <Ticket size={22} />

            <span className="text-2xl font-bold">
              ₹{show.ticketPrice}
            </span>
          </div>

          <span className="text-gray-500 text-sm mt-1">
            Per Seat
          </span>

        </div>

      </div>

    </div>
  );
};

export default MovieShow;