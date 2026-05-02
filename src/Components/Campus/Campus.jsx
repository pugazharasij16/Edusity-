import React from "react";
import "./Campus.css";

import gallery_img1 from "../../assets/gallery_img1.png";
import gallery_img2 from "../../assets/gallery_img2.png";
import gallery_img3 from "../../assets/gallery_img3.png";
import gallery_img4 from "../../assets/gallery_img4.png";
import white_arrow from "../../assets/white_arrow.png";


const Campus = () => {
  return (
    <div className="campus">
      <div className="gallery">
        <img src={gallery_img1} alt="Campus 1" />
        <img src={gallery_img2} alt="Campus 2" />
        <img src={gallery_img3} alt="Campus 3" />
                <img src={gallery_img4} alt="Campus 4" />

      </div>
      <button className='btn dark-btn'>See more here <img src={white_arrow} alt="" /></button>
    </div>
  );
};

export default Campus;