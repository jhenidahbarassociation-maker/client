"use client";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TNotice } from "@/schema/news.schema";
import { Skeleton } from "antd";
import Image from "next/image";
import { useEffect, useState } from "react";

const NoticeDetailsPage = ({ params }: { params: { noticeId: string } }) => {
  const [NoticeData, setNoticeData] = useState<TNotice>();
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchNotice = async () => {
    const response = await axiosQuery({
      url: `/notice/detail/${params?.noticeId}/`,
      method: "GET",
    });

    if (response.success) {
      setNoticeData(response.data);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchNotice();
    setIsLoading(true);
  }, []);

  // is laoding
  if (isLoading) {
    return (
      <>
        <SidebarCard title="Notice Details" isBordered={false} />
        <Skeleton active />
      </>
    );
  }

  // const noticeDetails = {
  //   id: "3", // Changed 'key' to 'id'
  //   title:
  //   date: "2023-07-31",
  //   attachment:
  //     "https://dhakabarassociation.com/assets/NoticePhoto/AugustMonthProgram_20230731192410.jpg",
  // };
  return (
    <div>
      <SidebarCard title="Notice Details" isBordered={false} isShared={true}>
        <div className="flex flex-col justify-center items-center gap-5 md:p-3 p-2">
          <div>
            <h2 className="text-sm mb-3 font-normal ">{NoticeData?.title}</h2>
            {NoticeData?.image ? (
              <Image
                src={NoticeData?.image}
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
              "no Attachment"
            )}
          </div>
          {/* download button */}
        </div>
        {/* <DownloadButton href={NoticeData?.image} /> */}
      </SidebarCard>
    </div>
  );
};

export default NoticeDetailsPage;
