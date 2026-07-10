import React from "react";
import "./Contact.css";
import cairo from "../../assets/contact/cairo.png";
import oslo from "../../assets/contact/oslo.png";
import chain from "../../assets/contact/chain.png";
import manila from "../../assets/contact/manila.png";
import theo from "../../assets/contact/theo.png";
import profile from "../../assets/contact/13.png";

const Contact = () => {
  return (
    <div className="contact">
      <div className="heading">
        <p>© Curated Interfaces ビジュアル</p>
        <p>(WDX® — 02)</p>
        <p>Digital Designer</p>
      </div>
      <div className="contact-body">
        <div className="contact-right">
          <img src={profile} alt="" />
        </div>
        <div className="contact-left">
          <div className="contact-title">
            <div>
              <p>
                13+ years™ of digital form, sharp interactions, and relentless
                creative discipline and effort.
              </p>
              <div>
                <button>CONTACT</button>
              </div>
            </div>
          </div>
          <div className="contact-brands">
            <div className="brands">
              <img src={cairo} alt="" />
              <img src={oslo} alt="" />
              <img src={chain} alt="" />
            </div>
            <div className="brand-2">
              <img src={manila} alt="" />
              <img src={theo} alt="" />
            </div>
          </div>
        </div>
        <div className="contact-label">
          <ul>
            <li>Art Direction</li>
            <li>Branding</li>
            <li>Strategy</li>
            <li>Strategy</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
