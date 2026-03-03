import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Page/Home";
import About from "../Page/Blogs";
import Blogs from "../Page/Blogs";
import Doctors from "../Page/Doctors";
import Appointment from "../Page/Appointment";
import AboutUs from "../Page/AboutUs";
import DetailsCard from "../Components/CardSection/DetailsCard";
import ContactUs from "../Page/ContactUs";
import SearchResult from "../Components/SearchSection/SearchResult";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,

    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/doctors",
        Component: Doctors,
      },
      {
        path: "/doctors/:spe",
        Component: Doctors,
      },
      {
        path: "/doctor/:id",
        loader: () => fetch("/doctors.json"),
        Component: DetailsCard,
      },
      {
        path: "/appointment",
        Component: Appointment,
      },
      {
        path: "/about",
        Component: AboutUs,
      },
      {
        path: "/blogs",
        Component: Blogs,
      },
      {
        path: "/contact",
        Component: ContactUs,
      },
      {
        path: "/search",
        element: <SearchResult />,
      },
    ],
  },
]);
