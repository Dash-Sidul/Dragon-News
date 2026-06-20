import { NavLink } from "react-router";
import userImg from '../../assets/user.png'
import { use } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext";


const Navbar = () => {
    const {user, logOut} = use(AuthContext)
    


    const handleSignOut = () =>{
        logOut()
        
    }
    
    return (
        <div className="flex justify-between mt-8">
            <div>
                <p className="text-xl font-semibold">{user?.displayName}</p>
                
            </div>
            <div className="nav flex  gap-4 text-accent font-semibold">
                <NavLink end className='bg-base-100' to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Carrier</NavLink>
            </div>
            <div className="login-btn flex justify-center gap-4">
                <img className="w-15 rounded-full" src={user ? user?.photoURL : userImg} alt="" />
                {/* <NavLink className="btn btn-primary px-10" to="/auth/login" > {user? "Log Out" : "Login"}</NavLink> */}
                {
                    user ? <NavLink className="btn btn-primary px-10" onClick={handleSignOut}>Log Out</NavLink>
                    : <NavLink className="btn btn-primary px-10" to="/auth/login" > Login </NavLink> 
                }
            </div>
        </div>
    );
};

export default Navbar;