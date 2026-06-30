import React, { useEffect, useState } from "react";
import { createShow, getShowsByTheatre } from "../../calls/showCall";
import Notification from "../../utility/Notification";

const ShowModal = ({
  closeModal,
  theatreId,
  movies = [],
  onSave,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [shows,setShows] = useState([])
  const [showData, setShowData] = useState({
    name: "",
    movie: "",
    date: "",
    time: "",
    ticketPrice: "",
    totalSeats: "",
  });
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(()=>{
   getShows()
  },[])

  const getShows = async ()=>{
  try
  {
    const respone = await getShowsByTheatre(theatreId)
    console.log(respone.data,"shows")
    setShows(respone.data)
  }
  catch(e)
  {
   console.log(e)
  }
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setShowData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // onSave(showData);
    try {
      const response = await createShow({ ...showData, theatre: theatreId });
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
        getShows()
      }
    } catch (e) {
      console.log(e);
    }

    setShowData({
      name: "",
      movie: "",
      date: "",
      time: "",
      ticketPrice: "",
      totalSeats: "",
    });

    setShowForm(false);
    setIsEdit(false);
  };

  const handleEdit = (item) => {
    setShowData({
      name: item.name,
      movie: item.movie?._id || item.movie,
      date: item.date,
      time: item.time,
      ticketPrice: item.ticketPrice,
      totalSeats: item.totalSeats,
    });

    setIsEdit(true);
    setShowForm(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-5xl p-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {showForm
              ? isEdit
                ? "Update Show"
                : "Create Show"
              : "Theatre Shows"}
          </h2>

          <button
            onClick={closeModal}
            className="text-2xl font-bold text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
        </div>

        {!showForm ? (
          <>
            <div className="flex justify-end mb-5">
              <button
                onClick={() => {
                  setShowData({
                    name: "",
                    movie: "",
                    date: "",
                    time: "",
                    ticketPrice: "",
                    totalSeats: "",
                  });

                  setIsEdit(false);
                  setShowForm(true);
                }}
                className="bg-[rgb(247,68,98)] text-white px-5 py-2 rounded-lg hover:opacity-90"
              >
                Add New Show
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border">
              <table className="min-w-full">
                <thead className="bg-[rgb(247,68,98)] text-white">
                  <tr>
                    <th className="px-4 py-3 text-left">Show</th>
                    <th className="px-4 py-3 text-left">Movie</th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Time</th>
                    <th className="px-4 py-3 text-left">Price</th>
                    <th className="px-4 py-3 text-left">Seats</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {shows.length > 0 ? (
                    shows.map((item) => (
                      <tr key={item._id} className="border-b hover:bg-pink-50">
                        <td className="px-4 py-3">{item.name}</td>

                        <td className="px-4 py-3">
                          {item.movie?.title || item.movie}
                        </td>

                        <td className="px-4 py-3">{item.date}</td>

                        <td className="px-4 py-3">{item.time}</td>

                        <td className="px-4 py-3">₹{item.ticketPrice}</td>

                        <td className="px-4 py-3">{item.totalSeats}</td>

                        <td className="px-4 py-3">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleEdit(item)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md"
                            >
                              Edit
                            </button>

                            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md">
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="text-center py-8 text-gray-500"
                      >
                        No Shows Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
            <div>
              <label className="font-semibold">Show Name</label>

              <input
                type="text"
                name="name"
                value={showData.name}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="font-semibold">Movie</label>

              <select
                name="movie"
                value={showData.movie}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              >
                <option value="">Select Movie</option>

                {movies.map((movie) => (
                  <option key={movie._id} value={movie._id}>
                    {movie.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">Date</label>

              <input
                type="date"
                name="date"
                value={showData.date}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="font-semibold">Time</label>

              <input
                type="time"
                name="time"
                value={showData.time}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="font-semibold">Ticket Price</label>

              <input
                type="number"
                name="ticketPrice"
                value={showData.ticketPrice}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="font-semibold">Total Seats</label>

              <input
                type="number"
                name="totalSeats"
                value={showData.totalSeats}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg p-3"
                required
              />
            </div>

            <div className="col-span-2 flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setIsEdit(false);
                }}
                className="px-5 py-2 border rounded-lg hover:bg-gray-100"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-[rgb(247,68,98)] text-white rounded-lg hover:opacity-90"
              >
                {isEdit ? "Update Show" : "Create Show"}
              </button>
            </div>
          </form>
        )}
      </div>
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

export default ShowModal;
