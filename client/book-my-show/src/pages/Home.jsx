import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import MovieCard from "../components/MovieCard";
 
import { getAllMovies } from "../calls/movieCall";

const Home = () => {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    getMovie();
  }, []);

  const getMovie = async () => {
    const respone = await getAllMovies();
    setMovie(respone.data);
  };

  return (
    <>
      <Header />

      <div className="bg-gray-100 min-h-screen px-8 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Recommended Movies
        </h1>

        <div className="flex flex-wrap gap-8 justify-center">
          {movie?.map((item) => (
            <MovieCard key={item._id} movie={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;