import Image from "next/image";
import CultureImg from "@/assets/sport.webp";
import SidebarCard from "@/components/ui/SidebarCard";

const SportDepartmentPage = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <SidebarCard
        customPaddingOnBody="p-0"
        title="Sport Department"
        isBordered={false}
        isShared={true}
      >
        <div className="flex flex-col justify-center gap-4">
          {/* Image Section */}
          <div className="w-full max-w-lg mx-auto">
            <Image
              src={CultureImg || ""}
              alt="about image"
              className="w-full object-cover rounded-lg"
              width={440}
              height={320}
              layout="responsive"
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,...your_base64_encoded_image..."
            />
          </div>
          {/* Title Section */}
          <h2 className="text-xl md:text-2xl text-center text-[#197659] font-medium">
            Sport Department
          </h2>
          {/* Content Section */}
          <div className="text-sm md:text-lg space-y-6 text-gray-500 leading-relaxed">
            <p className="text-[#333333] text-justify">
              The Sports Department is a dynamic and energetic part of our
              organization, dedicated to promoting physical fitness, teamwork,
              and a healthy lifestyle. It plays a pivotal role in fostering a
              spirit of camaraderie and competition, organizing sports events
              and activities that bring individuals together and enhance overall
              well-being. Key responsibilities include planning and managing
              sports programs, tournaments, and recreational activities for
              participants of all skill levels. The department encourages active
              participation by providing access to quality facilities,
              equipment, and training resources. It also supports the
              development of talent by offering coaching and mentorship
              opportunities for athletes.
            </p>

            <p className="text-[#333333] text-justify">
              Beyond physical fitness, the Sports Department emphasizes the
              importance of teamwork, discipline, and resilience, values that
              translate into personal and professional growth. By fostering a
              culture of sportsmanship and inclusivity, the department ensures
              that everyone feels welcome and empowered to participate. The
              Sports Department also collaborates with community organizations
              and partners to host outreach programs and events, strengthening
              relationships and promoting a shared love of sports. Whether
              through competitive leagues or casual recreational activities, the
              department plays an integral role in enhancing morale, building
              strong connections, and supporting a balanced and active
              lifestyle.
            </p>
          </div>
        </div>
      </SidebarCard>
    </div>
  );
};

export default SportDepartmentPage;
