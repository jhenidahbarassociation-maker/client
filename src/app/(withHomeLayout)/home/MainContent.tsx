"use client";
import MemberSearchForm from "@/components/ui/MemberSearchForm";
import BlogCard from "@/components/ui/BlogCard";
import SidebarCard from "@/components/ui/SidebarCard";
import blogImage from "@/assets/notice.webp";
import MemberCard from "@/components/ui/MemberCard";
import financeImage from "@/assets/finance.webp";
import culturalImage from "@/assets/cultural.webp";
import sportsImage from "@/assets/sport.webp";
import Image from "next/image";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";
import { TNews, TNotice } from "@/schema/news.schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { ICommittee, IMember, TEvent, TSpeach } from "@/schema";
import Link from "next/link";

// blog data
export const blogData = [
  {
    title: "বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৪-২০২৫ এর ঘোষণা",
    image: blogImage.src,
    date: "১৫ নভেম্বর ২০২৩",
  },
  {
    title: "বাংলাদেশে নতুন আইন সংস্কার",
    image: blogImage.src,
    date: "৫ ডিসেম্বর ২০২৩",
  },
  {
    title: "কমিউনিটি সার্ভিস দিবস ২০২৪ 2",
    image: blogImage.src,
    date: "২০ জানুয়ারি ২০২৪",
  },
  {
    title: "কমিউনিটি সার্ভিস দিবস ২০২৪ 3",
    image: blogImage.src,
    date: "২০ জানুয়ারি ২০২৪",
  },
  {
    title: "কমিউনিটি সার্ভিস দিবস ২০২৪ 4",
    image: blogImage.src,
    date: "২০ জানুয়ারি ২০২৪",
  },
  {
    title: "কমিউনিটি সার্ভিস দিবস ২০২৪ 5",
    image: blogImage.src,
    date: "২০ জানুয়ারি ২০২৪",
  },
  {
    title: "কমিউনিটি সার্ভিস দিবস ২০২৪ 6",
    image: blogImage.src,
    date: "২০ জানুয়ারি ২০২৪",
  },
];

