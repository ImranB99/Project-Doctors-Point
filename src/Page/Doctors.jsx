import React, { useEffect, useState } from "react";
import DoctorCard from "../Components/CardSection/DoctorCard";
import { useNavigate, useParams } from "react-router";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { spe } = useParams();

  useEffect(() => {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  const filteredDoctors =
    !spe || spe === "all"
      ? doctors
      : doctors.filter(
          (doctor) => doctor.specialty.toLowerCase() == spe.toLowerCase(),
        );

  const specialties = [
    { name: "All", path: "all" },
    { name: "Cardiologist", path: "cardiologist" },
    { name: "Psychiatrist", path: "psychiatrist" },
    { name: "Gynecologist", path: "gynecologist" },
    { name: "Neurologist", path: "neurologist" },
  ];

  return (
    <div className="w-11/12 mx-auto min-h-screen">
      <section className="lg:grid grid-cols-12 justify-self-center mt-5 gap-10">
        {/* Left */}
        <aside className="col-span-2">
          <aside className="w-64 bg-white p-6 rounded-xl shadow-sm border border-gray-100 hidden lg:block h-fit sticky top-5">
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                Specialties
              </h3>
              <ul className="space-y-2">
                {specialties.map((item) => (
                  <li key={item.path}>
                    <button
                      onClick={() => navigate(`/doctors/${item.path}`)}
                      className={`font-medium text-sm flex items-center gap-2 transition-colors ${
                        (!spe && item.path === "all") || spe === item.path
                          ? "text-green-600 "
                          : "text-black"
                      }`}
                    >
                      <span className="w-2 h-2 text-black rounded-full"></span>
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                Experience
              </h3>
              <div className="space-y-2">
                {["High (10+ yrs)", "Medium (5+ yrs)"].map((label) => (
                  <label
                    key={label}
                    className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 hover:text-green-600"
                  >
                    <input
                      type="checkbox"
                      className="rounded text-green-600 focus:ring-green-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="text-green-800 font-bold text-sm mb-1">
                Need Help?
              </h4>
              <p className="text-green-700 text-xs leading-relaxed">
                Call us at <span className="font-bold">+1-202-555</span> for
                instant appointment.
              </p>
            </div>
          </aside>
        </aside>
        {/* Right */}
        <div className="col-span-10">
          <div className="text-center mb-5">
            <h2 className="text-2xl font-semibold my-">
              Our Expert Consultants
            </h2>
            <p>
              Find and book appointments with our highly qualified medical
              specialists
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {/* {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))} */}

            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
