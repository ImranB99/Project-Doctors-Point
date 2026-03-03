import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { router } from "./Router/Router";
import { RouterProvider } from "react-router";
import BookingProvider from "./Components/Context/BookingProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookingProvider>
      <RouterProvider router={router} />
    </BookingProvider>
  </StrictMode>,
);
