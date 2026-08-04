"use client";
import MemberCard from "@/components/ui/MemberCard";
import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { ICommittee, IMember } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const SubCommitteeDetailsPage = ({
  params,
}: {
  params: { exComm: string };
}) => {
  const [committeeData, setCommitteeData] = useState<ICommittee[]>([]);
  const [memberData, setMemberData] = useState<IMember[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // fetch committe data
  const fetchCommitteData = async () => {
    try {
      setIsLoading(true);

      const response = await axiosQuery({
        url: `/committee/list/`,
        method: "GET",
      });

      if (response.success) {
        setCommitteeData(response.data.results);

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

  // fetch member data
  const fetchMemberData = async () => {
    try {
      setIsLoading(true);

      const response = await axiosQuery({
        url: `/member/list/`,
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
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchCommitteData();
    fetchMemberData();
    setIsLoading(true);
  }, []);

  // get member name and photo  from id
  const getMemberInfo = (id: number, data: string) => {
    const member = memberData.find((member) => member.id === id);
    if (data === "name") {
      return member ? member.eng_name : "N/A";
    }
    if (data === "photo") {
      return member ? member.photo : "https://placehold.co/80x80.png";
    }
    if (data === "id") {
      return member ? member.id : "";
    }
    return member;
  };

  // is laoding
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  // get the year range from params
  const paramsYearRange = params.exComm.replace(/^EC-/, "");
  // filter committee data by year range
  const filteredCommitteeData = committeeData.filter((committee) => {
    const yearRange = committee.year_range;
    return (
      committee.committee_status === "EX_EXECUTIVE_COMMITTEE" &&
      yearRange.includes(paramsYearRange)
    );
  });

  return (
    <>
      <div className="w-full md:w-3/4 px-4">
        <SidebarCard
          title={decodeURIComponent(params.exComm.replace(/-/g, " "))}
          isBordered={false}
        />
        <div className="flex justify-evenly mx-auto ">
          {isLoading
            ? skeletons
            : filteredCommitteeData.map((committe) => {
                if (
                  committe.title === "President In Charge" ||
                  committe.title === "General Secretary In Charge"
                ) {
                  return (
                    <MemberCard
                      key={committe.id}
                      image={getMemberInfo(committe.member, "photo") as string}
                      name={getMemberInfo(committe.member, "name") as string}
                      id={getMemberInfo(committe.member, "id") as number}
                      link={`/member/${getMemberInfo(committe.member, "id")}`}
                      designation={
                        "Member, " +
                        `${committe.committee_status.replace(/_/g, " ")} (${
                          committe.title
                        })`
                      }
                    />
                  );
                }
              })}
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[10px] mt-10 justify-center items-center">
          {isLoading
            ? skeletons
            : filteredCommitteeData.map((committe) => {
                if (
                  committe.title !== "President In Charge" &&
                  committe.title !== "General Secretary In Charge"
                ) {
                  return (
                    <MemberCard
                      key={committe.id}
                      image={getMemberInfo(committe.member, "photo") as string}
                      name={getMemberInfo(committe.member, "name") as string}
                      id={getMemberInfo(committe.member, "id") as number}
                      link={`/member/${getMemberInfo(committe.member, "id")}`}
                      designation={
                        "Member, " +
                        `${committe.committee_status.replace(/_/g, " ")} (${
                          committe.title
                        })`
                      }
                    />
                  );
                }
              })}
        </div>
      </div>
    </>
  );
};

export default SubCommitteeDetailsPage;
