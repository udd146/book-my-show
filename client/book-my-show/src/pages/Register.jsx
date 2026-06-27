import React, { useState } from "react";
import { Link } from "react-router-dom";
import Notification from "../utility/Notification";
import { register } from "../calls/authCall";
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });

  const registerUser = async (e) => {
    e.preventDefault();
    if (name == "") {
      setNotification({
        show: true,
        message: "Please enter the name",
        success: false,
      });
      return;
    } else if (email == "") {
      setNotification({
        show: true,
        message: "Please enter the email",
        success: false,
      });
      return;
    } else if (password == "") {
      setNotification({
        show: true,
        message: "Please enter the password",
        success: false,
      });
      return;
    }

    const data  = {
        name:name,
        email:email,
        password:password
    }
    try{
      const response = await register(data)
      if(!response.success)
      {
        setNotification({
            show: true,
            message: response.message ,
            success: false,
          });
      }
      else
      {
        setNotification({
            show: true,
            message: response.message ,
            success: true,
          });
      }
       
    }
    catch(e)
    {
        console.log(e)
    }

  };

  return (
    <div className="min-h-screen bg-[#eb4e63] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-[#eb4e63] mb-6">
          Register
        </h1>

        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#eb4e63]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email ID
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#eb4e63]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#eb4e63]"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#eb4e63] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
            onClick={(e) => registerUser(e)}
          >
            Sign In
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center mt-6 text-gray-600">
          Already Registered?{" "}
          <Link
            to="/login"
            className="text-[#eb4e63] font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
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

export default Register;
