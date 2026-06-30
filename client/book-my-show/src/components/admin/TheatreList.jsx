import React, { useEffect, useState } from "react";

import Notification from "../../utility/Notification";
import ConfirmationModal from "../ConfirmationModal";
import {
  approveTheatre,
  blockTheatre,
  createTheatre,
  getAllTheatre,
  getTheatreByOwner,
  updateTheatre,
} from "../../calls/theatreCall";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../store/userSlice";
import { getCurrentUser } from "../../calls/authCall";

const TheatreList = () => {
  const [theatre, setTheatre] = useState([]);
  const [theatreData, setMovieData] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedTheatreId, setSelectedTheatreId] = useState(null);

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.userData);
  useEffect(() => {
    getTheatre();
  }, []);

  //  const getUser = async () => {
  //    const userData = await getCurrentUser();
  //    dispatch(setUser(userData.data));
  //    getTheatre(userData.data._id)
  //  };

  const getTheatre = async () => {
    const response = await getAllTheatre();
    setTheatre(response.data);
  };
  const handleApprove = async () => {
    console.log(selectedTheatreId);
    try {
      const response = await approveTheatre(selectedTheatreId);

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
        getTheatre();
      }
    } catch (e) {
      console.log(e);
    }

    setShowApproveModal(false);
    setSelectedMovieId(null);
  };
  const handleBlock = async () => {
    console.log(selectedTheatreId);
    try {
      const response = await blockTheatre(selectedTheatreId);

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
        getTheatre();
      }
    } catch (e) {
      console.log(e);
    }

    setShowBlockModal(false);
    setSelectedMovieId(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Theatre List</h2>

        {/* <button
          className="bg-[rgb(247,68,98)] text-white px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition"
          //  onClick={() => AddTheatre("New")}
        >
          + Create Theatre
        </button> */}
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
                      {item.isActive ? (
                        <button
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
                          onClick={() => {
                            setSelectedTheatreId(item._id);
                            setShowBlockModal(true);
                          }}
                        >
                          Block
                        </button>
                      ) : (
                        <button
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md"
                          onClick={() => {
                            setSelectedTheatreId(item._id);
                            setShowApproveModal(true);
                          }}
                        >
                          Approve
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

      {showApproveModal && (
        <ConfirmationModal
          title="Approve"
          message="Are you sure you want to approve this theatre?"
          onCancel={() => {
            setShowApproveModal(false);
            setSelectedTheatreId(null);
          }}
          onConfirm={handleApprove}
        />
      )}
      {showBlockModal && (
        <ConfirmationModal
          title="Block"
          message="Are you sure you want to Block this theatre?"
          onCancel={() => {
            setShowBlockModal(false);
            setSelectedTheatreId(null);
          }}
          onConfirm={handleBlock}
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

export default TheatreList;
