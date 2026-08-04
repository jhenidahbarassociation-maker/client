"use client";

import SidebarCard from "@/components/ui/SidebarCard";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { ICommittee, IMember, TSpeach } from "@/schema";
import { Skeleton } from "antd";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface TSpeechData {
  committee: string;
  title: string;
  description: string;
  image: string;
  name: string;
}

const SpeechPage: React.FC = () => {
  const params = useParams(); // Access the dynamic route params
  const id = params.id; // Extract the id from the params

  const [committeeData, setCommitteeData] = useState<ICommittee[]>([]);
  const [memberData, setMemberData] = useState<IMember[]>([]);
  const [speachData, setSpeachData] = useState<TSpeach[]>([]);
  const [isSpeachLoading, setSpeachLoading] = useState(false);
  const [filteredSpeech, setFilteredSpeech] = useState<TSpeechData>();

  // fetch committe data
  const fetchCommitteData = async () => {
    try {
      const response = await axiosQuery({
        url: `/committee/list/`,
        method: "GET",
      });

      if (response.success) {
        setCommitteeData(response.data.results);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // fetch member data
  const fetchMemberData = async () => {
    try {
      const response = await axiosQuery({
        url: `/member/list/`,
        method: "GET",
      });

      if (response.success) {
        setMemberData(response.data.results);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // fetch speach data
  const fetchSpeachData = async () => {
    try {
      setSpeachLoading(true);

      const response = await axiosQuery({
        url: `/speech/`,
        method: "GET",
      });

      if (response.success) {
        setSpeachData(response.data.results);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setSpeachLoading(false);
    }
  };

  useEffect(() => {
    fetchCommitteData();
    fetchMemberData();
    fetchSpeachData();
  }, []);

  useEffect(() => {
    const speech = speachData.find((speach) => String(speach.id) === id);
    const committee = committeeData.find(
      (committee) => committee.id === speech?.committee
    );
    const member = memberData.find((member) => member.id === committee?.member);

    const finalData = {
      image: member?.photo,
      name: member?.eng_name,
      title:
        committee?.committee_status?.replace(/_/g, " ") +
        " " +
        committee?.title,
      description: speech?.description,
    };
    setFilteredSpeech(finalData as any);
  }, [speachData, id, committeeData, memberData]);

  console.log("committeeData data ==>", committeeData);

  if (isSpeachLoading) {
    return (
      <>
        <Skeleton />
        <Skeleton />
      </>
    );
  }

  return (
    <div>
      <SidebarCard
        customPaddingOnBody="p-4"
        title="Secretary Speech"
        isBordered={true}
      >
        {/* Image Section */}
        <div className="sm:float-left w-full sm:w-[400px] sm:h-[415px] sm:min-h-[415px] border-[10px] border-[#ccc] mb-4 sm:mb-2 sm:mr-5">
          {filteredSpeech?.image ? (
            <Image
              src={filteredSpeech?.image}
              alt="about image"
              width={400}
              height={415}
              className="w-full h-full object-cover"
            />
          ) : (
            "No Image Found"
          )}
        </div>

        {/* Content Section */}
        <div>
          {/* title and name */}
          <div className="text-center pt-8">
            <h2 className="uppercase md:text-xl font-semibold text-[#373a97]">
              {filteredSpeech?.name}
            </h2>
            <p className="mb-8">{filteredSpeech?.title}</p>
          </div>
          <p className="text-justify leading-[1.5rem]">
            {filteredSpeech?.description}
          </p>
        </div>
      </SidebarCard>
    </div>
  );
};

export default SpeechPage;
