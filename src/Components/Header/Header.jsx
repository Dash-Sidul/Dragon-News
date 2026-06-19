
import { format } from "date-fns";
import logo from "../../assets/logo.png"

const Header = () => {

    const now =  new Date()
    

    return (
        <div data-aos="zoom-in-right" className="flex flex-col justify-center items-center">
            
            
                <img  className=" w-11/12 mx-auto mb-2 mt-4 md:mt-10 md:w-117" src={logo} alt="" />
                <h2 className="text-accent font-semibold animate__animated animate__zoomIn">Journalism Without Fear or Favour</h2>
                <p className="font-semibold text-accent">{format(now, "EEEE, MMMM dd, yyyy")}</p>
                

                
            
        </div>
    );
};

export default Header;