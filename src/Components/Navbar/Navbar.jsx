import { NavLink } from "react-router";
import user from '../../assets/user.png'


const Navbar = () => {
    return (
        <div className="flex justify-between mt-8">
            <div></div>
            <div className="nav flex  gap-4 text-accent font-semibold">
                <NavLink end className='bg-base-100' to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/carrier'>Carrier</NavLink>
            </div>
            <div className="login-btn flex justify-center gap-4">
                <img src={user} alt="" />
                <button className="btn btn-primary px-10">Login</button>
            </div>
        </div>
    );
};

export default Navbar;