import React from "react";
import {
  Star,
  Clock,
  CalendarDays,
  Languages,
  Film,
} from "lucide-react";

const MovieInfo = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl overflow-hidden shadow-xl">
      <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row gap-8">

        {/* Poster */}
        <div className="flex justify-center md:justify-start">
          <img
            src={movie.posterPath}
            alt={movie.title}
            className="w-64 h-96 object-cover rounded-xl shadow-2xl"
          />
        </div>

        {/* Movie Details */}
        <div className="flex-1 flex flex-col justify-center">

          <h1 className="text-4xl font-bold mb-4">
            {movie.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-5">
            <Star
              size={22}
              className="text-yellow-400 fill-yellow-400"
            />
            <span className="text-xl font-semibold">
              {movie.rating}/10
            </span>
          </div>

          {/* Movie Info Pills */}
          <div className="flex flex-wrap gap-3 mb-6">

            <div className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-full">
              <Film size={18} />
              <span>{movie.genre}</span>
            </div>

            <div className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-full">
              <Languages size={18} />
              <span>{movie.language}</span>
            </div>

            <div className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-full">
              <Clock size={18} />
              <span>{movie.duration}</span>
            </div>

            <div className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-full">
              <CalendarDays size={18} />
              <span>
                {new Date(movie.releaseDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

          </div>

          {/* Description */}
          <p className="text-gray-300 leading-7 max-w-4xl">
            {movie.description}
          </p>

          {/* Booking Badge */}
          <div className="mt-8">
            <span className="inline-block bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg font-semibold cursor-default shadow-lg">
              🎟 Book Your Tickets
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MovieInfo;