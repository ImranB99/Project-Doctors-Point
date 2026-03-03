import React from "react";
import doctorImg from "../../assets/CategoryIcon/success-doctor.png";
import reviewImg from "../../assets/CategoryIcon/success-review.png";
import patientsImg from "../../assets/CategoryIcon/success-patients.png";
import stuffsImg from "../../assets/CategoryIcon/success-staffs.png";

const Review = () => {
  return (
    <div className="lg:-mt-40 -mt-20">
      <div className="bg-base-100">
        <div className=" p-5  w-11/12 mx-auto my-10 ">
          <h3 className="text-2xl font-semibold text-center mb-3 mt-10">
            We Provide Best Medical Services
          </h3>
          <p className="text-center">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience.{" "}
          </p>

          {/*  */}
          <div className="flex justify-center items-center  gap-5  mt-5 pb-10 flex-col sm:flex-row  ">
            <div className="bg-white  flex flex-col gap-3 pt-6  pb-6 pl-6 w-[283px] bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden text-center text-xl md:text-2xl lg:text-3xl">
              <img className="w-[60px] h-[60px]" src={doctorImg} alt="" />
              <h3 className="lg:text-7xl md:text-2xl font-semibold">199+</h3>
              <p className="text-xl">Total Doctors</p>
            </div>
            <div className="bg-white shadow-md flex flex-col gap-3 pt-6 rounded-2xl pb-6 pl-6 w-[283px] bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden text-center text-xl md:text-2xl lg:text-3xl">
              <img className="w-[60px] h-[60px]" src={reviewImg} alt="" />
              <h3 className="lg:text-7xl md:text-2xl font-semibold">467+</h3>
              <p className="text-xl">Total Reviews</p>
            </div>
            <div className="bg-white shadow-md rounded-2xl flex flex-col gap-3 pt-6 pb-6 pl-6 w-[283px] bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden text-center text-xl md:text-2xl lg:text-3xl">
              <img className="w-[60px] h-[60px]" src={patientsImg} alt="" />
              <h3 className="lg:text-7xl md:text-2xl font-semibold">1900+</h3>
              <p className="text-xl">Total Patients</p>
            </div>
            <div className="bg-white shadow-md rounded-2xl flex flex-col gap-3 pt-6 pl-6 pb-6 w-[283px] bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden text-center text-xl md:text-2xl lg:text-3xl">
              <img className="w-[60px] h-[60px]" src={stuffsImg} alt="" />
              <h3 className="lg:text-7xl md:text-2xl font-semibold">300+</h3>
              <p className="text-xl">Total Stuffs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
