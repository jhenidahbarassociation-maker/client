"use client";

import SidebarCard from "@/components/ui/SidebarCard";
import MemberCard2 from "@/components/ui/MemberCard2";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { IMember } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const DeadMemberPage = () => {
  const [memberData, setMemberData] = useState<IMember[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchMemberData = async () => {
    const response = await axiosQuery({
      url: "/member/list/",
      method: "GET",
      params: { key: "value" },
    });

    if (response.success) {
      // set only member_status = active
      const activeMember = response.data.results.filter(
        (member: IMember) => member.member_status === "DEAD"
      );
      setMemberData(activeMember);

      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchMemberData();
    setIsLoading(true);
  }, []);

  // is laoding
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  if (isLoading) {
    return (
      <>
        <SidebarCard title="Dead Member" isBordered={false} />
        <div
          className={`grid ${
            memberData.length > 0
              ? "lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2"
              : "grid-cols-1"
          } gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10`}
        >
          {skeletons.map((skeleton, index) => (
            <Skeleton key={index} active />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <SidebarCard title="Dead Showing" isBordered={false} />
      <div
        className={`grid ${
          memberData.length > 0
            ? "lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2"
            : "grid-cols-1"
        } gap-2  justify-center items-center md:px-3 px-2 mb-8 md:mb-10`}
      >
        {/* if no show no active member and if member data show member card */}
        {memberData.length === 0 ? (
          <div className="text-center text-red-500">No dead member found</div>
        ) : (
          memberData.map((member) => (
            <MemberCard2
              key={member.id}
              id={member.id}
              name={member.bangla_name}
              image={member.photo}
            />
          ))
        )}
      </div>
    </>
  );
};

export default DeadMemberPage;
