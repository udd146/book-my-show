import React, { useEffect, useState } from "react";

const CreateTheatreModal = ({ closeModal, onSave, isEdit, data }) => {
  const [theatreData, setTheatreData] = useState({
    title: "",
    location: "",
    email: "",
    totalScreens: "",
    posterpath:""
  
  });

  useEffect(() => {
    if (isEdit && data) {
      setTheatreData({
        ...data,
        totalScreens: data.totalScreens || "",
      });
    }
  }, [isEdit, data]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTheatreData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(theatreData);
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {isEdit ? "Update Theatre" : "Create Theatre"}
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
          {/* Theatre Name */}
          <div>
            <label className="font-semibold">Theatre Name</label>

            <input
              type="text"
              name="title"
              value={theatreData.title}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold">Email</label>

            <input
              type="email"
              name="email"
              value={theatreData.email}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
          </div>

        

          {/* Total Screens */}
          <div>
            <label className="font-semibold">Total Screens</label>

            <input
              type="number"
              name="totalScreens"
              min="1"
              value={theatreData.totalScreens}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
          </div>

          {/* Location */}
          <div className="col-span-2">
            <label className="font-semibold">Location</label>

            <input
              type="text"
              name="location"
              value={theatreData.location}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="font-semibold">Poster Path</label>

            <textarea
              rows={4}
              name="posterpath"
              value={theatreData.posterpath}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-pink-500"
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
              {isEdit ? "Update Theatre" : "Create Theatre"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTheatreModal;