import React from "react";
import CommitteeCard from "@/components/ui/CommitteeCard";
import SidebarCard from "@/components/ui/SidebarCard";
import Link from "next/link";

// commitee data
const subCommitteeData = [
  {
    id: "1",
    name: "Ad Hoc Committee 2024-2025",
    url: "/ad-hoc-committee-2024-2025/ad-hoc-committee-2024-2025",
  },
  {
    id: "3",
    name: "Ex Executive Committee",
    url: "/ex-executive-committee/ex-executive-committee",
  },
];

const SubCommitteeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="w-full md:w-1/4 px-4">
        <SidebarCard
          isBordered={false}
          customPaddingOnBody="p-0"
          title="Our Committee"
        >
          {subCommitteeData?.map((committee) => (
            <Link href={`/committee${committee.url}`} key={committee.name}>
              <CommitteeCard name={committee.name} />
            </Link>
          ))}
        </SidebarCard>
      </div>
      <div className="w-full md:w-3/4 px-4">{children}</div>
    </>
  );
};

export default SubCommitteeLayout;
