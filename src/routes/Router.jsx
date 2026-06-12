import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout/HomeLayout";
import Home from "../Pages/Home/Home";
import CategoryNews from "../Pages/CategoryNews/CategoryNews";

export const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <HomeLayout></HomeLayout>,
            children:[
                {
                    path:'/',
                    element: <Home></Home>
                },
                {
                    path:'/category/:id',
                    loader: () => fetch("/news.json"),
                    element: <CategoryNews></CategoryNews>
                }
            ]
        },
        {
            path: '/auth',
            element: <h2>Authentic layout</h2>
        },
        {
            path: '/news',
            element: <h2>news layout</h2>
        },
        {
            path: '*',
            element: <h2>404 not Found</h2>
        }
    ]
)