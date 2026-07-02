import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import { Navigate } from "react-router-dom";
import { setLoading, setUser } from "../store/userSlice";
const ProtectedRoute = ({ children, role }) => {
    const { userData, loading } = useSelector((state) => state.user);
    const dispatch = useDispatch()
    if (loading) return <Loader />;
    // console.log(userData,"userData")
    // if(role)
    // {
    //     console.log(role,"role")
    //     console.log(userData.role,"user data role")
     
    // }
    if (!userData) {
         
        return <Navigate to="/login" replace />;
    }

    if (role && userData?.role !== role) {
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default ProtectedRoute