import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { NavLink } from "react-router";

const FindUs = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold mt-5 mb-4">Find On Us</h2>

      <div className="flex flex-col ">
        <NavLink to="https://www.facebook.com/">
          <button className="btn flex justify-start w-full btn-outline text-start border border-gray-200 ">
            {" "}
            <span className="text-blue-700 bg-base-200 p-2 rounded-full">
              <FaFacebook></FaFacebook>
            </span>{" "}
            FaceBook
          </button>
        </NavLink>
        <NavLink to="https://x.com/">
          <button className="btn flex justify-start btn-outline border w-full border-gray-200">
            {" "}
            <span className="text-sky-400 bg-base-200 p-2 rounded-full">
              <FaTwitter></FaTwitter>
            </span>{" "}
            Twitter
          </button>
        </NavLink>
        <NavLink to="https://www.instagram.com/">
          <button className="btn flex justify-start w-full btn-outline border border-gray-200">
            
            <span >
              <FaInstagram></FaInstagram>
            </span>
            Instagram
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default FindUs;
