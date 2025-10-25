import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2 className="contact-title">Get In Touch</h2>
      <p className="contact-subtitle">
        Have a project in mind or just want to say hi? Fill the form below 👇
      </p>

      <form className="contact-form">
        <div className="form-group">
          <input type="text" required />
          <label>Name</label>
        </div>
        <div className="form-group">
          <input type="email" required />
          <label>Email</label>
        </div>
        <div className="form-group">
          <textarea rows="5" required></textarea>
          <label>Message</label>
        </div>
        <button type="submit" className="send-btn">Send Message</button>
      </form>


      <div className="contact-footer">
      
        <div className="contact-q">
              <img className="author" src="https://i.pravatar.cc/100?img=36" alt="" />
            <div className="chatbox">
         <h4 className="question">Still Have qustions?</h4>
         <p> Can't find answer you're looking for please chat us</p>
         </div> 
           
            
  </div>
<button className="get-in-touch">Get in touch</button>
      </div>
    </section>
  );
};

export default Contact;
