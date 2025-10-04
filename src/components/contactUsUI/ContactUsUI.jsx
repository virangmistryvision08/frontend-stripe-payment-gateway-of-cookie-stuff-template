import React from "react";
import "./contactUsUI.css";
import Footer from "../footer/Footer";

const ContactUsUI = () => {
  return (
    <>
    <div class="contact-wrapper">
      <div class="contact-container">
        <div class="contact-info">
          <h1>Contact Us</h1>
          <p>
            Have questions, feedback, or just want to say hello? Fill out the
            form — we’ll get back to you shortly.
          </p>
          <ul>
            <li>
              <strong>Email:</strong> support@example.com
            </li>
            <li>
              <strong>Phone:</strong> +1 (234) 567-8901
            </li>
            <li>
              <strong>Address:</strong> 123 Street, City, Country
            </li>
          </ul>
        </div>
        <div class="contact-form">
          <form>
            <div class="form-group">
              <label for="name">Your Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            <div class="form-group">
              <label for="email">Your Email</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div class="form-group">
              <label for="message">Your Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="Type your message here..."
                required
              ></textarea>
            </div>
            <button type="submit" class="btn-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default ContactUsUI;
