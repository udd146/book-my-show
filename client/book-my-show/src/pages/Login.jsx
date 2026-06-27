import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Notification from "../utility/Notification";
import { login } from "../calls/authCall";
import { useDispatch } from "react-redux";
import { setUser } from "../store/userSlice";
const Login = () => {
   
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    success: true,
  });
 const navigate = useNavigate()
 const dispatch = useDispatch()
  const loginUser = async (e) => {
    e.preventDefault();

    if (email == "") {
      setNotification({
        show: true,
        message: "Please enter the email Id",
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
            email:email,
            password:password
        }
        try{
          const response = await login(data)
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
              
              dispatch(setUser(response?.data))
              navigate('/home')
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
          Login
        </h1>

        <form className="space-y-5">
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
             
            className="w-full bg-[#eb4e63] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
            onClick={(e) => loginUser(e)}
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center mt-6 text-gray-600">
          New user?{" "}
          <Link
            to="/register"
            className="text-[#eb4e63] font-semibold hover:underline"
          >
            Register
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

export default Login;
