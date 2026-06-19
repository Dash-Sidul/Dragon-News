import FindUs from "../../FindUs/FindUs";
import QZone from "../../QZone/QZone";
import SocialLogin from "../../SocialLOgin/SocialLogin";


const RightAside = () => {
    return (
        <div>
            <SocialLogin></SocialLogin>
            
                <FindUs></FindUs>
                <QZone></QZone>
            
        </div>
    );
};

export default RightAside;