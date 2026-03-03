import React from "react";
import find from "../../assets/CategoryIcon/find.png";
import appointment from "../../assets/CategoryIcon/appointment.png";
import interview from "../../assets/CategoryIcon/interview.png";
import online from "../../assets/CategoryIcon/online.png";

const Category = () => {
  const category = [
    {
      id: 1,
      title: "Find best doctor",
      desc: "Find doctor with a minimum of effort. We've kept everything organized for you",
      img: find,
    },
    {
      id: 2,
      title: "Get Appointment",
      desc: "Ask for a doctor appointment quickly with almost a simple click. we tack care of the rest. ",
      img: appointment,
    },
    {
      id: 3,
      title: "Happy Consultations",
      desc: "Do communication and take the service based on your appointment.",
      img: interview,
    },
    {
      id: 4,
      title: "Digital Health Records",
      desc: "Manage your health history effortlessly. Get your prescriptions and reports digitally.",
      img: online,
    },
  ];
  return (
    <div className="mt-10  p-5 bg-base-200 shadow-md">
      <h2 className="text-2xl lg:text-4xl font-semibold text-center mt-5 mb-4 md:mb-8">
        4 Easy Steps and Get Your Solution
      </h2>
      <div className="grid md:grid-cols-4  grid-cols-2 justify-self-center md:gap-10 gap-5 mb-5">
        {category.map((c) => (
          <div className="lg:w-86 w-40" key={c.id}>
            <div className="flex flex-col justify-center items-center space-y-2 ">
              <img className="md:w-20 w-10" src={c.img} alt="" />
              <h3 className="md:text-2xl  text-lg font-semibold lg:text-2xl text-center">
                {c.title}
              </h3>
              <p className="text-center md:text-md">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
