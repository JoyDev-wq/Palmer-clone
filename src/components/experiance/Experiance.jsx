import React from "react";
import "./Experiance.css";
import img_1 from "../../assets/experiance/experiance-2.avif";
import sign from "../../assets/experiance/sign.png"

const data = [
  {
    name: "Clavmen Studio",
    date: "2022 - present",
    level: "Art Director & Designer",
    location: "Tokyo",
  },
  {
    name: "Modular Eight",
    date: "2020 – 2022",
    level: "Senior Developer",
    location: "Osaka",
  },
  {
    name: "Haus of Signal",
    date: "2018 – 2020",
    level: "Creative Technologist",
    location: "Berlin",
  },
  {
    name: "Studio Orbit",
    date: "2016 – 2018",
    level: "UI/UX Designer",
    location: "Dallas",
  },
  {
    name: "Novaform Labs",
    date: "2014 – 2016",
    level: "Junior Designer",
    location: "Kyoto",
  },
];

const Experiance = () => {
  return (
    <div className="experiance">
      <div className="experiance-top">
        <div className="experiance-heading">
          <p>© Experience エクスペリエンス</p>
          <p>(WDX® — 05)</p>
          <p>Digital Craft</p>
        </div>
        <div className="experiance-title">
          <p>Craft</p>
          <img src={img_1} alt="" />
        </div>
        <div className="experiance-label">
          <ul>
            <li>Global</li>
            <li>Creative Collabs</li>
            <li>Studio</li>
            <li>Creative Partnership</li>
          </ul>
        </div>
      </div>
      <div className="experiance-bottom">
        {data.map((item) => (
          <div className="row-1">
            <div className="text-1">
              <p>{item.name}</p>
              <p>{item.date}</p>
            </div>
            <div className="text-2">
              <p>{item.level}</p>
              <p>{item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiance;
