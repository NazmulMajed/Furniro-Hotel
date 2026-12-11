import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./componets/Navbar";
import Home from "./componets/home/Home";
import About from "./componets/about/About";
import PageError from "./componets/shared/PageError";
import Shop from "./componets/shop/Shop";
import HotelRoom from "./componets/HotelRoom";
import ShowShop from "./componets/shop/ShowShop";
import NewArrival from "./componets/NewArrival";
import SignIn from "./componets/SignIn";
import Contact from "./componets/contact/Contact";

import Portfolio from "./componets/portfolio/Portfolio";

// import { HiOutlineBars3BottomLeft } from "react-icons/hi2";
// import { SiNginx } from "react-icons/si";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Navbar />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/portfolio", element: <Portfolio /> },
        { path: "/about", element: <About /> },
        { path: "/shop", element: <Shop /> },
        { path: "/shop show", element: <ShowShop /> },
        { path: "/hotelroom", element: <HotelRoom /> },
        { path: "/newarrival", element: <NewArrival /> },
        { path: "/contact", element: <Contact /> },
        { path: "/signin", element: <SignIn /> },
        
      ],
    },
    {
      path: "*",
      element: <PageError />,
    },
  ]
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider
      router={router}
      future={{ v7_startTransition: true }}
    />
  </StrictMode>
);
