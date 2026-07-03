import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Calendar, Clock, Armchair, Ticket, MapPin } from "lucide-react";
import { getBooking } from "../../calls/userBookingCall";

const CustomerBooking = () => {
  const user = useSelector((state) => state.user.userData);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?._id) {
      getShowsByUser();
    }
  }, [user]);

  const getShowsByUser = async () => {
    try {
      const response = await getBooking(user._id);
      console.log(response.data,"booking data")
      setBookings(response.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const getStatus = (date) => {
    const today = new Date();
    const showDate = new Date(date);

    return showDate >= today ? "Upcoming" : "Completed";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading Bookings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-5">

        <h1 className="text-3xl font-bold mb-8">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-10 text-center">
            <Ticket size={60} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold">No Bookings Yet</h2>
            <p className="text-gray-500 mt-2">
              Looks like you haven't booked any tickets.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => {
              const show = booking.show;

              return (
                <div
                  key={booking._id}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row">

                    {/* Movie Poster Placeholder */}
                    <div className="md:w-56 bg-gray-200 flex justify-center items-center">
                      <img
                        src={show.movie?.posterPath}
                        alt="movie"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Ticket Details */}

                    <div className="flex-1 p-6">

                      <div className="flex justify-between items-start">

                        <div>
                          <h2 className="text-2xl font-bold">
                            {show.movie?.title || "Movie Name"}
                          </h2>

                          <p className="text-gray-500 mt-1">
                            Booking ID : {booking._id}
                          </p>
                        </div>

                        <span
                          className={`px-4 py-1 rounded-full text-sm font-semibold ${
                            getStatus(show.date) === "Upcoming"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {getStatus(show.date)}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5 mt-6">

                        <div className="flex items-center gap-3">
                          <Calendar size={20} />
                          <div>
                            <p className="text-sm text-gray-500">Date</p>
                            <p>{show.date}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Clock size={20} />
                          <div>
                            <p className="text-sm text-gray-500">Time</p>
                            <p>{show.time}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Armchair size={20} />
                          <div>
                            <p className="text-sm text-gray-500">Seats</p>
                            <p>{booking.bookedSeats.join(", ")}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <MapPin size={20} />
                          <div>
                            <p className="text-sm text-gray-500">Theatre</p>
                            <p>{show.theatre?.name || "Theatre"}</p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t mt-6 pt-5 flex flex-wrap justify-between items-center">

                        <div>
                          <p className="text-gray-500 text-sm">
                            Tickets
                          </p>

                          <p className="font-semibold">
                            {booking.bookedSeats.length}
                          </p>
                        </div>

                        <div>
                          <p className="text-gray-500 text-sm">
                            Total Paid
                          </p>

                          <p className="text-2xl font-bold text-red-600">
                            ₹
                            {booking.bookedSeats.length *
                              show.ticketPrice}
                          </p>
                        </div>

                        <button
                          className="mt-4 md:mt-0 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
                        >
                          View Ticket
                        </button>

                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default CustomerBooking;