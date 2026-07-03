import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getLockById } from "../calls/seatLock";
import { useSelector } from "react-redux";
import { updateShow } from "../calls/showCall";
import { createBooking } from "../calls/userBookingCall";

const PaymentPage = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [show,setShow] = useState([])
  const [selectedSeats,setSelectedSeat] = useState([])
  const user = useSelector(state=> state.user.userData)
  const params = useParams();
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          // TODO:
          // Call API to release locked seats here

          alert("Your booking session has expired.");
          navigate("/home");

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);
  useEffect(() => {
     getLockDetails()
  }, []);

  const getLockDetails = async () => {
    try {
      const response = await getLockById(params.id);
      console.log(response.data);
      setShow(response.data.show);
      setSelectedSeat(response.data.seats)
    } catch (e) {
      console.log(e);
    }
  };

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const handlePayment = async () => {
    // TODO:
    // Integrate Razorpay / Stripe heretry
    try {
      const data = {
        ...show,

        bookedSeats: [...show.bookedSeats, ...selectedSeats],
      };

      const res1 = await updateShow(data);

      if (res1.success) {
        const data2 = {
          user: user._id,
          bookedSeats: selectedSeats,
          show: show._id,
        };

        const res2 = await createBooking(data2);
        alert("Payment Successful! seat is booked");

        // getShowDetails();
      }
    } catch (e) {
      console.log(e);
      alert("Payment declined")
    }

  
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-2">Complete Your Payment</h1>

        <p className="text-gray-500 mb-8">
          Your selected seats are reserved for
        </p>

        <div className="flex justify-center mb-8">
          <div className="w-40 h-40 rounded-full border-8 border-red-500 flex items-center justify-center">
            <span className="text-4xl font-bold text-red-600">
              {minutes}:{seconds}
            </span>
          </div>
        </div>

        <p className="text-gray-600 mb-6">
          Complete the payment before the timer expires, otherwise your reserved
          seats will be released.
        </p>

        <button
          onClick={handlePayment}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-lg font-semibold transition"
        >
          Make Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;
