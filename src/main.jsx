import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Navbar from "./Navbar";
import Product from "./Product";
import Footer from "./Footer";


createRoot(document.getElementById("root")).render(
   <StrictMode>
      <Navbar />
      <Product />
      <Footer />
   </StrictMode>
);
