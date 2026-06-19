
import { FaRegBookmark, FaShareAlt, FaStar, FaEye } from "react-icons/fa";
import { NavLink } from "react-router";

const NewsCard = ({ news }) => {
  
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
  } = news;

  return (
    <div className="border border-base-300 rounded-lg overflow-hidden">
      {/* Author Section */}
      <div className="flex justify-between items-center p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />

          <div>
            <h3 className="font-semibold">{author.name}</h3>
            <p className="text-sm text-accent">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex gap-3 text-accent">
          <FaRegBookmark />
          <FaShareAlt />
        </div>
      </div>

      {/* Title */}
      <div className="p-4">
        <h2 className="text-xl font-bold">{title}</h2>
      </div>

      {/* Thumbnail */}
      <div className="px-4">
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full rounded-lg"
        />
      </div>

      {/* Details */}
      <div className="p-4">
        <p className="text-accent">
          {details.slice(0, 180)}...
          <NavLink to={`/news/${news.id}`}>
            <span className="text-secondary font-semibold cursor-pointer ml-1">
            Read More
          </span>
          </NavLink>
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center p-4 border-t border-base-300">
        <div className="flex items-center gap-2">
          <div className="flex text-orange-400">
            {[...Array(rating.number)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <span>{rating.number}</span>
        </div>

        <div className="flex items-center gap-2 text-accent">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;