import React from "react";
import swimming from "../../assets/swimming.png";
import classImg from "../../assets/class.png";
import play from "../../assets/playground.png";

const Qzone = () => {
  return (
    <div className="mt-10 p-3 bg-base-200">
      <h1 className="text-xl font-semibold">Q-zone</h1>
      <div className="mt-5">
        <img src={swimming} alt="" />
        <img src={classImg} alt="" />
        <img src={play} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
