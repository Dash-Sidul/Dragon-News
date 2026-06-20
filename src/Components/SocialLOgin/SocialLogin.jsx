import { use } from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext/AuthContext";


const SocialLogin = () => {
     
    const { signInWithGoogle, signInWithGithub} = use(AuthContext)

    const handleSignInGoogle = () =>{
        signInWithGoogle()
    }

    const handleSignInGithub = () =>{
        signInWithGithub()
    }
    return (
        <div>
            <h2 className="font-bold">Login With</h2>

            <div className=" w-full gap-3">
                <button onClick={handleSignInGoogle} className="btn w-full bg-transparent text-blue-500 border border-blue-500 hover:bg-blue-300"> <FaGoogle size={24}></FaGoogle> Login With Google</button>
                <button onClick={handleSignInGithub} className="btn w-full mt-2 bg-transparent text-yellow-700 border hover:bg-yellow-100 border-yellow-700"> <FaGithub size={24}></FaGithub> Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;