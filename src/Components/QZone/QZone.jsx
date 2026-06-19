
import swimmingImage from "../../assets/swimming.png"
import classImg from "../../assets/class.png"
import playGround  from "../../assets/playground.png"

const QZone = () => {
    return (
        <div className="bg-base-200">
            <h2 className="font-bold mb-5 pt-4">QZone</h2>
            <div className="space-y-5">
                <img src={swimmingImage} alt="" />
                <img src={classImg} alt="" />
                <img src={playGround} alt="" />
            </div>
        </div>
    );
};

export default QZone;