"use client";

import SidebarCard from "@/components/ui/SidebarCard";
import NewsCard from "./NewsCard";
import { useEffect, useState } from "react";
import { TNews } from "@/schema/news.schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { Skeleton } from "antd";

const NewsPage = () => {
  const [newsData, setNewsData] = useState<TNews[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchNews = async () => {
    const response = await axiosQuery({
      url: "/news/list/",
      method: "GET",
      params: { key: "value" },
    });

    if (response.success) {
      setNewsData(response.data.results);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchNews();
    setIsLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  if (isLoading) {
    return (
      <>
        <SidebarCard title="News" isBordered={false} />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10">
          {skeletons.map((skeleton, index) => (
            <Skeleton key={index} active />
          ))}
        </div>
      </>
    );
  }

  return (
    <SidebarCard customPaddingOnBody="pt-3" title="News" isBordered={false}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[15px] ">
        {newsData.map((news) => (
          <NewsCard key={news.id} {...news} />
        ))}
      </div>
    </SidebarCard>
  );
};

export default NewsPage;
