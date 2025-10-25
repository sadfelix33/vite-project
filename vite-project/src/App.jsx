import About from "./About"
import Contact from "./Contact"
import Footer from "./Footer"
import Hero from "./Hero"
import Navbar from "./Navbar"
import Project from "./Project"
import Techstack from "./Techstack"
import React,{useState} from "react"


function App() {
const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };
  return (
    <>
     <Navbar darkmode={darkMode ? "dark" :"light"} toggleTheme={toggleTheme}/> 
     <Hero/>
    < About/>
    <Project/>
    <Techstack/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App;
