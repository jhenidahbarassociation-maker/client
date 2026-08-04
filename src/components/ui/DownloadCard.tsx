import { DownloadCardProps } from "@/types";
import { FaDownload } from "react-icons/fa6";

const DownloadCard = ({ title, link }: DownloadCardProps) => {
  return (
    <div className="flex text-[#337ab7] hover:text-[#444] items-center py-1 leading-6 px-3 gap-2 bg-[#dfe8e8] rounded-md mb-1">
      <FaDownload />
      <a href={link} className="text-sm   font-normal ">
        {title}
      </a>
    </div>
  );
};

export default DownloadCard;
