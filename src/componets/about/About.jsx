
import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* About Banner */}
      <section className="about-banner">
        <div className="about-banner-content">
          <h1>About Us</h1>
          <p>Home &gt; About</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <span>WHO WE ARE</span>
        <h2>Making Your Home More Beautiful</h2>
        <p>
          At Furniro, we believe that furniture is more than just
          decoration. It is about creating a comfortable and
          beautiful space that reflects your personality.
          We bring together quality, creativity, and modern
          design to make your home special.
        </p>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="images/home-bg.png"
            alt="Modern furniture living room"
          />
        </div>

        <div className="about-story-content">
          <span>OUR STORY</span>
          <h2>Designed for Comfort, Built for Living</h2>
          <p>
            Furniro started with a simple vision: to make
            beautiful and functional furniture accessible
            to everyone.
          </p>
          <p>
            We focus on thoughtful designs, quality materials,
            and attention to detail. Every piece is created
            to bring comfort and elegance into your everyday life.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values">
        <div className="values-heading">
          <span>WHAT MAKES US DIFFERENT</span>
          <h2>Our Core Values</h2>
        </div>

        <div className="values-container">
          <div className="value-card">
            <h3>Quality</h3>
            <p>
              We focus on quality materials and excellent
              craftsmanship in every product.
            </p>
          </div>

          <div className="value-card">
            <h3>Creativity</h3>
            <p>
              Our furniture combines modern styles with
              timeless designs.
            </p>
          </div>

          <div className="value-card">
            <h3>Customer First</h3>
            <p>
              Your satisfaction and comfort are always
              our top priorities.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Make Your Space Beautiful</h2>
        <p>
          Discover our furniture collection and find
          something special for your home.
        </p>
        <a href="/shop">Explore Our Collection</a>
      </section>

    </div>
  );
};

export default About;
