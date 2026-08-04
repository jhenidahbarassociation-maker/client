"use client";

import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TNews } from "@/schema/news.schema";
import { Skeleton } from "antd";
import Image from "next/image";
import { useEffect, useState } from "react";

const NewsDetailsPage = ({ params }: { params: { newsId: string } }) => {
  const [newsData, setNewsData] = useState<TNews>();
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchNews = async () => {
    const response = await axiosQuery({
      url: `/news/detail/${params?.newsId}/`,
      method: "GET",
    });

    if (response.success) {
      setNewsData(response.data);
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
  if (isLoading) {
    return (
      <>
        <SidebarCard title="News Details" isBordered={false} />
        <Skeleton active />
      </>
    );
  }

  return (
    <div>
      <SidebarCard
        customPaddingOnBody="p-0"
        title="News Details"
        isBordered={false}
        isShared={true}
      >
        <div className="flex flex-col justify-center  gap-5 ">
          {newsData?.image ? (
            <Image
              src={newsData.image}
              alt="about image"
              className="w-full h-full object-cover"
              width={1000} // Set to the original width of the image
              height={600} // Set to the original height of the image
              layout="responsive" // Use responsive layout
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,...your_base64_encoded_image..." // Replace with your base64 encoded image
            />
          ) : (
            "no image"
          )}

          {/* title */}
          <h2 className="text-2xl text-[#197659] mb-3 font-normal ">
            {newsData?.title}
          </h2>
          {/* text */}
          <div className="text-sm text-[20px] space-y-3 text-gray-500">
            {/* show html content  */}
            <div
              dangerouslySetInnerHTML={{ __html: newsData?.description || "" }}
            />
          </div>
        </div>
      </SidebarCard>
    </div>
  );
};

export default NewsDetailsPage;
