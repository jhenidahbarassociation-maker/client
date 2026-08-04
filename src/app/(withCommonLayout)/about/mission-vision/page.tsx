import SidebarCard from "@/components/ui/SidebarCard";
import Image from "next/image";

const MissionPage = () => {
  return (
    <div>
      <SidebarCard title="Mission & Vision" isBordered={false} isShared={true}>
        <div className="flex flex-col justify-center items-center gap-5 md:p-3 p-2">
          <div>
            <Image
              src={
                "https://dhakabarassociation.com/assets/pageSettings/common_20220824164618.jpg"
              }
              alt="about image"
              width={350}
              height={350}
            />
          </div>
          <p className="text-justify leading-[1.5rem]">
            To ensure justice, uphold the rule of law, and provide unwavering
            legal support to the community of Jhenaidah. The Jhenaidah Bar
            Association strives to empower legal professionals, promote
            fairness, and protect the rights and freedoms of all citizens
            through integrity, dedication, and excellence in legal practice.
          </p>
          <p className="text-justify leading-[1.5rem]">
            To be a leading and progressive bar association recognized for its
            commitment to justice, advocacy, and legal innovation. We envision
            fostering a just society where legal rights are safeguarded, access
            to justice is equitable, and the legal community thrives in unity
            and professional excellence.
          </p>
        </div>
      </SidebarCard>
    </div>
  );
};

export default MissionPage;
