import React, { useEffect, useState } from "react";
import {
  createMovie,
  deleteMovie,
  getAllMovies,
  updateMovie,
} from "../../calls/movieCall";
import CreateTheatreModal from "./CreateTheatreModal";
import Notification from "../../utility/Notification";
import ConfirmationModal from "../ConfirmationModal";
import {
  createTheatre,
  getTheatreByOwner,
  updateTheatre,
} from "../../calls/theatreCall";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../store/userSlice";
import { getCurrentUser } from "../../calls/authCall";
import ShowModal from "./ShowModel";

const PartnerTheatreList = () => {
  const [theatre, setTheatre] = useState([]);
  const [theatreData, setMovieData] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [selectedTheatreId, setSelectedTheatreId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });
  const [movie, setMovie] = useState([]);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.userData);
  useEffect(() => {
    getUser();
    getMovie();
  }, []);

  const getUser = async () => {
    const userData = await getCurrentUser();
    dispatch(setUser(userData.data));
    getTheatre(userData.data._id);
  };

  const getMovie = async () => {
    try {
      const response = await getAllMovies();
      setMovie(response.data);
    } catch (e) {
      console.log(e);
    }
  };

  const getTheatre = async (id) => {
    const response = await getTheatreByOwner(id);
    setTheatre(response.data);
  };

  const saveTheatre = async (theatreData) => {
    //create movie

    if (!isEdit) {
      try {
        const response = await createTheatre({
          ...theatreData,
          owner: user._id,
        });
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
          getTheatre(user?._id);
        }
      } catch (e) {
        console.log(e);
      }
    }
    //update movie
    else {
      try {
        const response = await updateTheatre(theatreData);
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

  const AddTheatre = (type, item) => {
    if (type == "New") setIsEdit(false);
    else {
      setIsEdit(true);
      //  setMovieData(item);
    }

    setOpenModal(true);
  };
  const handleSaveShow = ()=>{

  }
  

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Theatre List</h2>

        <button
          className="bg-[rgb(247,68,98)] text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition"
          onClick={() => AddTheatre("New")}
        >
          + Create Theatre
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full">
          <thead className="bg-[rgb(247,68,98)] text-white">
            <tr>
              <th className="px-4 py-3 text-left">Poster</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Total Screens</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {theatre.length > 0 ? (
              theatre.map((item) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-pink-50 transition"
                >
                  {/* Poster */}
                  <td className="px-4 py-3">
                    <img
                      src={item.posterpath}
                      alt={item.title}
                      className="w-20 h-14 object-cover rounded-md shadow"
                    />
                  </td>

                  {/* Title */}
                  <td className="px-4 py-3 font-semibold">{item.title}</td>

                  {/* Location */}
                  <td className="px-4 py-3">{item.location}</td>

                  {/* Email */}
                  <td className="px-4 py-3">{item.email}</td>

                  {/* Total Screens */}
                  <td className="px-4 py-3">{item.totalScreens}</td>

                  {/* Status */}
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.isActive ? "Approved" : "Blocked"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2 flex-wrap">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md"
                        // onClick={() => EditTheatre(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
                        onClick={() => {
                          setSelectedTheatreId(item._id);
                          setShowDeleteModal(true);
                        }}
                      >
                        Delete
                      </button>

                      {item.isActive && (
                        <button
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md"
                          onClick={() => 
                            {setShowModal(true)
                            setSelectedTheatreId(item._id)
                            }}
                        >
                          Add Shows
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-500">
                  No Theatres Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {openModal && (
        <CreateTheatreModal
          closeModal={() => setOpenModal(false)}
          onSave={saveTheatre}
          isEdit={isEdit}
          data={theatreData}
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
          //  onConfirm={handleDeleteMovie}
        />
      )}
      {
        showModal &&  ( 
        <ShowModal
          closeModal={() => setShowModal(false)}
          theatreId ={selectedTheatreId}
          movies={movie}
          onSave={handleSaveShow}
        />)
      }
     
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

export default PartnerTheatreList;
