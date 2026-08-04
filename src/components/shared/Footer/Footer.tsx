import { Home, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import headerlogo from "@/assets/logo2.png";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <>
      <footer className="bg-primary text-white">
        <div className="container px-4 mx-auto py-10">
          <div className="grid sm:grid-cols-3  grid-cols-1 gap-4 sm:gap-8">
            {/* Logo and Social Media */}
            <div className="space-y-5 text-center lg:text-left">
              <Link href="/">
                <div className="w-full max-w-[500px] mx-auto lg:mx-0">
                  <Image
                    src={headerlogo}
                    alt="logo"
                    className="max-w-full h-auto object-contain"
                    priority
                  />
                </div>
              </Link>
              <div className="flex justify-center lg:justify-start gap-4">
                <a
                  href="#"
                  className="rounded-full flex items-center justify-center w-10 h-10 bg-accent text-primary border border-primary hover:bg-primary hover:text-accent cursor-pointer transition ease-in-out duration-500"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  className="rounded-full flex items-center justify-center w-10 h-10 bg-accent text-primary border border-primary hover:bg-primary hover:text-accent cursor-pointer transition ease-in-out duration-500"
                >
                  <FaYoutube />
                </a>
                <a
                  href="#"
                  className="rounded-full flex items-center justify-center w-10 h-10 bg-accent text-primary border border-primary hover:bg-primary hover:text-accent cursor-pointer transition ease-in-out duration-500"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Contact Section */}
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-semibold pb-5 pt-5 sm:pt-0:">
                Contact Us
              </h2>
              <ul className="flex justify-center md:justify-start ">
                <div className="space-y-4 ">
                  <li className="flex  items-center gap-2 md:gap-4 hover:gap-6 transition-all ease-in-out duration-300 hover:font-semibold hover:text-accent">
                    <Home className="w-6 h-6" /> Jhenaidah, Bangladesh
                  </li>
                  <li className="flex  items-center gap-2 md:gap-4 hover:gap-6 transition-all ease-in-out duration-300 hover:font-semibold hover:text-accent">
                    <Phone className="w-6 h-6" /> 01908309169
                  </li>
                  <li className="flex  items-center gap-2 md:gap-4 hover:gap-6 transition-all ease-in-out duration-300 hover:font-semibold hover:text-accent">
                    <Mail className="w-6 h-6" /> jhenidahdistrictbar@gmail.com
                  </li>
                </div>
              </ul>
            </div>

            {/* Quick Links Section */}
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-semibold pb-5">Important Links</h2>
              <div className="flex justify-center lg:justify-start">
                <ul className="space-y-4 pr-3 border-white border-r-2">
                  <li>
                    <Link
                      href="/about"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/committee/ad-hoc-committee-2024-2025/ad-hoc-committee-2024-2025"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      Committee
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/events"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/notice"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      Notice
                    </Link>
                  </li>
                </ul>
                <ul className="space-y-4 pl-3">
                  <li>
                    <Link
                      href="/news"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      News
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/registration"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:underline hover:text-accent transition duration-300"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="bg-[#01082D] py-5">
          <div className="container px-4 mx-auto flex flex-col lg:flex-row justify-between items-center text-center lg:text-left">
            <p className="text-sm m-0">
              Copyright © {new Date().getFullYear()} by Jhenaidah Bar
              Association
            </p>
            <p className="text-sm m-0 mt-3 lg:mt-0">
              Design and Develop by{" "}
              <a
                href="https://www.dev-cluster.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF5400] hover:underline font-semibold"
              >
                Dev Cluster
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
