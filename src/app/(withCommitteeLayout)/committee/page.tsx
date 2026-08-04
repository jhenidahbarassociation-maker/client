import CommitteeCard from "@/components/ui/CommitteeCard";
import MemberCard from "@/components/ui/MemberCard";
import SidebarCard from "@/components/ui/SidebarCard";
import Link from "next/link";

/* member data */
export const memberData = [
  {
    id: 1,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 2,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 3,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 4,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 5,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 6,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 7,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 8,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 9,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 10,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 11,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
  {
    id: 12,
    name: "MD. KHORSHED MIAH ALAM",
    designation: "Member, Ad Hoc Committee (President In Charge)",
    image:
      "https://dhakabarassociation.com/assets/CommitteePhoto/MDKHORSHEDMIAHALAM_20240814115839.jpg",
  },
];

// commitee data
const committeeData = [
  {
    name: "Ad Hoc Committee 2024-2025",
    url: "/committee/ad-hoc-committee-2024-2025",
  },
  {
    name: "Ex Executive Committee",
    url: "/committee/ex-executive-committee",
  },
];
const CommitteePage = () => {
  return (
    <>
      <div className="w-full md:w-1/4 px-4">
        <SidebarCard
          isBordered={false}
          customPaddingOnBody="p-0"
          title="Our Committee"
        >
          {committeeData?.map((committee) => (
            <Link href={committee.url} key={committee.name}>
              <CommitteeCard name={committee.name} />
            </Link>
          ))}
        </SidebarCard>
      </div>
      <div className="w-full md:w-3/4 px-4">
        <SidebarCard title="Ad Hoc Committee 2024-2025" isBordered={false} />
        <div className="flex justify-evenly mx-auto ">
          {memberData.slice(0, 2).map((member) => (
            <div key={member.id} className="w-[240px]">
              <MemberCard link={`/member/${member.id}`} {...member} />
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-[10px] mt-10 justify-center items-center">
          {memberData.slice(2, 10).map((member) => (
            <MemberCard
              link={`/member/${member.id}`}
              key={member.id}
              {...member}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CommitteePage;
