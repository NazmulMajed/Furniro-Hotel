
import React from "react";
import "./Portfolio.css"; //import the CSS file for styling

const Portfolio = () => {
  return (
    <div className="portfolio-container">

      {/* Left Section */}
      <div className="left-side ml-[100px]">
        <h2>50+ Beautiful Rooms</h2>

        <p>
          Our designer already made a lot of beautiful prototypes of rooms
          that inspire you.
        </p>

        <button className="explore-button" type="button">
          Explore More
        </button>
      </div>

      {/* Right Section */}
      <div className="right-side">
        <div className="image-gallery">

          {/* Room 1 */}
          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 1</span>
              <span className="room-size">300 sq ft</span>
            </div>

            <img
              src="images/image 1.png"
              alt="Beautiful Room 1"
            />
          </div>

          {/* Room 2 */}
          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 2</span>
              <span className="room-size">350 sq ft</span>
            </div>

            <img
              src="images/image 7.png"
              alt="Beautiful Room 2"
            />
          </div>

          {/* Room 3 */}
          <div className="card">
            <div className="room-info">
              <span className="room-number">Room 3</span>
              <span className="room-size">400 sq ft</span>
            </div>

            <img
              src="images/image 8.png"
              alt="Beautiful Room 3"
            />
          </div>

        </div>
      </div>

    </div>
  );
};

export default Portfolio;
