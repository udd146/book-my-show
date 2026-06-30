import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  
  const navigate = useNavigate()
    return (
    <div className="w-64 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      {/* Movie Poster */}
      <img
        src={movie.posterPath}
        alt={movie.title}
        className="w-full h-96 object-cover"
      />

      {/* Movie Details */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 truncate">
          {movie.title}
        </h2>

        <div className="flex items-center justify-between mt-2">
          <span className="text-yellow-500 font-semibold">
            ⭐ {movie.rating}/10
          </span>

          <span className="text-sm text-gray-500">
            {movie.duration}
          </span>
        </div>

        <p className="text-sm text-gray-600 mt-2">
          {movie.genre} • {movie.language}
        </p>

        <p className="text-xs text-gray-400 mt-1">
          {new Date(movie.releaseDate).toLocaleDateString()}
        </p>

        <button className="w-full mt-4 bg-[rgb(247,68,98)] text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
        onClick={()=>navigate(`/booking/${movie._id}`)}
        >
          Book Tickets
        </button>
      </div>
    </div>
  );
};

export default MovieCard;