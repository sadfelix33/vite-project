import React from "react";
import "./About.css"
import { FaBehance, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const About = ()=>{
    return(
        <section className="About">
            <div className="about-img">
                <img src="/avatar-image 1.jpg"  alt=" about img"  />
            </div>
            <div className="about-text">
                <h2 className="about-heading">About Me</h2>
                <h4 className="name-about">Daprosper - Frontend Developer</h4>

                <p className="about-para">I'm a frontend developer based in Nigeria, I'll help you build beautiful websites your users will love. I'm a frontend developer based in Nigeria, I'll help you build beautiful websites your users will love. I'm a frontend developer based in Nigeria, I'll help you build beautiful websites your users will love.
                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia cupiditate tempore neque sunt dolor. Fugit iure aut iusto, molestiae voluptatem ea praesentium atque officia modi error eum, dignissimos ipsum dolorem!
                </p>
                <button className="about-btn">Download CV</button>
                <div className="social-link">
                 <FaFacebook size={25} className="icon"/>
                 <FaBehance size={25} className="icon"/>   
                    <FaTwitter size={25}  className="icon"/>
                    <FaInstagram size={25}  className="icon"/>
                    <FaLinkedin size={25}  className="icon"/>
                    <FaGithub size={25} className="icon"/>
                </div>
            </div>
        <div className="rectangle-about">
            <img src="/Figma (1).png" alt="" />
            <img src="/CSS3.png" alt="" />
            <img src="/JavaScript.png" alt="" />
             <img src="/React.png" alt="" />
             <img src="/HTML5.png" alt="" />
              <img src="/git.png" alt="" />

        </div>

            </section>)}

 export default About;