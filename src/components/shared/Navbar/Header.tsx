"use client";
import Link from "next/link";
import React from "react";
import Menu, { Item } from "./Menu";
import headerlogo from "@/assets/logo2.png";

import { useState } from "react";
import { MenuIcon, X } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";

import Image from "next/image";

interface HeaderProps {
  top?: number;
  header?: number;
  menu?: number;
}

const menus: Item[] = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About",
    link: "#",
    option: "sub",
    subItems: [
      {
        title: "About Us",
        link: "/about",
      },
      {
        title: "Constitution",
        link: "/about/constitution",
      },
      {
        title: "History",
        link: "/about/history",
      },
      {
        title: "Mission & Vision",
        link: "/about/mission-vision",
      },
      {
        title: "Activities",
        link: "/about/activities",
      },
      // {
      //   title: "Office Staff",
      //   link: "/about/office-staff",
      // },
    ],
  },
  {
    title: "Committee",
    link: "",
    option: "sub",
    subItems: [
      {
        title: "Ad Hoc Committee 2024-2025",
        link: "/committee/ad-hoc-committee-2024-2025/ad-hoc-committee-2024-2025",
      },
      // {
      //   title: "Sub Committee",
      //   link: "/committee/sub-committee/sub-committee",
      // },
      {
        title: "Ex Executive Committee",
        link: "/committee/ex-executive-committee/ex-executive-committee",
      },
    ],
  },
  {
    title: "Member",
    link: "#",
    option: "sub",
    subItems: [
      {
        title: "Active Member",
        link: "/member/active-member",
      },
      {
        title: "Defaulter",
        link: "/member/defaulter",
      },
      {
        title: "Dead",
        link: "/member/dead",
      },
      {
        title: "Justice",
        link: "/member/justice",
      },
      {
        title: "Retired",
        link: "/member/retired",
      },
      {
        title: "Transferred",
        link: "/member/transferred",
      },
      {
        title: "Suspended",
        link: "/member/suspended",
      },
      {
        title: "Sanad Suspended",
        link: "/member/sanad-suspended",
      },
      // {
      //   title: "Cancel",
      //   link: "/member/cancel",
      // },
      {
        title: "Gap",
        link: "/member/gap",
      },
      {
        title: "Inactive",
        link: "/member/incactive",
      },
    ],
  },
  // { title: "Library", link: "/library" },
  {
    title: "Gallery",
    link: "#",
    option: "sub",
    subItems: [
      {
        title: "Photo Gallery",
        link: "/gallery/photo-gallery",
      },
      {
        title: "Video Gallery",
        link: "/gallery/video-gallery",
      },
    ],
  },
  { title: "Notice", link: "/notice" },
  { title: "News", link: "/news" },
  { title: "Events", link: "/events" },
  // {
  //   title: "Election",
  //   link: "#",
  //   option: "sub",
  //   subItems: [
  //     {
  //       title: "CEC Message",
  //       link: "/election/chief-election-commissioner",
  //     },
  //     {
  //       title: "Election Commission",
  //       link: "/election/election-commission",
  //     },
  //     {
  //       title: "EX CEC",
  //       link: "/election/ex-cec",
  //     },
  //     {
  //       title: "Voter List",
  //       link: "/election/voter-search",
  //     },
  //   ],
  // },
  { title: "Contact", link: "/contact" },
];

const Header: React.FC<HeaderProps> = ({ header, menu }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <React.Fragment>
      {/* header top */}
      <div className=" z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-5 lg:container px-4 mx-auto py-1 ">
          <div className="w-full">
            <Link href="/">
              <div className="lg:w-[520px] md:w-[500px] w-full">
                <Image src={headerlogo} width={1200} height={380} alt="logo" />
              </div>
            </Link>
          </div>

          <div className="flex w-full items-end flex-col gap-3">
            <div className="hidden lg:flex gap-2 justify-end items-center">
              <div className=" rounded-full flex justify-center items-center p-[6px] w-8 h-8 bg-accent border border-primary hover:bg-primary text-primary hover:text-accent transition-all duration-300">
                <FaFacebookF />
              </div>
              <div className=" rounded-full flex justify-center items-center p-[6px] w-8 h-8 bg-accent border border-primary hover:bg-primary text-primary hover:text-accent transition-all duration-300">
                <FaYoutube />
              </div>
              <div className=" rounded-full flex justify-center items-center p-[6px] w-8 h-8 bg-accent border border-primary hover:bg-primary text-primary hover:text-accent transition-all duration-300">
                <FaLinkedinIn />
              </div>
            </div>
            <span className=" mb-2 sm:mb-3">
              <Link
                href={"/registration"}
                className="border  bg-primary text-white hover:bg-[#e99637] transition-all duration-300 px-4 py-1 rounded-lg font-semibold hover:text-white"
              >
                Member Registration
              </Link>
            </span>
          </div>
        </div>
      </div>

      {/* menu */}
      {header === 1 && (
        <div className="bg-primary text-white sticky top-0 z-10">
          <div className=" container px-4 mx-auto ">
            <div className="flex items-center  lg:justify-start md:justify-start justify-end lg:py-0 md:py-0 py-1 gap-1 flex-wrap">
              {/* Toggle button for mobile menu */}
              <button
                className="md:hidden text-accent"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="text-accent hover:scale-110 transition-all duration-300" />
                ) : (
                  <MenuIcon className="text-accent hover:scale-110 transition-all duration-300" />
                )}
              </button>

              {/* desktop menu */}
              <div className="hidden md:block ">
                {menu === 1 && <Menu items={menus} />}
              </div>
            </div>

            {/* Mobile Menu */}
            <div
              className={`md:hidden  bg-secondary overflow-hidden transition-all duration-500 ease-in-out ${
                mobileMenuOpen ? "mt-5 max-h-[600px]" : "max-h-0"
              }`}
            >
              <Menu items={menus} />
            </div>

            <div />
          </div>
        </div>
      )}
    </React.Fragment>
  );
};

export default Header;
