import Image from "next/image";
import cultureImg from "../../../assets/cultural.webp";

import SidebarCard from "@/components/ui/SidebarCard";

const CulturalDepartmentPage = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <SidebarCard
        customPaddingOnBody="p-0"
        title="Cultural Department"
        isBordered={false}
        isShared={true}
      >
        <div className="flex flex-col justify-center gap-4">
          {/* Image Section */}
          <div className="w-full max-w-lg mx-auto">
            <Image
              src={cultureImg ? cultureImg : ""}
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
          <h2 className="text-xl md:text-2xl text-center text-primary font-medium">
            Cultural Department
          </h2>
          {/* Content Section */}
          <div className="text-sm md:text-lg space-y-6 text-gray-500 leading-relaxed">
            <p className="text-[#333333] text-justify">
              The Cultural Department serves as the heart of our organization,
              fostering creativity, inclusivity, and a sense of community. Its
              primary focus is to celebrate diversity, preserve traditions, and
              promote cultural understanding within and beyond the organization.
              Through various initiatives, the department works to create an
              environment that values different perspectives, encourages
              collaboration, and nurtures talent.
            </p>

            <p className="text-[#333333] text-justify">
              Key responsibilities of the Cultural Department include organizing
              events such as cultural festivals, workshops, and awareness
              programs that bring people together and highlight the richness of
              diverse backgrounds. It also plays a vital role in employee
              engagement by hosting team-building activities, recognizing
              achievements, and encouraging participation in arts and cultural
              endeavors. By collaborating with internal and external
              stakeholders, the department strives to build cultural competence
              and ensure that inclusivity is at the core of the organization’s
              values. Additionally, it supports the integration of cultural
              elements into the organization’s identity, enhancing its appeal
              and fostering a positive image in the community. The Cultural
              Department aims to inspire innovation and creativity while
              maintaining a strong sense of belonging and pride among members.
              Through its efforts, it strengthens interpersonal connections and
              enriches the organizational experience, contributing to a vibrant
              and harmonious culture.
            </p>
          </div>
        </div>
      </SidebarCard>
    </div>
  );
};

export default CulturalDepartmentPage;
