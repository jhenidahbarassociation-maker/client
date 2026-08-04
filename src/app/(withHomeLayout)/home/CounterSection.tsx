"use client";

import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { IHomeCounter } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";
import { FaUser, FaMale, FaFemale } from "react-icons/fa";

const CounterSection = () => {
  const [data, setData] = useState<IHomeCounter>();
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/dashboard/home_data/`,
        method: "GET",
        params: {},
      });

      if (response.success) {
        setData(response.data);

        console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    setIsLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 5 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  if (isLoading) {
    return (
      <>
        <div className="py-10  container mx-auto px-4">
          <div className="grid  md:grid-cols-6 grid-cols-1 gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10">
            {skeletons.map((skeleton, index) => (
              <Skeleton key={index} active />
            ))}
          </div>
        </div>
      </>
    );
  }

  const counterData = [
    {
      icon: <FaUser size={40} />,
      count: data?.total_member,
      label: "Total Member",
    },
    {
      icon: <FaMale size={40} />,
      count: data?.male_member,
      label: "Male Member",
    },
    {
      icon: <FaFemale size={40} />,
      count: data?.female_member,
      label: "Female Member",
    },
    { icon: <FaUser size={40} />, count: data?.committee, label: "Committee" },
    {
      icon: <FaUser size={40} />,
      count: data?.ex_committee,
      label: "Ex Committee",
    },
  ];

  return (
    <div className="bg-[#EDECEC]">
      <div className="py-10  container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {counterData.map((data, index) => (
            <div
              key={index}
              className="bg-white  p-4 border border-gray-300 rounded-lg flex flex-col items-center justify-center shadow-md"
            >
              <span className="text-[#b1b1b1]">{data.icon}</span>
              <p className="text-3xl  font-bold mb-1 mt-2">{data.count}</p>
              <h3 className=" font-semibold">{data.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CounterSection;
