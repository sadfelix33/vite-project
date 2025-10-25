// Footer.js
import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-section">
           <h1>D<span className="logo-mid">x</span>p<span className="logo-dot">.</span></h1>
          <p className="footer-text">
            Building amazing experiences for the web. 
          </p>
        </div>

        {/* Links Section */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#project">Project</a></li>
             <li><a href="#skil">Skill</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Social / Contact Section */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com"><FaFacebook/></a>
            <a href="https://twitter.com"><FaInstagram/></a>
            <a href="https://instagram.com"><FaTiktok/></a>
          </div>
          <p className="footer-text">Email: olalekanadeshina33@gmail.com</p>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MyBrand. All Rights Reserved.</p>
        <h1>D<span className="logo-mid">x</span>p<span className="logo-dot">.</span></h1>

      </div>
    </footer>
  );
}
