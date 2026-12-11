import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import "./Contact.css";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been submitted!");
  };

  return (
    <div className="contact-page">

      {/* Contact Banner */}
      <section className="contact-banner">
        <div className="banner-content">
          <h1>Contact</h1>
          <p>Home &gt; Contact</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">

        <div className="contact-heading">
          <h2>Get In Touch With Us</h2>
          <p>
            For More Information About Our Product & Services, Please Feel
            Free To Drop Us An Email. Our Staff Always Be There To Help You
            Out. Do Not Hesitate!
          </p>
        </div>

        <div className="contact-container">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="info-item">
              <MapPin />
              <div>
                <h3>Address</h3>
                <p>
                  236 5th SE Avenue, New York
                  <br />
                  NY10000, United States
                </p>
              </div>
            </div>

            <div className="info-item">
              <Phone />
              <div>
                <h3>Phone</h3>
                <p>
                  Mobile: (+84) 546-6789
                  <br />
                  Hotline: (+84) 456-6789
                </p>
              </div>
            </div>

            <div className="info-item">
              <Clock />
              <div>
                <h3>Working Time</h3>
                <p>
                  Monday-Friday: 9:00 - 22:00
                  <br />
                  Saturday-Sunday: 9:00 - 21:00
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>

            <label>Your name</label>
            <input
              type="text"
              placeholder="Abc"
              required
            />

            <label>Email address</label>
            <input
              type="email"
              placeholder="Abc@def.com"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="This is an optional"
            />

            <label>Message</label>
            <textarea
              placeholder="Hi! I'd like to ask about..."
              rows="4"
              required
            />

            <button type="submit">Submit</button>

          </form>

        </div>
      </section>
    </div>
  );
};

export default Contact;