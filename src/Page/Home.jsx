import React from "react";
import Hero from "../Components/Header/Hero";
import Category from "../Components/CardSection/Category";
import OnlineDoctor from "../Components/CardSection/OnlineDoctor";
import FeaturedDoctor from "../Components/DoctorSection/FeaturedDoctor";
import Review from "../Components/DoctorSection/Review";
import ContactUs from "./ContactUs";

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedDoctor />
      <Category />
      <ContactUs />
      <Review />
    </div>
  );
};

export default Home;
