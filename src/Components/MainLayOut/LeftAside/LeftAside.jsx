import { Suspense } from "react";
import Categories from "../../Categories/Categories";


const LeftAside = () => {
    return (
        <div>
            <Suspense fallback= {<span className="loading loading-spinner loading-lg"></span>}>
                <Categories></Categories>
            </Suspense>
            
        </div>
    );
};

export default LeftAside;