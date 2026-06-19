import { use } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext";
import { Navigate, useLocation } from "react-router";
import Loading from "../Loading/Loading";


const PrivateRout = ({children}) => {
    const {user} = use(AuthContext)
    const location = useLocation()
    
   
    if(user) return children
    else{
        return <Navigate to="/auth/login" state={location.pathname}></Navigate>
    }
};

export default PrivateRout;