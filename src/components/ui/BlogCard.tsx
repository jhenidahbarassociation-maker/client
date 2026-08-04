"use client";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarWeek } from "react-icons/fa6";
type BlogCardProps = {
  title: string;
  image: string;
  created_at?: string;
  url?: string;
};

const BlogCard = ({ title, image, created_at, url }: BlogCardProps) => {
  return (
    <div className="flex  md:flex-row gap-4 mb-2 border border-dotted ">
      <div className="flex-[30%] h-32 md:h-16">
        <Image
          src={image}
          alt="Notice"
          className="w-full object-cover h-full "
          width={100}
          height={100}
        />
      </div>
      <div className="flex-[70%] space-y-2">
        <Link href={`${url}`}>
          <h2 className="text-[14px] md:text-[16px] font-normal max-h-9 leading-[1.2] overflow-hidden">
            {title}
          </h2>
        </Link>
        <p className="mt-1 flex gap-1 items-center text-[#53869e] text-[10px] md:text-[11px] font-bold">
          <FaCalendarWeek className="text-[10px] md:text-[11px]" />{" "}
          <span>{moment(created_at).format("DD/MM/YYYY")}</span>
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
