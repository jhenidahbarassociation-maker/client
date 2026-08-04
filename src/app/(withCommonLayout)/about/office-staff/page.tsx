"use client";
import MemberCard from "@/components/ui/MemberCard";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { IMember } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const OfficeStaffPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [stafData, setStafData] = useState<IMember[]>([]);
  console.log(stafData);
  const fetchMemberData = async () => {
    try {
      setIsLoading(true);

      const response = await axiosQuery({
        url: `/member/list/`,
        method: "GET",
      });

      if (response.success) {
        setStafData(response.data.results);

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
    fetchMemberData();
    setIsLoading(true);
  }, []);

  // is laoding

  if (isLoading) {
    return <Skeleton active />;
  }
  return (
    <div>
      <SidebarCard title="Office Staff List" isBordered={false} />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10">
        {stafData?.map((member) => (
          <MemberCard link="#" key={member.id} {...member} />
        ))}
      </div>
    </div>
  );
};

export default OfficeStaffPage;
