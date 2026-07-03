import React, { useEffect, useState } from "react";
import { Search, User, LogOut ,Text} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser, userLogout } from "../calls/authCall";
import { clearUser, setUser } from "../store/userSlice";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const dispatch = useDispatch()
    const user = useSelector(state=> state.user.userData)
    const navigate = useNavigate()
    const [nav,setNav] = useState('/admin')
    useEffect(()=>{
      if(user?.role == 'admin')
        setNav('/admin')
      else if(user?.role == 'user')
        setNav('/booking')
      else
      setNav('/partner')
    },[])
    
    const handleLogout = async () => {
       try
       {
        const response = await userLogout()
        console.log(response)
        if(response.success == true)
        {
          dispatch(clearUser())
          navigate('/login')
          
        }
       }
       catch(e)
       {
        console.log(e)
       }
    }
  
  return (
    <header className="w-full bg-[rgb(247,68,98)] shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo / App Name */}
        <div className="text-3xl font-bold text-white tracking-wide cursor-pointer">
          Book My Show
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-full px-4 py-2 w-105 shadow-md">
          <Search className="text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full ml-3 outline-none text-gray-700"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* Profile */}
          <text>{`Welcome !! ${user?.name}`}</text>
          
          <Link to={nav}>
          <button className="bg-white p-2 rounded-full hover:scale-105 transition duration-200 shadow-md">
            <User className="text-[rgb(247,68,98)] w-6 h-6" />
          </button>
          </Link>
        

           
          <button className="flex items-center gap-2 bg-white text-[rgb(247,68,98)] font-semibold px-5 py-2 rounded-lg hover:bg-pink-100 transition duration-200 shadow-md"
          onClick={()=>handleLogout()}
          >
            <LogOut className="w-5 h-5"  />
            Logout
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;