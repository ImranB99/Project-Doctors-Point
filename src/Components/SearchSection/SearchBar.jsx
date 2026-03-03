import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query.trim())}`);
    }
    setQuery("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-1 mb-5">
        <input
          className="border w-full  border-gray-400 rounded-l-xl p-2"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          name=""
          id=""
          placeholder="Search any doctor..."
        />

        <button
          className=" bg-gradient-to-r from-green-600 to-green-700 border p-2 text-white border-gray-400  rounded-r-xl"
          type="submit"
        >
          <IoSearch className="text-white cursor-pointer" size={24} />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
