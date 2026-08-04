import Image from "next/image";
import Link from "next/link";

interface MemberCardProps {
  name?: string;
  id?: number;
  designation?: string;
  image?: string;
  speech?: string;
  link: string;
  btnTitle?: string;
  isShowIdtitle?: boolean;
}
const MemberCard: React.FC<MemberCardProps> = ({
  name,
  id,
  designation,
  image,
  speech,
  btnTitle,
  link,
  isShowIdtitle,
}) => {
  return (
    <Link href={link} className=" w-full h-full  ">
      <div className="shadow-lg border border-[#00000020] rounded-2xl overflow-hidden bg-white max-w-sm mx-auto w-full h-full relative z-0 flex-none p-3 md:p-4 ">
        <div className="group">
          <div className="my-5 mx-auto rounded-lg">
            {image ? (
              <Image
                src={image}
                width={120}
                height={120}
                alt="member image"
                className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-cover rounded-full mx-auto shadow-[0_0_0_2px_rgba(25,43,54,0.2)] transition-shadow duration-300 ease-in-out group-hover:shadow-[0_0_0_12px_rgba(0,0,0,0.1)]"
              />
            ) : (
              "no image"
            )}
          </div>
          <div className="mt-4 text-center">
            {speech ? (
              <h3 className="text-xl font-bold mt-5 mb-2   text-[#337ab7]  transition-colors duration-300 ease-in-out">
                {name}
              </h3>
            ) : (
              <h3 className="text-base mt-5 mb-3 sm:text-[16px] font-normal text-[#337ab7]  transition-colors duration-300 ease-in-out">
                {name}
              </h3>
            )}

            <h4 className="text-[12px] sm:text-[14px] leading-0 font-semibold lg:text-[16px] text-[#3BACB6]">
              {designation}
            </h4>
          </div>
          {speech && (
            <div className="mt-2 text-justify">
              <p className="text-sm leading-0  lg:text-[16px]">{speech}</p>
            </div>
          )}
          {isShowIdtitle && (
            <h4 className="text-[12px] sm:text-lg leading-0 font-normal  text-[#464545] text-center">
              <span className="font-semibold"> Member id:</span>
              <span className="text-[#337ab7] font-semibold"> {id}</span>
            </h4>
          )}
          {link && (
            <div className="mt-4 text-center">
              <button className="bg-primary rounded-lg px-4 py-1 hover:bg-secondary text-white font-semibold transition-all duration-300">
                {btnTitle || "Read More"}
              </button>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MemberCard;
