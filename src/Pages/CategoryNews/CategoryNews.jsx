import { useLoaderData, useParams } from "react-router";
import NewsCard from "../../Components/NewsCard/NewsCard";

const CategoryNews = () => {
  const categories = useLoaderData();

  const { id } = useParams();

  const filteredNews = categories.filter((news) => {
    if (id === "0") return true;

    if (id === "1") return news.others.is_today_pick === true;

    return news.category_id == id;
  });
  console.log(filteredNews);
  //   useEffect(() => {
  //     if (id == "0") {
  //       setCategoryNews(categories);
  //       return;
  //     } else if (id == "1") {
  //       const filteredNews = categories.filter((news) => news.others.is_today_pick == true);

  //       setCategoryNews(filteredNews);
  //     }

  // const filteredNews = categories.filter((news) => news.others.is_today_pick == true);

  // setCategoryNews(filteredNews);
  //   }, [categories, id]);

  return (
    <div>
      <h2 className="font-bold mb-5"> Total 
        <span className="text-secondary"> {filteredNews.length} </span> News Found
      </h2>
      
      <div className="grid grid-cols-1 gap-5">
        {
            filteredNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
        }

      </div>

     
    </div>
  );
};

export default CategoryNews;
