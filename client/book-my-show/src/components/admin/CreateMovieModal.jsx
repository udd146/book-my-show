import React, { useEffect, useState } from "react";

const CreateMovieModal = ({ closeModal, onSave ,isEdit,data}) => {
  const [movieData, setMovieData] = useState({
    title: "",
    description: "",
    rating: "",
    genre: "",
    releaseDate: "",
    language: "",
    duration: "",
    posterPath: "",
  });
useEffect(()=>{
  if(isEdit)
  {
    console.log(data,"data") 
    setMovieData(data)
  }
},[])

  const handleChange = (e) => {
    const { name, value } = e.target;

    setMovieData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(movieData);

    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            Create Movie
          </h2>

          <button
            onClick={closeModal}
            className="text-2xl font-bold text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-5"
        >
          {/* Title */}
          <div>
            <label className="font-semibold">Movie Title</label>

            <input
              type="text"
              name="title"
              value={movieData.title}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="font-semibold">Rating</label>

            <input
              type="text"
              name="rating"
              value={movieData.rating}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          {/* Genre */}
          <div>
            <label className="font-semibold">Genre</label>

            <select
              name="genre"
              value={movieData.genre}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            >
              <option value="">Select Genre</option>
              <option>Action</option>
              <option>Comedy</option>
              <option>Drama</option>
              <option>Romance</option>
              <option>Sci-Fi</option>
              <option>Thriller</option>
              <option>Horror</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="font-semibold">Language</label>

            <select
              name="language"
              value={movieData.language}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            >
              <option value="">Select Language</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Tamil</option>
              <option>Telugu</option>
              <option>Kannada</option>
              <option>Malayalam</option>
            </select>
          </div>

          {/* Release Date */}
          <div>
            <label className="font-semibold">Release Date</label>

            <input
              type="date"
              name="releaseDate"
              value={movieData.releaseDate}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="font-semibold">Duration</label>

            <input
              type="text"
              name="duration"
              placeholder="2h 30m"
              value={movieData.duration}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          {/* Poster */}
          <div className="col-span-2">
            <label className="font-semibold">Poster URL</label>

            <input
              type="text"
              name="posterPath"
              value={movieData.posterPath}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="font-semibold">Description</label>

            <textarea
              rows={4}
              name="description"
              value={movieData.description}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="col-span-2 flex justify-end gap-3 mt-4">

            <button
              type="button"
              onClick={closeModal}
              className="px-5 py-2 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 bg-[rgb(247,68,98)] text-white rounded-lg hover:opacity-90"
            >
              {isEdit ? "Update Movie" : "Create Movie"}
            </button>

          </div>
        </form>

      </div>

    </div>
  );
};

export default CreateMovieModal;