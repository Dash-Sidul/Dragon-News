import { NavLink } from "react-router";


const NewsCardDetails = ({card}) => {
    const {title, author, image_url ,details} = card
    
    return (
        <div>
            <img src={image_url} alt="" className="w-full rounded" />
            <h1 className="mt-4 text-2xl font-semibold mb-8">{title}</h1>
            <p className="text-accent ">{details}</p>
            <NavLink to="/" className="btn btn-secondary">All News In This Category</NavLink>
        </div>
    );
};

export default NewsCardDetails;