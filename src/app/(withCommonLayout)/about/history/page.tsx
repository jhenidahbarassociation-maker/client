import SidebarCard from "@/components/ui/SidebarCard";
import Image from "next/image";
import imageCourt from "@/assets/court-img.jpg";

const HistoryPage = () => {
  return (
    <div>
      <SidebarCard title="History" isBordered={false} isShared={true}>
        <div className="flex flex-col justify-center items-center gap-5 md:p-3 p-2">
          <div>
            <Image
              src={imageCourt}
              alt="about image"
              width={350}
              height={350}
            />
          </div>
          <p className="text-justify leading-[1.5rem]">
            The Jhenaidah Bar Association, located in Jhenaidah District,
            Bangladesh, is a professional body representing the legal
            practitioners of the region. While specific historical records about
            the association's establishment are limited, it operates under the
            broader framework of the Bangladesh Bar Council, the statutory
            autonomous body responsible for regulating the legal profession in
            the country. BAR COUNCIL
          </p>
          <p className="text-justify leading-[1.5rem]">
            Jhenaidah itself has a rich history; it was first established as a
            police outpost and then turned into a thana (police precinct) in
            1793 under the district of Jessore. Later, the Jhenaidah subdivision
            was established in 1862 and was turned into a district on 23
            February 1984 after the liberation of Bangladesh. BANGLA TRIBUNE
            OBSERVER
          </p>
          <p className="text-justify leading-[1.5rem]">
            The legal community in Jhenaidah has been instrumental in upholding
            justice and contributing to the rule of law in the region. The
            district judiciary's history reflects a commitment to legal
            excellence and service to the community.
          </p>
        </div>
      </SidebarCard>
    </div>
  );
};

export default HistoryPage;
