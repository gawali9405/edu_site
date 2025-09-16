import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <header>
      <div className="logo">
        <img className="logo-img" src={logo} alt="Logo" />
        <h1>EduSite</h1>
      </div>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li><button className="btn">Contact</button></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
