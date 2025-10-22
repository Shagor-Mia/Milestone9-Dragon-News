import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  return (
    <div className="mt-5 space-y-5">
      <img className="w-full" src={news.image_url} alt="" />
      <h2 className="text-2xl font-semibold">{news.title}</h2>
      <p>{news.details}</p>
      <Link to={`/category/${news.category_id}`} className="btn btn-secondary">
        <FaArrowLeftLong /> All news in this category
      </Link>
    </div>
  );
};

export default NewsDetailsCard;
