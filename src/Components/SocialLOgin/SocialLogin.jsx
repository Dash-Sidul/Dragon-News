import { FaGithub, FaGoogle } from "react-icons/fa";


const SocialLogin = () => {
    return (
        <div>
            <h2 className="font-bold">Login With</h2>

            <div className="flex flex-col gap-3">
                <button className="btn bg-transparent text-blue-500 border border-blue-500 hover:bg-blue-300"> <FaGoogle size={24}></FaGoogle> Login With Google</button>
                <button className="btn bg-transparent text-yellow-700 border hover:bg-yellow-100 border-yellow-700"> <FaGithub size={24}></FaGithub> Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;