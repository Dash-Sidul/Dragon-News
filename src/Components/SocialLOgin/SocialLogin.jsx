import { FaGithub, FaGoogle } from "react-icons/fa";


const SocialLogin = () => {
    return (
        <div>
            <h2 className="font-bold">Login With</h2>

            <div className="flex flex-col gap-3">
                <button className="btn bg-transparent text-blue-500 border border-blue-500"> <FaGoogle></FaGoogle> Login With Google</button>
                <button className="btn bg-transparent text-yellow-700 border border-yellow-700"> <FaGithub></FaGithub> Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;