import React from "react";
import "./Personel.css";
import img_1 from "../../assets/personel/personel-1.avif";
import img_2 from "../../assets/personel/personel-2.avif";
import video from "../../assets/personel/video-1.mp4";


const Personel = () => {
  return (
    <div className="personel">
      <div className="personel-text">
        <p className="personel-title">
          Blending design and code with functional clarity and creative
          precision. Delivering thoughtful digital systems with structure, flow,
          and expressive interaction.{" "}
        </p>

        <div className="personel-para">
          <p >
            We bridge creative direction with real-world execution, combining
            design and development into one <span>seamless workflow</span> to deliver digital
            experiences that are thoughtful, fast, and built to perform.
          </p>
          <button>SEE WORKS</button>
        </div>
      </div>
      <div className="personel-img">
        <div className="column-1">
            <img src={img_1} alt="" />
            <img src={img_2} alt="" />
        </div>
        <div className="column-2">
            <video autoPlay loop muted src={video}></video>
        </div>
      </div>
    </div>
  );
};

export default Personel;
