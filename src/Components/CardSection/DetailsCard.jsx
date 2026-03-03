import React, { useContext, useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import {
  FaStethoscope,
  FaHospital,
  FaRegIdBadge,
  FaClock,
  FaCheckCircle,
  FaDollarSign,
} from "react-icons/fa";
import { BookingContext } from "../Context/BookingContext";

const DetailsCard = () => {
  const { bookings, handleAddBooking } = useContext(BookingContext);
  const data = useLoaderData();
  const { id } = useParams();

  const findDoctor = data.find((doctor) => doctor.id == id);

  if (!findDoctor)
    return (
      <div className="text-center p-10 font-bold text-red-500 font-sans">
        Doctor not found!
      </div>
    );

  // check isBooking
  const isAlreadyBooked = bookings.some((item) => item.id === findDoctor.id);

  const handleConfirm = (doctor) => {
    handleAddBooking(doctor);
    console.log("Booking add");
  };
  const {
    name,
    image,
    specialty,
    current_hospital,
    fee,
    available_days,
    available_time,
    degrees,
    experience,
  } = findDoctor;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 font-sans bg-gray-50/30">
      {/* Header / Banner Section */}
      <div className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
            Doctor’s Profile Details
          </h1>
          <p className="max-w-xl text-blue-100 text-lg font-medium opacity-90">
            Trust your health with our certified experts. Detailed background
            and seamless booking at your fingertips.
          </p>
        </div>
        {/* Decorative Element */}
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
          <FaStethoscope size={250} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Section: Doctor Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-8 items-center md:items-start transition-all hover:shadow-md">
            <div className="relative shrink-0">
              <img
                className="w-64 h-72 object-cover rounded-2xl shadow-lg border-4 border-white"
                src={image}
                alt={name}
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full shadow-md flex items-center gap-2">
                <FaCheckCircle className="text-green-500" />
                <span className="text-xs font-bold text-gray-700 uppercase italic">
                  Verified
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-5 w-full">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-gray-800 leading-tight">
                  {name}
                </h2>
                <div className="inline-flex items-center gap-2 text-green-600 font-bold mt-2 bg-blue-50 px-3 py-1 rounded-lg">
                  <FaStethoscope />
                  <span className="text-sm uppercase tracking-wide">
                    {specialty}
                  </span>
                </div>
                <p className="text-gray-500 font-semibold mt-1">{degrees}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-white rounded-xl text-green-600 shadow-sm">
                    <FaHospital />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">
                      Hospital
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      {current_hospital}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-white rounded-xl text-green-600 shadow-sm">
                    <FaRegIdBadge />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">
                      Experience
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      {experience} Practice
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-bold text-gray-400 uppercase mb-3 tracking-widest">
                  Available Days
                </p>
                <div className="flex flex-wrap gap-2">
                  {available_days?.map((day, index) => (
                    <span
                      key={index}
                      className="px-4 py-1.5 bg-indigo-50 text-green-700 rounded-xl text-xs font-extrabold border border-indigo-100 uppercase"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Fee Highlight */}
          <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-green-600 m-1 rounded-[22px] p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                  <FaDollarSign size={24} />
                </div>
                <div>
                  <p className="text-blue-100 font-bold text-sm uppercase tracking-wider">
                    Consultation Fee
                  </p>
                  <p className="text-xs opacity-80">
                    Registration & VAT Included
                  </p>
                </div>
              </div>
              <div className="text-right">
                <h3 className="text-4xl font-black">${fee}</h3>
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
                  Per Visit
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 sticky top-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-green-600 rounded-full"></div>
              <h3 className="text-2xl font-black text-gray-800 tracking-tight">
                Booking
              </h3>
            </div>

            <div className="space-y-5">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase">
                  <FaClock className="text-green-600" /> Time
                </div>
                <span className="font-black text-gray-800 text-sm">
                  {available_time}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                <span className="text-gray-500 font-bold text-xs uppercase italic">
                  Status
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase ring-1 ring-green-100 animate-pulse">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Online Now
                </span>
              </div>

              <div className="pt-6">
                <Link className="block">
                  <button
                    onClick={() => handleConfirm(findDoctor)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-[20px] transition-all shadow-xl shadow-green-200 active:scale-95 flex items-center justify-center gap-3 group"
                  >
                    {isAlreadyBooked ? (
                      <span className="flex items-center gap-2">
                        Booked <FaCheckCircle />
                      </span>
                    ) : (
                      <span>
                        Booking Now{" "}
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </span>
                    )}
                  </button>
                </Link>
                <p className="text-center text-[10px] text-gray-400 mt-8 font-bold uppercase tracking-widest">
                  No Cancellation Fee Applied
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsCard;
