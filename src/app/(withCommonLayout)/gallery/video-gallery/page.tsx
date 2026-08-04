"use client";
import SidebarCard from "@/components/ui/SidebarCard";
import VideoCard from "@/components/ui/VideoCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TVideos } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

export const memberData2 = [
  {
    id: 1,
    title: "এ বি এম শাহাদাত হোসেন",
    url: "https://youtu.be/qhll3DXuLHI?si=nz6_Eyj9MsxbmD3x",
  },
  {
    id: 2,
    title: "এ বি এম শাহাদাত হোসেন",
    url: "https://youtu.be/qhll3DXuLHI?si=nz6_Eyj9MsxbmD3x",
  },
  {
    id: 3,
    title: "এ বি এম শাহাদাত হোসেন",
    url: "https://youtu.be/qhll3DXuLHI?si=nz6_Eyj9MsxbmD3x",
  },
];

const VideoGalleryPage = () => {
  const [videoGalleryData, setVideoGalleryData] = useState<TVideos[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchVideoGallery = async () => {
    const response = await axiosQuery({
      url: "/gallery/videos/",
      method: "GET",
      params: { key: "value" },
    });

    if (response.success) {
      setVideoGalleryData(response.data.results);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchVideoGallery();
    setIsLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  if (isLoading) {
    return (
      <>
        <SidebarCard title="Video Gallery" isBordered={false} />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10">
          {skeletons.map((skeleton, index) => (
            <Skeleton key={index} active />
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <SidebarCard title="Video Gallery" isBordered={false} />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10">
        {videoGalleryData?.map((member) => (
          <VideoCard key={member.id} {...member} />
        ))}
      </div>
    </div>
  );
};

export default VideoGalleryPage;
