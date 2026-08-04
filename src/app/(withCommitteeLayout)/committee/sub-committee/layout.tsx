import React from "react";
import CommitteeCard from "@/components/ui/CommitteeCard";
import SidebarCard from "@/components/ui/SidebarCard";
import Link from "next/link";

// commitee data
const subCommitteeData = [
  {
    name: "Information and Technology",
    id: "8",
  },
  {
    name: "Library Sub Committee",
    id: "10",
  },
  {
    name: "Canteen Sub Committee",
    id: "30",
  },
  {
    name: "Hall Room and Canteen Sub Committee",
    id: "31",
  },
  {
    name: "Clean & Environment Sub Committee",
    id: "32",
  },
  {
    name: "Clark Sub Committee",
    id: "33",
  },
  {
    name: "Taut Ucched Committee",
    id: "11",
  },
  {
    name: "Discipline Committee #1",
    id: "9",
  },
  {
    name: "Discipline Committee #2",
    id: "12",
  },
  {
    name: "Discipline Committee #3",
    id: "13",
  },
  {
    name: "Discipline Committee #4",
    id: "14",
  },
  {
    name: "Discipline Committee #5",
    id: "15",
  },
  {
    name: "Discipline Committee #6",
    id: "16",
  },
];

const SubCommitteeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="w-full md:w-1/4 px-4">
        <SidebarCard
          isBordered={false}
          customPaddingOnBody="p-0"
          title="Sub Committee"
        >
          {subCommitteeData?.map((committee) => (
            <Link
              href={`/committee/sub-committee/${committee.name
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
              key={committee.name}
            >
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
