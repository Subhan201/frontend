import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
const Navbar = () => {

  const [navcol,setNavcol]=useState(false)
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY>50 ? setNavcol(true):setNavcol(false)
    })

  },[])
  return (
    <nav className={`container ${navcol? 'nav-color': ""}`}>
      <img src={logo} alt="" className="logo"/>
      <ul>
        <li>Home</li>
        <li>Program</li>
        <li>Aboutus</li>
        <li>Campus</li>
        <li>Testimonials</li>
        <li><button className="btn">Contactus</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;
