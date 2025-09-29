import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout.jsx"
import Home from "../pages/Home.jsx";
import NotFound from "../pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
            {
        path: "*",
        element: <NotFound />
      },
    ],
  },
]);

export default router;