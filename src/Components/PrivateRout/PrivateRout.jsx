import { use } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext";
import { Navigate, useLocation } from "react-router";
import Loading from "../Loading/Loading";



const PrivateRout = ({children}) => {
    const {user, loading} = use(AuthContext)
    const location = useLocation()
    
   if(loading){
    return (
        <div className="flex justify-center items-center mt-32">
            <Loading></Loading>
        </div>
    )
   }
   else if(user){
        return children
   }
    // if(user) return children
    else{
        return <Navigate to="/auth/login" state={location.pathname}></Navigate>
    }
};

export default PrivateRout;