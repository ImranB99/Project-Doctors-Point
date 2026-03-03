import React, {  useState } from "react";
import {
  FaRegUser,
  FaPhoneAlt,
  FaCalendarAlt,
  FaCreditCard,
  FaTimesCircle,
  FaCheckCircle,
  FaLock,
} from "react-icons/fa";
import { Link } from "react-router";
const AppointmentCard = ({booking, handleRemoveBooking}) => {
 
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();

    setIsBooked(true);
  };

  return (
    <div className=" bg-gray-50 py-12 px-4 font-sans border mb-10">
      <div className="">
        {/* Header Section */}
       

        <div className="">
          {/* Left: Booking Form (Col 3) */}
          <form onSubmit={handleBooking} className=" space-y-6">
            <section className="flex flex-col md:flex-row  gap-5 justify-center">
              {/* Doctor Mini Card */}
              <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 md:w-[400px]">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src=""
                    alt=""
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-50"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{booking.name}</h4>
                    <p className="text-xs text-blue-600 font-bold uppercase">
                      sp
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-50">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-medium">
                      Consultation Fee
                    </span>
                    <span className="font-bold text-gray-700">$fee</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-medium">
                      Service VAT (5%)
                    </span>
                    <span className="font-bold text-gray-700">vat</span>
                  </div>
                  <div className="flex justify-between text-lg pt-3 border-t border-dashed border-gray-200">
                    <span className="font-black text-gray-800">Total</span>
                    <span className="font-black text-blue-600">$total</span>
                  </div>
                </div>
              </div>

              {/* Personal information */}
              <div className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <FaRegUser className="text-green-600" /> Patient Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter patient name"
                      className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 transition-all outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none uppercase text-xs font-bold"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <FaCreditCard className="text-green-600" /> Online Payment
                  </h3>
                  <div className="flex gap-2 text-gray-300 text-2xl">
                    <FaLock className="text-sm self-center text-green-500" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 mb-4 flex items-center justify-between">
                    <span className="text-green-700 font-bold">
                      Secure Card Payment
                    </span>
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
                      className="h-4"
                      alt="visa"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none pr-12"
                    />
                    <FaCreditCard className="absolute right-4 top-5 text-gray-300" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none text-center"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none text-center"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Buttons Section */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-3xl shadow-xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <FaCheckCircle /> Pay & Confirm Booking
              </button>

              <Link className="flex-1">
                <button
                onClick={()=>handleRemoveBooking(booking.id)}
                  type="button"
                  className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-black py-5 rounded-3xl transition-all flex items-center justify-center gap-2 border border-red-100"
                >
                  <FaTimesCircle /> Cancel Appointment
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* Success Message Modal (Simplified) */}
      {isBooked && (
        <div className="fixed inset-0 bg-blue-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[40px] p-10 text-center max-w-sm shadow-2xl scale-in-center">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCheckCircle size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-800 mb-5">
              Payment Successful!
            </h3>
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-4xl shadow-xl shadow-gray-200/50 sticky top-10 border border-blue-50">
                <h4 className="text-gray-400 font-black text-xs uppercase tracking-[2px] ">
                  Order Summary
                </h4>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-500 font-medium">
                      Consultation Fee
                    </span>
                    <span className="font-bold text-gray-800">$150.00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-500 font-medium">VAT (5%)</span>
                    <span className="font-bold text-gray-800">$7.50</span>
                  </div>
                  <div className="border-t border-dashed border-gray-100 my-4 pt-4 flex justify-between items-center">
                    <span className="text-gray-800 font-black text-lg">
                      Total Amount
                    </span>
                    <span className="text-2xl font-black text-green-600">
                      $157.50
                    </span>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
                  <p className="text-[11px] text-yellow-700 font-bold leading-relaxed">
                    ⚠️ Policy: Cancellations made within 24 hours of the
                    appointment will be subject to a 10% processing fee.
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsBooked(false)}
              className="mt-8 w-full bg-gray-900 text-white font-bold py-4 rounded-2xl"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;