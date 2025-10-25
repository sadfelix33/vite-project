import  React,{useState} from "react";
import './Navbar.css';
import {HiMenu,HiX } from "react-icons/hi";
import {FaFacebook} from 'react-icons/fa'


 export default function Navbar({ darkMode, toggleTheme }){
    const [isOpen, setIsOpen] = useState(false);
    return(
        <nav className="navbar">

            <h1>D<span className="logo-mid">x</span>p<span className="logo-dot">.</span></h1>

            <div className="nav-links">
                <a href="#" className="home" >Home</a>
                <a href="#">About</a>
                 <a href="#">Projects</a>
                <a href="#">Skill</a>
                <a href="#">Contact</a>
            </div>
          
            <div className={`side-links ${isOpen ? "active" : ""}`}>
                <a href="#" >Home</a>
                <a href="#">About</a>
                <a href="#">Projects</a>
                <a href="#">Skill</a>
                <a href="#">Contact</a>
            </div>
                <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "🌞 Light" : "🌙 Dark"}
        </button>

            <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <HiX size={25}/> : <HiMenu size={25} />}
            </div>

        </nav>
    )
}
