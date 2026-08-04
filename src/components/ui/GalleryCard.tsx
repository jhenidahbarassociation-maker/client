"use client";

import Image from "next/image";
import ReusableModal from "./ReusableModal";
import { useState } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface image {
  id: number;
  url: string;
  created_at: string;
}

interface GalleryCardProps {
  id: number;
  folder_name: string;
  images: image[];
  created_at: string;
}
const GalleryCard: React.FC<GalleryCardProps> = ({ folder_name, images }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => setIsModalVisible(true);
  const hideModal = () => setIsModalVisible(false);
  return (
    <>
      <div
        className="relative z-0 flex-none w-full  shadow-2xl border border-[#00000020] overflow-hidden bg-white max-w-sm mx-auto hover:cursor-pointer"
        onClick={showModal}
      >
        <div className="flex flex-col h-full">
          <div className="relative flex-1">
            {images.slice(0, 1).map((image) => (
              <div className="relative h-full" key={image.id}>
                <div className="p-2 bg-primary text-white text-center inline top-0 left-0 absolute">
                  <h2 className="px-2">{images.length} Photo</h2>
                </div>
                <Image
                  src={
                    image.url ||
                    "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg"
                  }
                  width={500}
                  height={400}
                  alt={folder_name || "photo Gallery"}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="p-2 bg-primary text-white text-center">
            <h2 className="text-lg font-semibold">{folder_name}</h2>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ReusableModal
        className="lg:w-4xl md:w-3xl w-[90%]"
        title={folder_name}
        visible={isModalVisible}
        onClose={hideModal}
        content={
          <div>
            <Swiper
              slidesPerView={1}
              spaceBetween={0}
              autoplay={{
                delay: 2500,
              }}
              loop={true}
              modules={[Autoplay, Navigation]}
              navigation={true}
              className="w-full h-full mt-0 mySwiper"
            >
              {images.map((slide, index: number) => (
                <SwiperSlide
                  key={index}
                  virtualIndex={index}
                  className="w-full h-full"
                >
                  <div className="">
                    <Image
                      src={slide.url}
                      alt={`Slide ${index + 1}`}
                      className=" w-full h-full object-cover"
                      width={500}
                      height={500}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        }
      />
    </>
  );
};

export default GalleryCard;
