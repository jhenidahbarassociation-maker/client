"use client";
import Image from "next/image";
import { FaCalendarWeek } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { TEvent } from "@/schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { Skeleton } from "antd";
import moment from "moment";
import Link from "next/link";

const EventCard = () => {
  const [data, setData] = useState<TEvent>();
  const [isLoading, setLoading] = useState(false);

  const fetchNewsData = async () => {
    setLoading(true);
    try {
      const response = await axiosQuery({
        url: `/event/list/`,
        method: "GET",
      });

      if (response.success) {
        setData(response.data.results[1]);

        console.log("Data fetched event successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewsData();
    setLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 2 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  // if loading
  if (isLoading) {
    return <>{skeletons}</>;
  }

  function calculateTimeDifference(targetDateStr: string) {
    // Parse the target date
    const targetDate = moment(targetDateStr);

    // Get the current date
    const currentDate = moment();

    // Calculate the difference
    const duration = moment.duration(targetDate.diff(currentDate));

    // Extract days and hours
    const days = Math.floor(duration.asDays());
    const hours = duration.hours();

    // Return the result as a formatted string
    return `${days} days ${hours} hours`;
  }

  return (
    <div className="flex flex-col  mb-2  rounded-lg ">
      <div className="flex-[30%] h-32 md:h-16">
        <Link href={`/events/${data?.id}`}>
          <Image
            src={data?.image || ""}
            alt="Notice"
            className="w-full object-cover h-full "
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex-[70%] space-y-2">
        <Link href={`/events/${data?.id}`}>
          <h2 className="text-lg font-normal text-[#4AAAD8]">
            Time Left {calculateTimeDifference(data?.function_date as string)}
          </h2>
        </Link>
        <h2 className="text-[14px] md:text-[16px] font-normal max-h-9 leading-[1.2] overflow-hidden">
          {data?.title}
        </h2>
        <p className="mt-1 flex gap-1 items-center text-[#53869e] text-[10px] md:text-[11px] font-bold">
          <FaCalendarWeek className="text-[10px] md:text-[11px]" />{" "}
          <span>{moment(data?.created_at).format("DD MMMM YYYY")} </span>
        </p>
      </div>
    </div>
  );
};

export default EventCard;
