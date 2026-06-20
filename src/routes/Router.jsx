import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout/HomeLayout";
import Home from "../Pages/Home/Home";
import CategoryNews from "../Pages/CategoryNews/CategoryNews";
import NewsDetails from "../Components/NewsDeails/NewsDetails";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import AuthLayouts from "../layouts/AuthLayouts/AuthLayouts";
import NewsMore from "../Components/NewsMore/NewsMore";
import PrivateRout from "../Components/PrivateRout/PrivateRout";
import ErrorPage from "../Components/ErrorPage/ErrorPage";
import About from "../Components/About/About";
import Career from "../Components/Career/Career";
import Loading from "../Components/Loading/Loading";

export const router = createBrowserRouter(
    [
        {
            path: '/',
            loader: () => fetch("/news.json"),
            element: <HomeLayout></HomeLayout>,
            hydrateFallbackElement: <Loading></Loading>,
            children:[
                {
                    path:'/',
                    element: <Home></Home>
                },
                {
                    path:'/category/:id',
                    loader: () => fetch("/news.json"),
                    element: <CategoryNews></CategoryNews>,
                    hydrateFallbackElement: <Loading></Loading>
                }
            ]
        },
        {
            path: '/auth',
            element: <AuthLayouts></AuthLayouts>,
            children:[
                {
                    path: '/auth/login',
                    element: <Login></Login>
                },
                {
                    path: '/auth/register',
                    element: <Register></Register>
                }
            ]
        },
        {
            path: '/news/:id',
            loader: () => fetch("/news.json"),
            element: <PrivateRout>
                <NewsMore></NewsMore>
            </PrivateRout>
        },
        {
            path:'/newsDetails',
            element:<NewsDetails></NewsDetails>
            
        },
        {
            path: '*',
            element: <ErrorPage></ErrorPage>
        },
        {
            path: '/about',
            element: <About></About>
        },
        {
            path: '/career',
            element: <Career></Career>
        }
    ]
)