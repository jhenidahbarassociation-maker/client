"use client";
import bannerImg from "@/assets/banner-image.jpg";
import Image from "next/image";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { IMember } from "@/schema";
import { Skeleton } from "antd";
import { useEffect, useState } from "react";

const MemberDetails = ({ memberId }: { memberId: string }) => {
  const [memberDetails, setMemberDetails] = useState<IMember>();
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchMemberDetails = async () => {
    const response = await axiosQuery({
      url: `/member/details/${memberId}`,
      method: "GET",
    });

    console.log("response ==>", response);

    if (response.success) {
      setMemberDetails(response.data);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchMemberDetails();
    setIsLoading(true);
  }, []);

  // is laoding
  if (isLoading) {
    return (
      <>
        <Skeleton active />
        <Skeleton active />
        <Skeleton loading active />
      </>
    );
  }

  console.log("memberDetails data ==>", memberDetails);

  return (
    <div className=" group shadow-lg mb-5 lg:mb-0 rounded-lg bg-white">
      {/* banner image */}
      <div className="banner relative">
        <Image
          src={bannerImg?.src}
          alt="Member Profile"
          width={850}
          height={186}
          className="w-full h-full object-cover"
        />
        <div className="absolute w-28 h-28 md:w-40 md:h-40 top-[53%] left-1/2 transform   -translate-x-1/2 ">
          {memberDetails?.photo ? (
            <Image
              src={memberDetails?.photo}
              alt="Member Profile"
              width={555}
              height={300}
              className="rounded-full w-full h-full object-cover border border-gray-300 shadow-[0_0_0_2px_rgba(154,154,154,0.4)] transition-shadow duration-300 ease-in-out group-hover:shadow-[0_0_0_12px_rgba(154,154,154,0.2)]"
            />
          ) : (
            <p className="rounded-full border border-gray-300 shadow-[0_0_0_2px_rgba(154,154,154,0.4)] transition-shadow duration-300 ease-in-out group-hover:shadow-[0_0_0_12px_rgba(154,154,154,0.2)] w-28 h-28 flex items-center justify-center">
              No photo
            </p>
          )}
        </div>
      </div>

      {/* member details wrapper */}
      <div className="px-3 md:px-8 pt-3 bg-[#ececeb]">
        {/* member details */}
        <div className="flex items-center justify-between border-b pb-4 mb-4">
          <div>
            <h2 className="text-[13px] md:text-[16px] glow-animation font-bold text-[#278ebf] leading-6 ">
              Member ID
            </h2>
            <p>{memberDetails?.member_id}</p>
          </div>
          <div>
            <h2 className="text-[13px] md:text-[16px] glow-animation font-bold text-[#278ebf] leading-6">
              Member Status
            </h2>
            <p className="text-[#08782b]">
              {memberDetails?.member_status.replace("_", " ")}
            </p>
          </div>
        </div>

        {/* member name with designation */}
        <div className=" border-b pb-4 mt-5 text-center">
          <h2 className="text-[18px] md:text-2xl uppercase font-bold text-[#278EBF]">
            {memberDetails?.eng_name}
          </h2>
          <p className="text-[15px] text-[#0A0452]">
            A Proud Member of Dhaka BAR Association
          </p>
        </div>

        {/* contanct detilas */}
        <div className="flex flex-wrap justify-between  py-4">
          {/* phone number */}
          <div className="flex mb-3 gap-[5px] items-center">
            <div className="flex justify-center items-center w-8 h-8 leading-[27px] rounded-full text-center  text-sm text-white bg-[#278ebf] ">
              <PhoneCall className="w-[12px] h-[12px]" />
            </div>
            <p className="m-0">{memberDetails?.phone}</p>
          </div>

          {/* email */}
          <div className="flex mb-3 gap-[5px] items-center">
            <div className="flex justify-center items-center w-8 h-8 leading-[27px] rounded-full text-center  text-sm text-white bg-[#278ebf] ">
              <Mail className="w-[12px] h-[12px]" />
            </div>
            <p className="m-0">{memberDetails?.email}</p>
          </div>

          {/* address */}
          <div className="flex mb-3 gap-[5px] items-center">
            <div className="flex justify-center items-center w-8 h-8 leading-[27px] rounded-full text-center  text-sm text-white bg-[#278ebf] ">
              <MapPin className="w-[12px] h-[12px]" />
            </div>
            <p className="m-0">{memberDetails?.present[0]?.district}</p>
          </div>

          {/* whatsapp */}
          <div className="flex mb-3 gap-[5px] items-center">
            <div className="flex justify-center items-center w-8 h-8 leading-[27px] rounded-full text-center  text-sm text-white bg-[#278ebf] ">
              <FaWhatsapp className="w-[12px] h-[12px]" />
            </div>
            <p className="m-0">{memberDetails?.whatsapp}</p>
          </div>
        </div>

        {/*  bio */}
        {/* <div className="border-b py-6 ">
          <h2 className="text-[20px] text-[#278ebf] text-center m-0 pb-1.5 ">
            Bio Info
          </h2>
          <p className="text-sm md:text-[18px] leading-6 text-[#333] text-center">
            I would like to inform all of you that MD. MOKHLESUR RAHMAN (BADAL),
            S/he has been recognised as a lawyer by BAR Council. We know that
            MD. MOKHLESUR RAHMAN (BADAL) is capable of the position as s/he had
            a good background and provided the experience in this related field.
          </p>
        </div> */}

        <div className="flex flex-wrap py-6 border-b-[1px] border-t-[1px] border-[#d8d7d6]  justify-between lg:mb-6">
          {/* personal information */}
          <div className="w-full lg:w-1/2 mb-4 lg:mb-0">
            <h3 className="text-lg font-medium mb-2">Personal Information</h3>
            {/* table wrapper */}
            <div className="table-wrapper ">
              <table className="w-[60^] text-sm text-left">
                <tbody>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Father Name
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.father_eng_name}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Mother Name
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.mother_name}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Birthday Date
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.bod}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Religion
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.religion}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Gender
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.gender}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Blood Group
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.blood_group}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Nid No
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.nid_number}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      District
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.present[0]?.district}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* present address */}
            <div className="mt-4">
              <h2 className="font-bold text-[#333333] leading-6 pr-2">
                Present Address
              </h2>
              <p className="text-sm md:text-[18px] leading-6 text-[#333] v">
                {memberDetails?.present[0]?.division || ""}
                {", "}
                {memberDetails?.present[0]?.upazila || ""}
                {", "}
                {memberDetails?.present[0]?.house_road || ""}
                {", "}
                {memberDetails?.present[0]?.post_code || ""}
              </p>
            </div>

            {/* parmanent address */}
            <div className="mt-4">
              <h2 className="font-bold text-[#333333] leading-6 pr-2">
                Parmanent Address
              </h2>
              <p className="text-sm md:text-[18px] leading-6 text-[#333] v">
                {memberDetails?.parmanent[0]?.district || ""}
                {", "}
                {memberDetails?.parmanent[0]?.division || ""}
                {", "}
                {memberDetails?.parmanent[0]?.upazila || ""}
                {", "}
                {memberDetails?.parmanent[0]?.village || ""}
              </p>
            </div>
          </div>

          {/* contact information */}
          <div className="w-full lg:w-1/2  border-[#d8d7d6] border-l-[1px] lg:pl-8">
            <h3 className="text-lg font-medium mb-2">Contact Information</h3>
            <div className="table-wrapper ">
              <table className="w-[60^] text-sm text-left">
                <tbody>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Membership Date
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.created_at}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Enrollment Date
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.bar_enroll_date}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Member Category
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.category_name}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Nominee Name
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.nominee_name}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Relation with Nominee
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.relation_nominee}</td>
                  </tr>
                  <tr>
                    <td className="font-bold text-[#333333] leading-6 pr-2">
                      Nominee NID/Birth Certificate
                    </td>
                    <td className="px-2">:</td>
                    <td>{memberDetails?.nominee_nid}</td>
                  </tr>
                </tbody>
              </table>
              <h2 className="text-lg font-medium mb-2">Chamber Address 01</h2>
            </div>
          </div>
        </div>

        {/* share button */}
        <div className="flex py-4 gap-4">
          <div className="flex space-x-3">
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="text-white flex items-center justify-center leading-[40px] bg-[#278ebf] w-10 h-10 rounded-full hover:bg-[#278ebf] transition-all duration-500"
            >
              <FaFacebook size={16} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="text-white flex items-center justify-center leading-[40px] bg-[#278ebf] w-10 h-10 rounded-full hover:bg-[#278ebf] transition-all duration-500"
            >
              <FaTwitter size={16} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="text-white flex items-center justify-center leading-[40px] bg-[#278ebf] w-10 h-10 rounded-full hover:bg-[#278ebf] transition-all duration-500"
            >
              <FaWhatsapp size={16} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="text-white flex items-center justify-center leading-[40px] bg-[#278ebf] w-10 h-10 rounded-full hover:bg-[#278ebf] transition-all duration-500"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetails;
