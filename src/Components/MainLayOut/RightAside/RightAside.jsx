import FindUs from "../../FindUs/FindUs";
import SocialLogin from "../../SocialLOgin/SocialLogin";


const RightAside = () => {
    return (
        <div>
            <SocialLogin></SocialLogin>
            <div>
                <FindUs></FindUs>
            </div>
        </div>
    );
};

export default RightAside;