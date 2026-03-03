import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

const SearchResult = () => {
  const location = useLocation();
  const query =
    new URLSearchParams(location.search).get("query")?.toLowerCase() || "";

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) =>
          item.name.toLowerCase().includes(query) || item.degrees.toLowerCase().includes(query) || item.specialty.toLowerCase().includes(query),
        );
        setDoctors(filtered);
      });
  }, [query]);

  return (
    <div className="p-4 w-11/12 mx-auto">
      <h2 className="text-xl font-bold mb-4">Search Results for "{query}"</h2>
      {doctors.length === 0 ? (
        <p>No Search found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {doctors.map((doctor) => (
            <Link to={`/doctor/${doctor.id}`} className="flex justify-center">
              <div className="max-w-xs w-full bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group dark:bg-gray-50 dark:text-gray-800">
                {/* Image Section */}
                <div className="relative">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="object-cover object-center w-full md:h-52 h-48 bg-gray-200 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex flex-col justify-between h-45 md:h-44">
                  <div className="space-y-3">
                    <h2 className="text-lg md:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-green-600 transition-colors">
                      {doctor.name}
                    </h2>

                    {/* Specialty Badge */}
                    <div>
                      <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-100 rounded-full">
                        {doctor.specialty}
                      </span>
                    </div>

                    {/* Degrees */}
                    <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed line-clamp-2">
                      {doctor.degrees}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResult;
