import React from "react"
import "./Hero.css"

const Hero = ()=>{
    return(
        <section className="Hero">
            <div className="hero-stat">
            <p className="sub-name">Hey,I'm Prosper👋</p>
                <h3 className="hero-role">
            <span className="role gradient">Front</span>end
            <br className="word-break" />
            <span className="role gradient">Dev</span>eloper
            </h3>
            <p className="sub-intro">I'm a frontend developer based in Nigeria, I'll help you build beautiful websites your users will love.</p>


            <div className="btns">
                <button className="contact-btn"> Get in Touch</button>
                <button className="project-btn">Browse Projects</button>
            </div>
            </div>
            <div className="hero-img">

                <div className="circle">
                <img src="/download (4).jpeg" alt="Heroavater"  className="image"/>
                </div>
            </div>
        </section>
    )
}
export default Hero;