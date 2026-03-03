import React, { useEffect, useState } from "react";
import { FaCaretDown } from "react-icons/fa";


const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  return (
    <div className="pb-8 pt-5 w-11/12 mx-auto">
      <h1 className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 rounded-3xl p-8 mb-10 text-white shadow-2xl relative overflow-hidden text-center text-xl md:text-2xl lg:text-3xl">
        Patient Help Center: Your Top 12 Questions Answered
      </h1>
      <div className="mt-5 space-y-2">
        {blogs.map((blog) => (
          <div>
            <div className="collapse bg-base-100 border-base-300 border ">
              <input type="checkbox" />
              <div className="collapse-title flex justify-between font-semibold">
                {blog.question}
                <FaCaretDown />
              </div>
              <div className="collapse-content text-sm bg-green-200 ">
                <p className="font-semibold py-2"></p> {blog.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
