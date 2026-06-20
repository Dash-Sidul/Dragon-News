import { useLoaderData, useParams } from "react-router";
import Header from "../Header/Header";
import RightAside from "../MainLayOut/RightAside/RightAside";
import NewsCardDetails from "../NewsCardDetails/NewsCardDetails";
import ErrorPage from "../ErrorPage/ErrorPage";


const NewsMore = () => {
    const {id} = useParams()
    const data = useLoaderData()
    const card = data.find(item => item.id == id)

    if(!card) {
        return <ErrorPage></ErrorPage>
    }

   
    
    return (


        <div>
            <header>
                <Header></Header>
            </header>
           <main className="lg:grid w-11/12 mx-auto gap-3 lg:grid-cols-12">
            <aside className="col-span-9">
                <NewsCardDetails key={card.id} card= {card}></NewsCardDetails>
            </aside>
            <aside className="col-span-3">
                <RightAside></RightAside>
            </aside>
           </main>
           newsMore
        </div>
    );
};

export default NewsMore;