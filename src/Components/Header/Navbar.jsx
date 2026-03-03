import React from "react";
import logo from "../../assets/doctorLogo.png";
import { Link, NavLink } from "react-router";
const Navbar = () => {
  const link = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/doctors">Our Doctors</NavLink>
      <NavLink to="/appointment">Appointment</NavLink>
      <NavLink to="/blogs">Blogs</NavLink>
    </>
  );
  return (
    <div className=" navbar sticky z-50 top-2  md:w-11/12 md:mx-auto border-y border-gray-300 lg:mt-8 mt-2 md:mt-5 bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {link}
          </ul>
        </div>
        <div className="flex items-center gap-3">
          <img className="md:w-10 w-5" src={logo} alt="" />
          <h2 className="md:text-2xl font-semibold text-lg">Doctors Point</h2>
        </div>
      </div>
      
      <div className="navbar-end flex gap-5">
        <div className="navbar-center gap-5 hidden md:flex lg:text-lg">
        {link}
      </div>
        <Link to="/contact" className="btn bg-gradient-to-r from-green-600 to-green-700 text-white  rounded-3xl md:text-lg">
          Contact Us
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
