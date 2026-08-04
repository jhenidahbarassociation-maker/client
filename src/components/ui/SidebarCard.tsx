"use client";
import React, { useEffect, useState } from "react";
import { FaFacebook, FaTwitter, FaWhatsapp, FaLinkedin } from "react-icons/fa";

interface SidebarCardProps {
  title: string;
  children?: React.ReactNode;
  isScrollable?: boolean;
  isBordered?: boolean;
  isShared?: boolean;
  customPaddingOnBody?: string;
}

const SidebarCard: React.FC<SidebarCardProps> = ({
  title,
  children,
  isScrollable = false,
  isBordered = true,
  isShared = false,
  customPaddingOnBody = "",
}) => {
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  // console.log("currentUrl", currentUrl);

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      currentUrl
    )}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      currentUrl
    )}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      currentUrl
    )}`,
  };

  return (
    <div
      className={`group overflow-hidden  ${
        isBordered &&
        "rounded-[3px] border-b-2 border-l-2 border-r-2 border-gray-300"
      } mb-5 rounded`}
    >
      {/* Title with hover effects */}
      <h2
        className="
          relative font-bold text-white border
          before:absolute before:top-0 before:bottom-0 before:right-[-10%]
          before:bg-[#E8E8E891] before:w-[130%] before:h-full  
          before:transition-all before:duration-1000 before:z-[-2]  before:rounded-tr-[3px] before:rounded-tb-[3px]
          
          after:z-[-1] after:rounded-tb-[3px] after:rounded-tl-[3px] after:rounded-tb-[3px]
          after:absolute after:top-0 after:left-[-9%] after:bg-[#4aaad8]
          after:w-3/4 after:h-full after:transform after:skew-x-[-30deg] 
          after:transition-all after:duration-[2000ms] after:ease-linear
          group-hover:after:w-[119%]

          z-[0] px-2 py-1 text-lg capitalize
        "
      >
        {title}
      </h2>

      {/* Children Content */}
      {children && (
        <div
          className={` ${
            customPaddingOnBody ? customPaddingOnBody : "px-2 py-3"
          } ${isScrollable && "overflow-y-scroll custom-scrollbar"} ${
            isShared && "border mt-3 border-gray-300 rounded p-3"
          }`}
        >
          {children}

          {/* Share Buttons */}
          {isShared && (
            <div className="px-3 py-5 mb-5">
              <h3 className="font-semibold text-primary  mb-3 text-2xl">
                Share
              </h3>
              <div className="flex space-x-3">
                <a
                  href={shareUrls.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white flex items-center justify-center leading-[40px] bg-blue-600 w-10 h-10 hover:bg-blue-700 transition-all duration-500"
                >
                  <FaFacebook size={20} />
                </a>
                <a
                  href={shareUrls.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white flex items-center justify-center leading-[40px] bg-[#00acee]/80 w-10 h-10 hover:bg-[#00acee] transition-all duration-500"
                >
                  <FaTwitter size={20} />
                </a>
                <a
                  href={shareUrls.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white flex items-center justify-center leading-[40px] bg-[#25d366]/80 w-10 h-10 hover:bg-[#25d366] transition-all duration-500"
                >
                  <FaWhatsapp size={20} />
                </a>
                <a
                  href={shareUrls.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white flex items-center justify-center leading-[40px] bg-[#0077b5]/80 w-10 h-10 hover:bg-[#0077b5] transition-all duration-500"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SidebarCard;
