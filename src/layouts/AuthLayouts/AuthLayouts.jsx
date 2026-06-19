import { Outlet } from "react-router";
import Login from "../../Components/Login/Login";
import Navbar from "../../Components/Navbar/Navbar";


const AuthLayouts = () => {
    return (
        <div>

            <Navbar></Navbar>
            <div className="pt-10">
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default AuthLayouts;