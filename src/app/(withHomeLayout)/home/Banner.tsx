"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import banner1 from "@/assets/banner/slider-image-4.jpg";
import banner2 from "@/assets/banner/slider-image-5.jpg";
import banner3 from "@/assets/banner/smallslide1.jpg";
import Image from "next/image";
import SidebarCard from "@/components/ui/SidebarCard";
import { useEffect, useState } from "react";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";

const largeBannerImage = [banner1, banner2];
const smallBannerImage = [banner3, banner3];

const Banner = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/notice/list/`,
        method: "GET",
      });

      if (response.success) {
        setData(response.data.results);

        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="relative ">
        <div className="container px-4 mx-auto mt-5">
          <div className="flex lg:flex-row md:flex-row flex-col justify-between items-stretch lg:gap-8 md:gap-6 gap-5">
            {/* Large Slider */}
            <div className="lg:w-[73%] md:w-[70%] w-full lg:h-[400px] md:h-[350px] h-300px">
              <Swiper
                slidesPerView={1}
                spaceBetween={0}
                autoplay={{
                  delay: 5000,
                }}
                loop={true}
                modules={[Autoplay]}
                className="w-full h-full"
              >
                {largeBannerImage.map((slide, index: number) => (
                  <SwiperSlide
                    key={index}
                    virtualIndex={index}
                    className="w-full h-full"
                  >
                    <Image
                      src={slide}
                      alt={`Slide ${index + 1}`}
                      className=" w-full h-full object-cover"
                      width={800}
                      height={400}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            {/* Small Slider */}
            <div className="lg:w-[25%] md:w-[27%] w-full lg:h-[400px] md:h-[350px] h-300px">
              <SidebarCard title="Bangladesh" isBordered={false} />
              <Swiper
                slidesPerView={1}
                spaceBetween={0}
                autoplay={{
                  delay: 5000,
                }}
                loop={true}
                modules={[Autoplay]}
                className="w-full h-full -mt-2"
              >
                {smallBannerImage?.map((slide, index: number) => (
                  <SwiperSlide
                    key={index}
                    virtualIndex={index}
                    className="w-full h-full"
                  >
                    <div className="lg:h-[340px] md:h-[290px] h-240px">
                      <Image
                        src={slide}
                        alt={`Slide ${index + 1}`}
                        className=" w-full h-full object-cover"
                        width={400}
                        height={400}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Text */}
      <div className="container  mx-auto px-4">
        <div className="  text-center flex items-center  overflow-hidden">
          <h2 className="bg-[#FF5400] px-5 py-4 w-32 text-xl font-semibold text-white z-0">
            Exclusive:
          </h2>
          <div className="flex  justify-between items-stretch gap-2  animate-marquee lg:text-2xl md:text-2xl text-xl font-bold text-black text-shadow-lg text-center px-5 -z-10">
            {data && data.length > 0 ? (
              data?.slice(0, 1)?.map((item) => {
                return (
                  <h3
                    key={item.id}
                    className="text-red-600 font-semibold mr-2 z"
                  >
                    {item?.title}
                  </h3>
                );
              })
            ) : (
              <h3 className="text-red-600 font-semibold mr-2 z">
                Welcome to Jhenaidah Bar Association.
              </h3>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Banner;
