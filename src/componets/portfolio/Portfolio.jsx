import React from "react";
import "./Portfolio.css"; // Import the CSS for styling
import { Link } from "react-router-dom";


const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <div className="left-side">
        <h2>50+ Beautiful Rooms</h2>
        <p>
          Our designer already made a lot of beautiful prototypes of rooms that
          inspire you.
        </p>
        <Link to="/shop" className="explore-button">
          Explore More
        </Link>

      </div>

      <div className="right-side">
        <div className="image-gallery">
          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 1</span>
              <span className="room-size">300 sq ft</span>
            </div>
            <img src="images/image 1.png" alt="Beautiful Room 1" />
          </div>

          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 2</span>
              <span className="room-size">350 sq ft</span>
            </div>
            <img src="images/image 3.png" alt="Room 2" />
          </div>

          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 3</span>
              <span className="room-size">400 sq ft</span>
            </div>
            <img src="images/image 7.png" alt="Room 3" />
          </div>

          {/* Add more room cards as necessary */}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
