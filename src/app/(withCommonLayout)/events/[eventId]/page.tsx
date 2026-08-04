"use client";

import DownloadButton from "@/components/ui/DownloadButton";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TEvent } from "@/schema";
import { Skeleton } from "antd";
import Image from "next/image";
import { useEffect, useState } from "react";

// get nextjs params
const EventDetailsPage = ({ params }: { params: { eventId: string } }) => {
  const [eventData, setEventData] = useState<TEvent>();
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchEvent = async () => {
    const response = await axiosQuery({
      url: `/event/detail/${params.eventId}/`,
      method: "GET",
    });

    if (response.success) {
      setEventData(response.data);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchEvent();
    setIsLoading(true);
  }, []);

  // const handleDownload = (url: string) => {
  //   // Create an anchor element
  //   const link = document.createElement("a");
  //   link.href = url;
  //   link.download = url.split("/").pop() || "download"; // Extract file name from URL
  //   document.body.appendChild(link);

  //   // Simulate a click to trigger download
  //   link.click();

  //   // Remove the link from the DOM
  //   document.body.removeChild(link);
  // };

  // is laoding
  if (isLoading) {
    return (
      <>
        <Skeleton active />
      </>
    );
  }

  // console.log("eventData", eventData);

  return (
    <div>
      <SidebarCard title="Event Details" isBordered={false} isShared={true}>
        <div className="flex flex-col   gap-5 md:p-3 p-2">
          <div>
            <h2 className="text-sm mb-3 font-normal ">{eventData?.title}</h2>
            {eventData?.image ? (
              <Image
                src={eventData.image}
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
          </div>

          {/* download button */}
        </div>
        <DownloadButton href={eventData?.image || ""} />
      </SidebarCard>
    </div>
  );
};

export default EventDetailsPage;
