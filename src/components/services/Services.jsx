import React, { useEffect, useState } from "react";
import "./Services.css";
import image1 from "../../assets/services/art-direction.avif";
import image2 from "../../assets/services/brand-identity.avif";
import image3 from "../../assets/services/Framer-sites.avif";
import image4 from "../../assets/services/motion-direction.avif";

const data = [
  {
    s: "01",
    title: "Art Direction",
    para: "We guide every visual decision from start to finish, ensuring clarity, emotion, and impact across every touchpoint.",
    img: image1,
  },
  {
    s: "02",
    title: "Brand Identity",
    para: "From strategy to execution, we shape consistent brand systems that speak clearly and feel uniquely ownable.",
    img: image2,
  },
  {
    s: "03",
    title: "Motion Direction",
    para: "We use motion as a design tool — adding clarity, rhythm, and energy to digital experiences with intention.",
    img: image3,
  },
  {
    s: "04",
    title: "Framer Sites",
    para: "Design meets execution with real-time, scalable websites — all crafted natively inside Framer for speed and precision.",
    img: image4,
  },
];

const Services = () => {
  useEffect(() => {
    const moveCursor = (e) => {
      const cursor = document.querySelector(".cursor");
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);
  const [cursorStyle, setCursorStyle] = useState({
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundImage: "none",
  });

  const showImage = (image) => {
    setCursorStyle({
      width: "200px",
      height: "300px",
      borderRadius: "0",
      backgroundImage: `url(${image})`,
    });
  };

  const hideImage = () => {
    setCursorStyle({
      width: "0",
      height: "0",
      borderRadius: "0",
      backgroundImage: "none",
    });
  };

  return (
    <div className="services">
      <div className="service-heading">
        <p>© Curated Interfaces ビジュアル</p>
        <p>(WDX® — 02)</p>
        <p>Digital Designer</p>
      </div>
      <div className="service-title">
        <p className="title">
          Services <span>(6)</span>
        </p>
        <div className="title-label">
          <p>Precise</p>
          <p>Structured</p>
          <p>Focused</p>
          <p>Visual Language</p>
        </div>
      </div>
      <div
        className="cursor"
        style={{
          position: "fixed",
          pointerEvents: "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 999,
          ...cursorStyle,
        }}
      />
      <div className="service-details">
        {data.map((item) => (
          <div
            className="four-service"
            key={item.s}
            onMouseEnter={() => showImage(item.img)}
            onMouseLeave={hideImage}
          >
            <div className="service-name">
              <p className="s-no">{item.s}</p>
              <p className="title">{item.title}</p>
            </div>
            <p className="para">{item.para}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
