import { Navigate } from "react-router";
import CategoryNews from "../CategoryNews/CategoryNews";


const Home = () => {

    return <Navigate to='/category/0'></Navigate>
    // return (
    //     <div >
    //         {/* <CategoryNews></CategoryNews> */}
    //     </div>
    // );
};

export default Home;