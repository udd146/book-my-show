import React, { useEffect, useMemo, useState } from "react";
import { createShow, updateShow } from "../../calls/showCall";
import { useSelector } from "react-redux";
import { createBooking } from "../../calls/userBookingCall";
import { creatLock, getLock } from "../../calls/seatLock";
import { useNavigate } from "react-router-dom";

const SeatLayout = ({ show, getShowDetails }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const user = useSelector((state) => state.user.userData);
  const [lockedSeats, setLockedSeats] = useState([])
  const navigate = useNavigate()
  const seatsPerRow = 10;
  useEffect(() => {
    if (!show?._id) return;
     getLockSeats();
  }, [show]);

  const getLockSeats = async () => {
    try {
      const response = await getLock(show._id);
  
      const seats = response.data.flatMap(lock => lock.seats);
  
      setLockedSeats(seats);
    } catch (e) {
      console.log(e);
    }
  };

  console.log(lockedSeats,"lockedseats")
  console.log(show.bookedSeats,"show booked seats")
  const rows = useMemo(() => {
    if (!show) return [];

    const totalRows = Math.ceil(show.totalSeats / seatsPerRow);
    const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const generatedRows = [];

    let seatCount = 1;

    for (let i = 0; i < totalRows; i++) {
      const rowName = alphabets[i];
      const currentRow = [];

      for (let j = 1; j <= seatsPerRow; j++) {
        if (seatCount > show.totalSeats) break;
        const seatId = `${rowName}${j}`;
        currentRow.push({
          id: seatId,
          booked: show.bookedSeats?.includes(seatId),
          locked: lockedSeats?.includes(seatId),
        });

        seatCount++;
      }

      generatedRows.push({
        row: rowName,
        seats: currentRow,
      });
    }

    return generatedRows;
  }, [show, lockedSeats]);

  const toggleSeat = (seat) => {
    if (seat.booked || seat.locked) return;

     
    setSelectedSeats((prev) =>
      prev.includes(seat.id)
        ? prev.filter((s) => s !== seat.id)
        : [...prev, seat.id]
    );
  };

  if (!show) return null;

  const updateBooking = async () => {
    try {
      const data = {
        show: show._id,
        user: user._id,
        seats: selectedSeats,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      };
  
      const response = await creatLock(data);
      console.log(response,"lock data")
      if (response.success) {
        window.open(`/payment/${response.data._id}`, "_blank");
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10">
      {/* Screen */}

      <div className="mb-14 flex flex-col items-center">
        <div className="w-3/4 h-6 bg-gray-300 rounded-t-full shadow-lg"></div>

        <p className="text-gray-500 mt-2 tracking-[6px] text-sm font-semibold">
          SCREEN
        </p>
      </div>

      {/* Seats */}

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.row} className="flex justify-center items-center gap-2">
            <span className="w-6 font-semibold text-gray-600">{row.row}</span>

            {row.seats.map((seat) => {
              const selected = selectedSeats.includes(seat.id);

              return (
                <button
                  key={seat.id}
                  disabled={seat.booked || seat.locked}
                  onClick={() => toggleSeat(seat)}
                  className={`
                    w-8 h-8 rounded
                    text-xs font-semibold
                    transition-all duration-200

                    ${
                      seat.booked
                        ? "bg-gray-500 text-white cursor-not-allowed"
                        : seat.locked
                        ? "bg-orange-500 text-white cursor-not-allowed"
                        : selected
                        ? "bg-green-600 text-white"
                        : "border border-green-600 text-green-600 hover:bg-green-50"
                    }
                  `}
                >
                  {seat.id.slice(1)}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}

      <div className="flex justify-center gap-8 mt-10">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 border border-green-600 rounded"></div>
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-green-600 rounded"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5  bg-orange-600 rounded"></div>
          <span>Temporary Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-400 rounded"></div>
          <span>Booked</span>
        </div>
      </div>

      {/* Summary */}

      <div className="mt-12 bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">Selected Seats</h2>

            <p className="text-gray-600 mt-2">
              {selectedSeats.length
                ? selectedSeats.join(", ")
                : "No seat selected"}
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-lg font-semibold">Total</h2>

            <p className="text-2xl font-bold text-red-600 mt-2">
              ₹ {selectedSeats.length * show.ticketPrice}
            </p>
          </div>
        </div>

        <button
          disabled={selectedSeats.length === 0}
          className="w-full mt-6 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition"
          onClick={() => updateBooking()}
        >
          Make Booking
        </button>
      </div>
    </div>
  );
};

export default SeatLayout;
