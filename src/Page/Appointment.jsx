import React, { useContext } from "react";

import { FaTrashAlt, FaCalendarCheck, FaUserMd, FaClock, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";
import { BookingContext } from "../Components/Context/BookingContext";

const Appointment = () => {
  const { bookings, handleRemoveBooking } = useContext(BookingContext);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <Link to="/" className="text-green-600 flex items-center gap-2 text-sm font-bold mb-2 hover:underline">
              <FaArrowLeft /> Back to Home
            </Link>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">My Appointments</h1>
            <p className="text-gray-500 font-medium">You have {bookings.length} active bookings</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
             <FaCalendarCheck className="text-green-600 text-xl" />
             <span className="font-bold text-gray-700 italic">Manage your health schedule</span>
          </div>
        </div>

        {/* Conditional Rendering: If no bookings */}
        {bookings.length === 0 ? (
          <div className="bg-white rounded-[32px] p-16 text-center shadow-sm border border-dashed border-gray-200">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <FaUserMd size={40} />
             </div>
             <h3 className="text-xl font-bold text-gray-800">No Bookings Found!</h3>
             <p className="text-gray-400 mt-2 mb-8 max-w-xs mx-auto">You haven't booked any appointments yet. Explore our specialist doctors to get started.</p>
             <Link to="/" className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-green-700 transition-all">
                Find a Doctor
             </Link>
          </div>
        ) : (
          /* Booking List Container */
          <div className="space-y-4">
            {bookings.map((doc, index) => (
              <div 
                key={index} 
                className="bg-white rounded-3xl p-5 md:p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6 transition-all hover:shadow-md group"
              >
                {/* Doctor Image */}
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-24 h-24 md:w-20 md:h-20 rounded-2xl object-cover border-2 border-blue-50 shrink-0"
                />

                {/* Info Section */}
                <div className="flex-1 text-center md:text-left space-y-1">
                  <h3 className="text-lg font-extrabold text-gray-800 group-hover:text-green-600 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-green-600 text-xs font-bold uppercase tracking-wider">{doc.specialty}</p>
                  
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3">
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-medium bg-gray-50 px-3 py-1.5 rounded-lg">
                      <FaClock className="text-green-400" /> {doc.available_time || "Scheduled"}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-medium bg-gray-50 px-3 py-1.5 rounded-lg">
                      <FaCalendarCheck className="text-green-400" /> Confirmed
                    </div>
                  </div>
                </div>

                {/* Fee & Action */}
                <div className="flex flex-row md:flex-col items-center justify-between w-full md:w-auto gap-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-gray-100 md:pl-8">
                  <div className="text-left md:text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Fee Paid</p>
                    <p className="text-xl font-black text-gray-800">${doc.fee}</p>
                  </div>
                  
                  <button 
                    onClick={() => handleRemoveBooking(doc.id)}
                    className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-95"
                    title="Cancel Appointment"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary Footer (Optional) */}
        {bookings.length > 0 && (
            <div className="mt-10 p-6 bg-gradient-to-r from-green-600 to-green-700 rounded-[32px] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
               <div className="text-center md:text-left">
                  <p className="text-blue-100 text-sm font-medium">Need help with your appointments?</p>
                  <p className="font-bold">Contact our support 24/7 for any changes.</p>
               </div>
               <Link to="/contact" className="bg-white text-green-600 px-8 py-3 rounded-xl font-black text-sm hover:bg-green-50 transition-colors uppercase">
                  Contact Support
               </Link>
            </div>
        )}

      </div>
    </div>
  );
};

export default Appointment;