import React from "react";
import "./Programs.css";
import Program1 from "../../assets/program-1.png";
import Program1icon from "../../assets/program-icon-1.png";
import Program2icon from "../../assets/program-icon-2.png";
import Program3icon from "../../assets/program-icon-3.png";

import Program2 from "../../assets/program-2.png";
import Program3 from "../../assets/program-3.png";
const Programs = () => {
  return (
    <div className="Programs">
      <div className="Program">
        <img src={Program1} alt="" />
        <div className="caption">
          <img src={Program1icon} alt="" />
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className="Program">
        <img src={Program2} alt="" />
        <div className="caption">
          <img src={Program2icon} alt="" />
          <p>Master Degree</p>
        </div>
      </div>
      <div className="Program">
        <img src={Program3} alt="" />
        <div className="caption">
          <img src={Program3icon} alt="" />
          <p>Post Dgree</p>
        </div>
      </div>
    </div>
  );
};

export default Programs;
