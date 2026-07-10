import React from "react";
import "./HeroSection.css";
import video from "../../assets/hero/Nike_Korea_1080p_video.mp4";

const HeroSection = () => {
  return (
    <div className="herosection">
      <div className="hero-top">
        <div className="hero-left">
          <h1>
            Pattern Dimensions and Moments that Connect and Leave a Bold
            イメージ.
          </h1>
        </div>

        <div className="hero-right">
          <video autoPlay muted loop src={video}></video>
        </div>
      </div>
      <div className="bg-label">
        <ul>
          <li>Art Direction</li>
          <li>Branding</li>
          <li>Strategy</li>
          <li>Strategy</li>
        </ul>
      </div>
      <div className="hero-bottom">
        <p>Akihiko <span>TM</span></p>
      </div>
    </div>
  );
};

export default HeroSection;
