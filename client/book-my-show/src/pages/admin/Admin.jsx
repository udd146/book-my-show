import React, { useState } from "react";
 
import MovieList from "../../components/admin/MovieList";
import TheatreList from "../../components/admin/TheatreList";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("movies");

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-72 bg-white shadow-lg">
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b">
          <h1 className="text-3xl font-bold text-[rgb(247,68,98)]">
            BookMyShow Admin
          </h1>
        </div>

        {/* Menu */}
        <div className="p-4 space-y-3">
          <button
            onClick={() => setActiveTab("movies")}
            className={`w-full text-left px-5 py-3 rounded-lg font-semibold transition duration-300 ${
              activeTab === "movies"
                ? "bg-[rgb(247,68,98)] text-white"
                : "text-gray-700 hover:bg-pink-100"
            }`}
          >
            🎬 Movie List
          </button>

          <button
            onClick={() => setActiveTab("theatres")}
            className={`w-full text-left px-5 py-3 rounded-lg font-semibold transition duration-300 ${
              activeTab === "theatres"
                ? "bg-[rgb(247,68,98)] text-white"
                : "text-gray-700 hover:bg-pink-100"
            }`}
          >
            🎭 Theatre List
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {activeTab === "movies" && <MovieList />}
        {activeTab === "theatres" && <TheatreList />}
      </div>
    </div>
  );
};

export default Admin;