import SidebarCard from "@/components/ui/SidebarCard";
import Image from "next/image";
import courtImage from "@/assets/court-img.jpg";

const AboutPage = () => {
  return (
    <div>
      <SidebarCard title="About" isBordered={false} isShared={true}>
        <div className="flex flex-col justify-center items-center gap-5 md:p-3 p-2">
          <div>
            <Image
              src={courtImage}
              alt="about image"
              width={350}
              height={350}
              className="w-full object-cover"
            />
          </div>
          <p className="text-justify leading-[1.5rem]">
            The Jhenaidah Bar Association is one of the leading and renowned Bar
            Associations. Established on 28 January 1883 A.D., it has played an
            important role up to the present day in establishing the rule of law
            and ensuring accurate and fair judgment despite facing numerous
            challenges. This association has made a significant contribution to
            elevating Bangladesh's presence on the international stage. The Bar
            Association continuously advances the interests of justice in all
            matters.
          </p>
          <p className="text-justify leading-[1.5rem]">
            Moreover, during various "Gono Andolon" (mass movements), the
            Jhenaidah Bar Association took to the streets, advocating for legal
            rights with urgency. The association's role during the "Vasa
            Andolon" (Language Movement) in 1952 A.D. was particularly glorious.
            Additionally, many distinguished members of this association
            actively participated in the Liberation War of 1971 A.D. as freedom
            fighters. The learned advocates of this association provided vital
            support, ensuring protection from internal and external adversaries.
          </p>
        </div>
      </SidebarCard>
    </div>
  );
};

export default AboutPage;
