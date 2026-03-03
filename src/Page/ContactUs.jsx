import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

const ContactUs = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We will get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-base-100 py-12 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
            Get In Touch
          </h1>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Have questions about our specialists or need help with a booking?
            Our team is here to support you 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Contact Information (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-green-600 rounded-[40px] p-10 text-white shadow-2xl relative overflow-hidden">
              <h3 className="text-2xl font-bold mb-8 relative z-10">
                Contact Information
              </h3>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <p className="text-green-100 text-xs font-bold uppercase tracking-widest">
                      Call Us
                    </p>
                    <p className="text-lg font-semibold">+880 1234 567 890</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-green-100 text-xs font-bold uppercase tracking-widest">
                      Email Us
                    </p>
                    <p className="text-lg font-semibold">
                      support@doctorspoint.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="text-green-100 text-xs font-bold uppercase tracking-widest">
                      Visit Us
                    </p>
                    <p className="text-lg font-semibold leading-snug">
                      123 Health Care Blvd, Gulshan, Dhaka
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                    <FaClock />
                  </div>
                  <div>
                    <p className="text-green-100 text-xs font-bold uppercase tracking-widest">
                      Working Hours
                    </p>
                    <p className="text-lg font-semibold">
                      24/7 Emergency Support
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="mt-12 flex gap-4 relative z-10">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all shadow-lg"
                >
                  <FaFacebook />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all shadow-lg"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all shadow-lg"
                >
                  <FaLinkedin />
                </a>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Right Side: Contact Form (7 Columns) */}
          <div className="lg:col-span-7 bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Your Message
                </label>
                <textarea
                  rows="4"
                  placeholder="How can we help you?"
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-[24px] shadow-xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-3 group"
              >
                Send Message
                <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-sm" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
