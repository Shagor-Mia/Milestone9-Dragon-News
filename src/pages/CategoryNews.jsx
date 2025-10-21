import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/homelayouts/NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const newsData = useLoaderData();
  const [categoryNews, setCategoryNews] = useState([]);
  // console.log(id, newsData);

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(newsData);
      // console.log(categoryNews);
      return;
    } else if (id == "1") {
      const filteredNews = newsData.filter(
        (news) => news.others.is_today_pick == true
      );
      // console.log(filteredNews);
      setCategoryNews(filteredNews);
    } else {
      const filteredNews = newsData.filter(
        (news) => news.category_id === Number(id)
      );
      // console.log(filteredNews);
      setCategoryNews(filteredNews);
    }
  }, [newsData, id]);

  return (
    <div>
      <h2 className="text-xl font-semibold">
        CategoryNews {categoryNews.length} found
      </h2>
      <div className="grid grid-cols-1 gap-3 mt-5">
        {categoryNews.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;
