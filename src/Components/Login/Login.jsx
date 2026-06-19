import { use, useState } from "react";
import { Navigate, NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext/AuthContext";

const Login = () => {
    const [success, setSuccess] = useState('')
    const [error, setError] = useState("")
    const {signInUser} = use(AuthContext)
    const location = useLocation()
    const navigate = useNavigate()

    const handleLogin = (e) =>{

        e.preventDefault()
        setError("")
        setSuccess("")
        const email = e.target.email.value;
        const password = e.target.password.value
        signInUser(email, password)
        .then( () =>{
          navigate(location.state || "/")
        })
        .catch(error =>{
            setError(error.message)
        })

    }

  return (
    <div className="flex justify-center items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 pt-10 shadow-2xl">
        <h1 className="text-2xl font-semibold text-center">Login Your Account</h1>
        <div className="card-body">
            <div className="divider"></div>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
            <label className="label text-lg font-semibold text-black">Email</label>
            <input type="email" name="email" className="input w-full bg-base-200 border-none text-xs font-semibold" placeholder="Enter Your Email Address"  />
            <label className="label text-lg font-semibold text-black">Password</label>
            <input type="password" name="password" className="input w-full bg-base-200 border-none text-xs font-semibold"  placeholder="Password" />
            <div>
                <p className="text-l font-semibold text-green-500">{success}</p>
                <p className="text-l font-semibold text-red-500">{error}</p>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
            <div>
                <h2 className="text-text-lg font-semibold text-center mt-4">Don't Have An Account ? <NavLink className="text-l text-red-500 font-semibold" to="../register"> Register</NavLink></h2>
            </div>
          </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
