import Create from "./pages/Create";
import Home from "./pages/Home";
import Practice from "./pages/Practice";

const routes = [
    {
        path: "/",
        element: <Home/>,
    },
        {
        path: "/practice",
        element: <Practice/>,
    },
    {
        path: "/create",
        element: <Create/>,
    },

]

export default routes