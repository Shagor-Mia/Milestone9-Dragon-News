import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const CategoryNews = () => {
  const { id } = useParams();
  const newsData = useLoaderData();
  const [categoryNews, setCategoryNews] = useState([]);
  // console.log(id, newsData);

  useEffect(() => {
    const filteredNews = newsData.filter(
      (news) => news.category_id === Number(id)
    );
    setCategoryNews(filteredNews);
  }, [newsData, id]);

  return <div>CategoryNews {categoryNews.length} found</div>;
};

export default CategoryNews;
