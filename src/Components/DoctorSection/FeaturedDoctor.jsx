import React, { useEffect, useState } from "react";
import DoctorCard from "./../CardSection/DoctorCard";

const FeaturedDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    fetch("expert.json")
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
      });
  }, []);
  return (
    <div className="mt-10 w-11/12 mx-auto  p-5  rounded-2xl mb-10 ">
      <div className="text-center">
        <h2 className="text-2xl lg:text-4xl font-semibold mb-3">
          Consult with Top-Rated Experts
        </h2>
        <p className=" lg:w-[50%] mx-auto">
          Your health is our priority. Connect with our highly experienced
          specialists in Cardiology, Neurology, and more, and take the first
          step toward a healthier life today.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-10 justify-self-center mt-10">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedDoctor;
