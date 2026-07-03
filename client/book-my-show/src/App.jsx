import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Admin from "./pages/admin/Admin";
import Partner from "./pages/partner/Partner";
import { getCurrentUser } from "./calls/authCall";
import { clearUser, setUser } from "./store/userSlice";
import { useDispatch } from "react-redux";
import Booking from "./pages/Booking";
import BookShow from "./pages/BookShow";
import PublicRoute from "./pages/PublicRoute";
import ProtectedRoute from "./pages/ProtectedRoute";
import RedirectRoute from "./pages/RedirectRoute";
import PaymentPage from "./pages/PaymentPage";
import CustomerBooking from "./pages/customer/CustomerBooking";


const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const res = await getCurrentUser();
      console.log(res.data,"user data")
      dispatch(setUser(res.data));
    } catch (err) {
      dispatch(clearUser());
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          <PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={
            <PublicRoute><Register /></PublicRoute>} />
        <Route path="/home" element={
          <ProtectedRoute> <Home /></ProtectedRoute>}></Route>
        <Route path="/admin" element={
           <ProtectedRoute role={"admin"} ><Admin /></ProtectedRoute>
        }></Route>
        <Route path="/partner" element={
          <ProtectedRoute role={"partner"}> <Partner /></ProtectedRoute>
         }></Route>
        <Route path="/booking/:id" element={
          <ProtectedRoute> <Booking /></ProtectedRoute>
         }></Route>
        <Route path="/bookingShow/:id" element={
          <ProtectedRoute> <BookShow /></ProtectedRoute>}></Route>
           <Route path="/payment/:id" element={
          <ProtectedRoute> <PaymentPage /></ProtectedRoute>}></Route>
           
           <Route path="/booking" element={
          <ProtectedRoute role={"user"} > <CustomerBooking/></ProtectedRoute>}></Route>
          
        <Route path="*" element={<RedirectRoute />}/>
      </Routes>
      
    </BrowserRouter>
  );
};

export default App;
