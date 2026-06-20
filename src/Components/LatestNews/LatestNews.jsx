import Marquee from "react-fast-marquee";
import MarqueeImport from "react-fast-marquee";


const LatestNews = ({breakingNews}) => {
    // const Marquee = MarqueeImport.default || MarqueeImport;
    const Marquee = MarqueeImport.default || MarqueeImport;
    
  return (
    <div className="flex items-center gap-5 bg-base-200 p-2.5 font-semibold">
      <p className="text-base-100 bg-secondary px-3 py-2">Latest</p>
      <Marquee pauseOnHover= {true} speed={100}>
        <p>
          {breakingNews}
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
