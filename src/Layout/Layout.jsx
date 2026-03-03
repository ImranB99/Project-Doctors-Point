import React from "react";
import Navbar from "../Components/Header/Navbar";
import { Outlet } from "react-router";
import Home from "../Page/Home";
import Footer from "../Components/Footer/Footer";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet>
        <Home />
      </Outlet>
      <Footer />
    </div>
  );
};

export default Layout;
