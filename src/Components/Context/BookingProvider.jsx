import React, { useState } from "react";
import { BookingContext } from "./BookingContext";

const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  // === Add booking ===
  const handleAddBooking = (doctor) => {
   setBookings((prevBookings) => {
    // চেক করো এই ডাক্তার অলরেডি লিস্টে আছে কি না
    const isExist = prevBookings.find((item) => item.id === doctor.id);

    if (isExist) {
     console.log("This doctor is already in your booking list!"); // ইউজারকে জানানো
      return prevBookings; // যদি থাকে, তবে আগের লিস্টটাই রিটার্ন করো (নতুন কিছু অ্যাড হবে না)
    }

    // যদি না থাকে, তবেই নতুন ডাক্তার অ্যাড হবে
    return [...prevBookings, doctor];
  });
  
  };

  // === Remove Booking ===
  const handleRemoveBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <BookingContext.Provider
      value={{ bookings, handleAddBooking, handleRemoveBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingProvider;
