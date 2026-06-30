import React, { useEffect } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Admin from './pages/admin/Admin'
import Partner from './pages/partner/Partner'
import { getCurrentUser } from './calls/authCall'
import { setUser } from './store/userSlice'
import { useDispatch } from 'react-redux'
import Booking from './pages/Booking'
import BookShow from './pages/BookShow'

 
 const App = () => {
  const dispatch = useDispatch()
  useEffect(()=>{
        getUser()
      },[])
      
      const getUser = async ()=>{
          const userData=await getCurrentUser()
          dispatch(setUser(userData.data))
      } 
  return (

    <BrowserRouter>
    
    <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register/>} />
    <Route path="/home"  element={<Home/>}> </Route>
    <Route path='/admin' element={<Admin/>} ></Route>
    <Route path='/partner' element={<Partner/>} ></Route>
    <Route path='/booking/:id' element={<Booking/>} ></Route>
    <Route path='/bookingShow/:id' element={<BookShow/>} ></Route>
    </Routes>
    </BrowserRouter>
     
   )
 }
 
 export default App