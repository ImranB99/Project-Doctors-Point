import React from "react";
import banner from "../../assets/banner-img-1.png";
import { IoSearch } from "react-icons/io5";
import { Link } from "react-router";
import SearchBar from "../SearchSection/SearchBar";

const Hero = () => {
  return (
    <div className="w-11/12 mx-auto flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-20 md:mt-10 mt-5 p-5 rounded-2xl shadow-md bg-base-100 ">
      {/* Left Content */}
      <div className="md:w-1/2 space-y-6">
        <h1 className=" lg:text-7xl md:text-xl text-3xl font-semibold leading-tight">
          We care for Your health every day
        </h1>
        <p className="md:text-xl lg:text-3xl text-gray-600">
          Experience trusted healthcare{" "}
          <span className="text-success font-medium">
            with expert doctors, advanced technology,
          </span>{" "}
          and personalized treatment plans.
        </p>

        {/* Search bar */}
        {/* <label className="input w-full flex items-center gap-2 border p-3 rounded-xl bg-gray-50">
          <svg
            className="h-5 w-5 opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            className="grow outline-none bg-transparent"
            placeholder="Search"
          />
          <div className="hidden sm:flex gap-1">
            <kbd className="kbd kbd-sm border shadow-sm">⌘</kbd>
            <kbd className="kbd kbd-sm border shadow-sm">K</kbd>
          </div>
        </label> */}
        <div>
          <SearchBar />
        </div>

        {/* Button */}
        <div>
          <Link
            to="/doctors"
            className="btn bg-gradient-to-r from-green-600 to-green-700 text-white  rounded-3xl px-8 hover:shadow-lg transition-all"
          >
            BOOK AN APPOINTMENT
          </Link>
        </div>
      </div>

      {/* Right Banner Grid */}
      <div className="grid grid-cols-2 grid-rows-2 gap-3 w-full md:w-1/2 h-75 lg:h-112.5">
        {/* 1st Div: Full Height (Left) */}
        <div className="row-span-2 overflow-hidden rounded-xl bg-blue-100">
          <img
            src={banner}
            alt="Banner 1"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* 2nd Div: Top Right */}
        <div className="overflow-hidden rounded-xl bg-green-100">
          <img
            src="https://media.istockphoto.com/id/1477483038/photo/doctors-nurse-or-laptop-in-night-healthcare-planning-research-or-surgery-teamwork-in-wellness.jpg?s=612x612&w=0&k=20&c=zl6vZU339QIPVzSV6wUTW3kXVNFfcyz9QXzrZ9FBsD8="
            alt="Banner 2"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* 3rd Div: Bottom Right */}
        <div className="overflow-hidden rounded-xl bg-red-100">
          <img
            src="https://media.istockphoto.com/id/174787609/photo/doctor-in-surgery-examining-baby-girl.jpg?s=612x612&w=0&k=20&c=EXtKubtKI44k8KZvuaHbHFDBe5Fr-sHCB7GkdC5Ae5Y="
            alt="Banner 3"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
