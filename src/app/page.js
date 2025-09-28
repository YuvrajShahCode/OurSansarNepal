import React from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import ContactPage from "./components/ContactPage";
import Footer from "./components/Footer";

export default function Page(){
  return(
    <div>
      <Navbar/>
      <Menu/>
      <ContactPage/>
      <Footer/>
    </div>
  )
};