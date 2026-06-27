import React, { useEffect, useState } from "react";
import { createMovie, deleteMovie, getAllMovies, updateMovie } from "../../calls/movieCall";
import CreateMovieModal from "./CreateMovieModal";
import Notification from "../../utility/Notification";
import ConfirmationModal from "../ConfirmationModal";

const MovieList = () => {
  const [movie, setMovie] = useState([]);
  const [movieData, setMovieData] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });
  useEffect(() => {
    getMovie();
  }, []);

  const getMovie = async () => {
    const response = await getAllMovies();
    setMovie(response.data);
  };

  const saveMovie = async (movieData) => {
    //create movie

    if (!isEdit) {
      try {
        const response = await createMovie(movieData);
        if (!response.success) {
          setNotification({
            show: true,
            message: response.message,
            success: false,
          });
        } else {
          setNotification({
            show: true,
            message: response.message,
            success: true,
          });
          getMovie();
        }
      } catch (e) {
        console.log(e);
      }
    }
    //update movie
    else {
      try {
        const response = await updateMovie(movieData);
        if (!response.success) {
          setNotification({
            show: true,
            message: response.message,
            success: false,
          });
        } else {
          setNotification({
            show: true,
            message: response.message,
            success: true,
          });
          getMovie();
        }
      } catch (e) {
        console.log(e);
      }
    }
  };

  const AddMovie = (type, item) => {
    if (type == "New") setIsEdit(false);
    else {
      setIsEdit(true);
      setMovieData(item);
    }

    setOpenModal(true);
  };
  const handleDeleteMovie = async () => {
    console.log(selectedMovieId)
    try {
      const response = await deleteMovie(selectedMovieId);
      
      if (!response.success) {
        setNotification({
          show: true,
          message: response.message,
          success: false,
        });
      } else {
        setNotification({
          show: true,
          message: response.message,
          success: true,
        });
        getMovie();
      }
    } catch (e) {
      console.log(e);
    }
  
    setShowDeleteModal(false);
    setSelectedMovieId(null);
  
    // Refresh movie list
 
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Movie List</h2>

        <button
          className="bg-[rgb(247,68,98)] text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition"
          onClick={() => AddMovie("New")}
        >
          + Create Movie
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full">
          <thead className="bg-[rgb(247,68,98)] text-white">
            <tr>
              <th className="px-4 py-3 text-left">Poster</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Genre</th>
              <th className="px-4 py-3 text-left">Language</th>
              <th className="px-4 py-3 text-left">Duration</th>
              <th className="px-4 py-3 text-left">Rating</th>
              <th className="px-4 py-3 text-left">Release Date</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {movie.length > 0 ? (
              movie.map((item) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-pink-50 transition"
                >
                  {/* Poster */}
                  <td className="px-4 py-3">
                    <img
                      src={item.posterPath}
                      alt={item.title}
                      className="w-16 h-24 object-cover rounded-md shadow"
                    />
                  </td>

                  {/* Title */}
                  <td className="px-4 py-3 font-semibold">{item.title}</td>

                  {/* Genre */}
                  <td className="px-4 py-3">{item.genre}</td>

                  {/* Language */}
                  <td className="px-4 py-3">{item.language}</td>

                  {/* Duration */}
                  <td className="px-4 py-3">{item.duration}</td>

                  {/* Rating */}
                  <td className="px-4 py-3">⭐ {item.rating}</td>

                  {/* Release Date */}
                  <td className="px-4 py-3">
                    {new Date(item.releaseDate).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md"
                        onClick={() => AddMovie("Edit", item)}
                      >
                        Edit
                      </button>

                      <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
                      onClick={() => {
                        setSelectedMovieId(item._id);
                        setShowDeleteModal(true);
                      }}
                    
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-8 text-gray-500">
                  No Movies Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {openModal && (
        <CreateMovieModal
          closeModal={() => setOpenModal(false)}
          onSave={saveMovie}
          isEdit={isEdit}
          data={movieData}
        />
      )}
      {showDeleteModal && (
        <ConfirmationModal
          title="Delete Movie"
          message="Are you sure you want to delete this movie? This action cannot be undone."
          onCancel={() => {
            setShowDeleteModal(false);
            setSelectedMovieId(null);
          }}
          onConfirm={handleDeleteMovie}
        />
      )}

      <Notification
        show={notification.show}
        message={notification.message}
        success={notification.success}
        onClose={() =>
          setNotification((prev) => ({
            ...prev,
            show: false,
          }))
        }
      />
    </div>
  );
};

export default MovieList;
