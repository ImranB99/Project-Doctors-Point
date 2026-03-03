import React from "react";

const Sidebar = () => {
  const specialties = [
    "Cardiologist",
    "Psychiatrist",
    "Neurologist",
    "Gynecologist",
  ];
  return (
    <aside className="w-64 bg-white p-6 rounded-xl shadow-sm border border-gray-100 hidden lg:block h-fit sticky top-5">
      {/* Category Filter */}
      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
          Specialties
        </h3>
        <ul className="space-y-2">
          {specialties.map((item) => (
            <li key={item}>
              <button className="text-gray-600 hover:text-green-600 font-medium text-sm flex items-center gap-2 transition-colors">
                <span className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-green-500"></span>
                {item}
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
        <h4 className="text-green-800 font-bold text-sm mb-1">Need Help?</h4>
        <p className="text-green-700 text-xs leading-relaxed">
          Call us at <span className="font-bold">+1-202-555</span> for instant
          appointment.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
