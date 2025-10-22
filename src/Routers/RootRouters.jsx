import { createBrowserRouter } from "react-router";
import HomePageLayouts from "../Layouts/MainLayouts";
import Home from "../Pages/Home";
import SignUp from "../Components/SignUp/SignUp";
import Signin from "../Components/SignIn/SignIn";
import PageError from "../Error/PageError";
import Plants from "../Pages/Plants";
import PlantDetail from "../Components/PlantsDetails/PlantDetails";
import MyProfile from "../Pages/MyProfile";


const router = createBrowserRouter([
    {
        path: '/',
        Component: HomePageLayouts,
        errorElement: <PageError></PageError>,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'plants',
                Component: Plants
            },
            {
                path: 'plants/:id',
                Component: PlantDetail
            },
            {
                path: 'myprofile',
                Component: MyProfile
            },
            {
                path: 'signup',
                Component: SignUp
            },
            {
                path: 'signin',
                Component: Signin
            }
        ]
    }
])

export default router;