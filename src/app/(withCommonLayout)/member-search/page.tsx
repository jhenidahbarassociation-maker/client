"use client";

import MemberCard from "@/components/ui/MemberCard";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { IMember } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const MemberSearch = () => {
  const [memberData, setMemberData] = useState<IMember[] | null>([]);
  const [isLoading, setLoading] = useState(true);

  // Default searchParams extracted from URL
  const [searchParams, setSearchParams] = useState({
    member_id: "",
    phone: "",
    eng_name: "",
    bangla_name: "",
    blood_group: "",
  });

  // Fetch member data
  const fetchMemberData = async () => {
    setLoading(true);
    try {
      const { member_id, phone, bangla_name, eng_name, blood_group } =
        searchParams;
      const response = await axiosQuery({
        url: `/member/list/?member_id=${member_id}&phone=${phone}&eng_name=${eng_name}&bangla_name=${bangla_name}&blood_group=${blood_group}`,
        method: "GET",
      });

      if (response.success) {
        setMemberData(response.data.results);
        console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Extract searchParams from URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;
      const url = new URL(currentUrl);

      // Extract all params and set state
      const params = {
        member_id: url.searchParams.get("member_id") || "",
        phone: url.searchParams.get("phone") || "",
        eng_name: url.searchParams.get("name") || "",
        bangla_name: url.searchParams.get("bangla_name") || "",
        blood_group: url.searchParams.get("blood_group") || "",
      };

      setSearchParams(params);
    }
  }, []);

  // Fetch data when searchParams change
  useEffect(() => {
    if (Object.values(searchParams).some((value) => value)) {
      console.log("searchParams", searchParams);
      fetchMemberData();
    }
  }, [searchParams]);

  // Loading skeletons
  const skeletons = Array.from({ length: 2 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  return (
    <div>
      <SidebarCard title="Search Member" isBordered={false}>
        <div className="flex items-center gap-5 md:p-3 p-2">
          {isLoading ? (
            skeletons
          ) : memberData && memberData.length > 0 ? (
            memberData.map((member) => (
              <MemberCard
                key={member.id}
                image={member.photo}
                name={member.eng_name}
                id={member.id}
                link={`/member/${member.id}`}
                btnTitle="Detail"
                isShowIdtitle
              />
            ))
          ) : (
            <div className="flex justify-center items-center h-60 w-full">
              <p className="text-red-600">
                No member found. Please refine your search.
              </p>
            </div>
          )}
        </div>
      </SidebarCard>
    </div>
  );
};

export default MemberSearch;