const MainContent: React.FC = () => {
  const [newsData, setNewsData] = useState<TNews[]>([]);
  const [noticeData, setNoticeData] = useState<TNotice[]>([]);
  const [eventData, setEventData] = useState<TEvent[]>([]);
  const [isEventLoading, setEventIsLoading] = useState(false);
  const [isNewsLoading, setNewsIsLoading] = useState(false);
  const [isNoticeLoading, setNoticeLoading] = useState(false);
  const [committeeData, setCommitteeData] = useState<ICommittee[]>([]);
  const [memberData, setMemberData] = useState<IMember[]>([]);
  const [speachData, setSpeachData] = useState<TSpeach[]>([]);
  const [isSpeachLoading, setSpeachLoading] = useState(false);
  const [isCommitteeLoading, setCommitteeLoading] = useState(false);

  // fetch news data
  const fetchNewsData = async () => {
    setNewsIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/news/list/`,
        method: "GET",
      });

      if (response.success) {
        setNewsData(response.data.results);

        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setNewsIsLoading(false);
    }
  };

  // fetch notice data
  const fetchNoticeData = async () => {
    setNoticeLoading(true);
    try {
      const response = await axiosQuery({
        url: `/notice/list/`,
        method: "GET",
      });

      if (response.success) {
        setNoticeData(response.data.results);

        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setNoticeLoading(false);
    }
  };

  // fetch notice data
  const fetchEventData = async () => {
    setEventIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/event/list/`,
        method: "GET",
      });

      if (response.success) {
        setEventData(response.data.results);

        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setEventIsLoading(false);
    }
  };

  // fetch committe data
  const fetchCommitteData = async () => {
    try {
      setCommitteeLoading(true);

      const response = await axiosQuery({
        url: `/committee/list/`,
        method: "GET",
      });

      if (response.success) {
        setCommitteeData(response.data.results);

        // console.log("Committee Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching Committee data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching Committee data:", error);
    } finally {
      setCommitteeLoading(false);
    }
  };

  // fetch member data
  const fetchMemberData = async () => {
    try {
      setCommitteeLoading(true);

      const response = await axiosQuery({
        url: `/member/list/`,
        method: "GET",
      });

      if (response.success) {
        setMemberData(response.data.results);

        // console.log("Member Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching Member data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching Member data:", error);
    } finally {
      setCommitteeLoading(false);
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
        // console.log("Speach fetched successfully:", response.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setSpeachLoading(false);
    }
  };

  useEffect(() => {
    fetchNewsData();
    fetchNoticeData();
    fetchCommitteData();
    fetchMemberData();
    fetchSpeachData();
    fetchEventData();
  }, []);

  // get member name and photo  from id
  const getMemberInfo = (id: number | any, data: string) => {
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
    if (data === "status") {
      return member ? member.status : "";
    }

    return member;
  };

  // get member from commite id
  const getMemberInfoFromCommiteId = (committeId: number) => {
    const committee = committeeData.find(
      (committee) => committee.id === committeId
    );
    const member = memberData.find((member) => member.id === committee?.member);
    return {
      committee,
      member,
    };
  };

  // get commite partial info
  // const getCommitteeInfo: ICommittee = (id: number, data: string) => {
  //   const committee = committeeData.find((member) => member.id === id);
  //   if (data === "status") {
  //     return committee ? committee.committee_status : "N/A";
  //   }
  //   if (data === "title") {
  //     return committee ? committee.title : "N/A";
  //   }
  //   if (data === "member") {
  //     return committee ? committee.member : "N/A";
  //   }

  //   return committee;
  // };

  // is laoding
  const skeletons = Array.from({ length: 2 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  return (
    <div className="flex flex-wrap px-5 mt-10">
      {/* left side */}
      <div className="w-full md:w-1/4  px-4 ">
        {/* member search */}
        <SidebarCard title="Member Search">
          <MemberSearchForm />
        </SidebarCard>

        {/* Search Voter No */}
        {/* <SidebarCard title="Search Voter No">
          <VoterSearchForm />
        </SidebarCard> */}

        {/* notice  */}
        {/* <SidebarCard isScrollable title="Notice">
          {blogData?.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </SidebarCard> */}

        {/* News */}
        <SidebarCard isScrollable title="Event">
          {/* Show skeletons while news is loading */}
          {isEventLoading ? (
            skeletons
          ) : newsData?.length > 0 ? (
            // Show news data if length is greater than 0
            eventData.map((event) => (
              <BlogCard
                key={event?.id}
                url={`/event/${event?.id}/`}
                {...event}
              />
            ))
          ) : (
            // Show "No data found" if newsData length is 0
            <p>No event found</p>
          )}
        </SidebarCard>

        {/* News */}
        <SidebarCard isScrollable title="News">
          {/* Show skeletons while news is loading */}
          {isNewsLoading ? (
            skeletons
          ) : newsData?.length > 0 ? (
            // Show news data if length is greater than 0
            newsData.map((news) => (
              <BlogCard key={news?.id} url={`/news/${news?.id}/`} {...news} />
            ))
          ) : (
            // Show "No data found" if newsData length is 0
            <p>No news found</p>
          )}
        </SidebarCard>

        {/* notice */}
        <SidebarCard isScrollable title="Notice">
          {/* Show skeletons while news is loading */}
          {isNoticeLoading ? (
            skeletons
          ) : newsData?.length > 0 ? (
            // Show news data if length is greater than 0
            noticeData?.map((item) => (
              <BlogCard key={item?.id} url={`/notice/${item?.id}/`} {...item} />
            ))
          ) : (
            // Show "No data found" if newsData length is 0
            <p>No Notice found</p>
          )}
        </SidebarCard>

        {/* Committee */}
        {/* <Committee title="Discipline Committee #1" borderColor="red" />
        <Committee title="Discipline Committee #2" borderColor="#008000" />
        <Committee title="Discipline Committee #3" borderColor="yellow" />
        <Committee title="Discipline Committee #4" borderColor="purple" />
        <Committee title="Discipline Committee #5" borderColor="teal" />
        <Committee title="Discipline Committee #6" borderColor="olive" /> */}
      </div>

      {/* middle side */}
      <div className="w-full md:w-2/4 px-4 mb-5">
        <SidebarCard title="Executive Committee 2024-25" isBordered={false} />
        <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-5 mx-auto ">
          {isCommitteeLoading
            ? skeletons
            : committeeData.map((committe) => {
                if (
                  committe.title === "President In Charge" ||
                  committe.title === "General Secretary In Charge"
                ) {
                  console.log("committe", committe);
                  return (
                    <MemberCard
                      key={committe.id}
                      image={getMemberInfo(committe.id, "photo") as string}
                      name={getMemberInfo(committe.id, "name") as string}
                      id={getMemberInfo(committe.id, "id") as number}
                      link={`/member/${getMemberInfo(committe.id, "id")}`}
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
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2 mt-10 justify-center items-center">
          {isCommitteeLoading
            ? skeletons
            : committeeData.map((committe) => {
                if (
                  committe.title !== "President In Charge" &&
                  committe.title !== "General Secretary In Charge"
                ) {
                  return (
                    <MemberCard
                      key={committe.id}
                      image={getMemberInfo(committe.id, "photo") as string}
                      name={getMemberInfo(committe.id, "name") as string}
                      id={getMemberInfo(committe.id, "id") as number}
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

      {/* right side */}
      <div className="w-full md:w-1/4 px-4">
        {/* president speech */}

        {isSpeachLoading
          ? skeletons
          : speachData?.map((speech) => (
              <SidebarCard
                key={speech?.id}
                title={speech?.speech_person_title + " SPEACH"}
                isBordered={false}
              >
                <MemberCard
                  speech={speech?.description}
                  image={
                    getMemberInfoFromCommiteId(speech?.committee)?.member
                      ?.photo as string
                  }
                  name={
                    getMemberInfoFromCommiteId(speech?.committee)?.member
                      ?.eng_name as string
                  }
                  id={
                    getMemberInfoFromCommiteId(speech?.committee)?.member
                      ?.id as number
                  }
                  link={`/speech/${speech.id}`}
                  designation={
                    "Member, " +
                    `${getMemberInfoFromCommiteId(
                      speech?.committee
                    )?.committee?.committee_status.replace(/_/g, " ")} (${
                      getMemberInfoFromCommiteId(speech?.committee)?.committee
                        ?.title
                    })`
                  }
                />
              </SidebarCard>
            ))}

        {/* Finance Department */}
        <SidebarCard customPaddingOnBody="p-[5px]" title="Finance Department">
          <Link href={"/finance-department"}>
            <Image
              src={financeImage?.src}
              width={400}
              height={400}
              alt="finance"
              className="rounded-md w-full "
            />
          </Link>
        </SidebarCard>
        {/* Library Department */}
        {/* <SidebarCard customPaddingOnBody="p-[5px]" title="Library Department">
          <Image
            src={libraryImage.src}
            width={400}
            height={400}
            alt="library"
            className="rounded-md"
          />
        </SidebarCard> */}
        {/* Cultural Department */}
        <SidebarCard customPaddingOnBody="p-[5px]" title="Cultural Department">
          <Link href={"/cultural-department"}>
            <Image
              src={culturalImage?.src}
              width={400}
              height={400}
              alt="cultural"
              className="rounded-md w-full"
            />
          </Link>
        </SidebarCard>
        {/* Sports Department */}
        <SidebarCard customPaddingOnBody="p-[5px]" title="Sports Department">
          <Link href={"/sport-department"}>
            <Image
              src={sportsImage?.src}
              width={400}
              height={400}
              alt="sports"
              className="rounded-md w-full"
            />
          </Link>
        </SidebarCard>

        {/* importtane download */}
        {/* <SidebarCard customPaddingOnBody="p-[5px]" title="Important Forms">
          {donwloadFormLinks.map((link) => (
            <DownloadCard key={link.title} {...link} />
          ))}
        </SidebarCard> */}

        {/* <div className="bg-white shadow-md"> */}
        {/* important links */}
        <SidebarCard title="Important Links">
          <ul className="list-disc pl-5">
            <li>
              <a
                href="https://www.barcouncil.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                Bangladesh BAR Council
              </a>
            </li>
            <li>
              <a
                href="http://www.supremecourt.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                Supreme Court of Bangladesh
              </a>
            </li>
            <li>
              <a
                href="http://www.lawjusticediv.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                Law and Justice Division
              </a>
            </li>
            <li>
              <a
                href="http://bdlaws.minlaw.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                Laws of Bangladesh
              </a>
            </li>
            <li>
              <a
                href="https://bangladesh.gov.bd/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500"
              >
                Bangladesh National Portal
              </a>
            </li>
          </ul>
        </SidebarCard>
        {/* </div> */}
      </div>
    </div>
  );
};

export default MainContent;
