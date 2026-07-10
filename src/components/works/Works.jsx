import React from "react";
import "./Works.css";
import work_1 from "../../assets/work/work-1.avif";
import work_2 from "../../assets/work/work-2-1.avif";
import work_3 from "../../assets/work/work-3-2.avif";

import work_4 from "../../assets/work/work-4-1.avif";
import work_5 from "../../assets/work/work-5-1.avif";

const Works = () => {
  return (
    <div className="work">
      <div className="work-body">
        <div className="work-heading">
          <p>© Curated Interfaces ビジュアル</p>
          <p>(WDX® — 02)</p>
          <p>Digital Designer</p>
        </div>
        <div className="work-title">
          <p>Featured Works© Featured Works© Featured Works© Featured Works©</p>
          <p>Featured Works© Featured Works© Featured Works© Featured Works©</p>
          {/* <p>Featured Works© Featured Works© Featured Works© Featured Works©</p> */}
        </div>

        <div className="work-para">
          <p>
            Every project is a chance to blend design and development, shaping
            bold interactive ideas into{" "}
            <span>sleek digital realities — built with</span> intent, speed, and
            visual clarity that attracts lot of peoples.
          </p>
          <button>SEE WORKS</button>
        </div>
        <div className="works">
          <div className="work-row-1">
            <div className="work-1">
              <div className="picture">
                <img src={work_1} alt="" />
                <div className="dark-bg-hover"></div>
                <p>Branding</p>
              </div>
              <div className="caption">
                <p>Sonder Goods</p>
                <p>(01)</p>
              </div>
            </div>
            <div className="work-2">
              <div className="picture">
                <img src={work_2} alt="" />
                <div className="dark-bg-hover"></div>
                <p>Branding</p>
              </div>
              <div className="caption">
                <p>Halo Wear</p>
                <p>(02)</p>
              </div>
            </div>
          </div>

          <div className="work-row-2">
            <div className="work-3">
              <div className="picture">
                <img src={work_3} alt="" />
                <div className="dark-bg-hover"></div>
                <p>Branding</p>
              </div>
              <div className="caption">
                <p>Lucent Lab</p>
                <p>(03)</p>
              </div>
            </div>
          </div>

          <div className="work-row-3">
            <div className="work-4">
              <div className="picture">
                <img src={work_4} alt="" />
                <div className="dark-bg-hover"></div>
                <p>Branding</p>
              </div>
              <div className="caption">
                <p>Arc & Bloom</p>
                <p>(04)</p>
              </div>
            </div>
            <div className="work-5">
              <div className="picture">
                <img src={work_5} alt="" />
                <div className="dark-bg-hover"></div>
                <p>Branding</p>
              </div>
              <div className="caption">
                <p>Atelier Nara</p>
                <p>(05)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works;
