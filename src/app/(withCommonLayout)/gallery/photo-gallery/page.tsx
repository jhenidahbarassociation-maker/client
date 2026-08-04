"use client";

import GalleryCard from "@/components/ui/GalleryCard";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TPhotoGallery } from "@/schema/gallery.schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const PhotoGalleryPage = () => {
  const [photoGalleryData, setPhotoGalleryData] = useState<TPhotoGallery[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchPhotoGallery = async () => {
    const response = await axiosQuery({
      url: "/gallery/images/",
      method: "GET",
      params: { key: "value" },
    });

    if (response.success) {
      setPhotoGalleryData(response.data.results);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchPhotoGallery();
    setIsLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  if (isLoading) {
    return (
      <>
        <SidebarCard title="Photo Gallery" isBordered={false} />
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
      <SidebarCard title="Photo Gallery " isBordered={false} />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 lg:gap-7 md:gap-6 gap-5  justify-center  md:px-3 px-2 mb-8 md:mb-10 p-3">
        {photoGalleryData.map((folder) => (
          <GalleryCard key={folder.id} {...folder} />
        ))}
      </div>
    </div>
  );
};

export default PhotoGalleryPage;
