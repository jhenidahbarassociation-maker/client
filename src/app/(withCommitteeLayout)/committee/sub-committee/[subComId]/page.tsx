import MemberCard from "@/components/ui/MemberCard";
import SidebarCard from "@/components/ui/SidebarCard";
/* member data */
const memberData = [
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

const SubCommitteeDetailsPage = ({
  params,
}: {
  params: { subComId: string };
}) => {
  return (
    <>
      <div className="w-full md:w-3/4 px-4">
        <SidebarCard
          title={decodeURIComponent(params.subComId.replace(/-/g, " "))}
          isBordered={false}
        />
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

export default SubCommitteeDetailsPage;
