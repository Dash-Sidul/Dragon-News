import { use } from "react";
import { NavLink, useParams } from "react-router";


const categoryPromise = fetch("/categories.json").then((res) => res.json())


const Categories = () => {
    const {id} = useParams()
    console.log(id);

    const categoryNews = use(categoryPromise)
    console.log(categoryNews);

    
    
    

    return (
        <div>
            <h2 className="font-bold">All Category ({categoryNews.length})</h2>
            <div className="grid grid-cols-1 gap-3 mt-5">
               {
                categoryNews.map(category=> (
                    <NavLink to={`/category/${category.id}`} key={category.id} className='btn bg-base-100 border-0 hover:bg-base-200 text-accent font-semibold'>{category.name}</NavLink>
                ))
               }
            </div>
        </div>
    );
};

export default Categories;