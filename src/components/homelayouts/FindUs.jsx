import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold mt-10">Find Us On</h2>
      <div className="">
        <div className="join join-vertical w-full mt-5">
          <button className="btn bg-base-100 justify-start join-item">
            <FaFacebook /> facebook
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <FaTwitter /> twitter
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <FaInstagram /> Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
