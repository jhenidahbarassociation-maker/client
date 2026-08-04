"use client";
import React, { useEffect, useState } from "react";
import CommitteeCard from "@/components/ui/CommitteeCard";
import SidebarCard from "@/components/ui/SidebarCard";
import Link from "next/link";
import { Skeleton } from "antd";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";

const SubCommitteeLayout = ({ children }: { children: React.ReactNode }) => {
  const [tabData, setTabData] = useState<string[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null); // Track the active tab

  // fetch data
  const fetchNews = async () => {
    const response = await axiosQuery({
      url: "/committee/year_range/",
      method: "GET",
    });

    if (response.success) {
      setTabData(response.data.year_range);
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchNews();
    setIsLoading(true);
  }, []);

  // is loading
  const skeletons = Array.from({ length: 3 }, (_, index) => (
    <Skeleton key={index} active />
  ));

  return (
    <>
      <div className="w-full md:w-1/4 px-4">
        <SidebarCard
          isBordered={false}
          customPaddingOnBody="p-0"
          title="Ex-Executive Committee"
        >
          {isLoading ? (
            // Show Skeleton if loading
            skeletons
          ) : tabData && tabData.length > 0 ? (
            // Show data if available
            tabData.map((tab: string) => {
              const isActive = activeTab === tab;

              return (
                <Link
                  href={`/committee/ex-executive-committee/EC-${tab
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                >
                  <CommitteeCard isActive={isActive} name={`EC ${tab}`} />
                </Link>
              );
            })
          ) : (
            // Show "No Data Found" if no data
            <div className="text-center text-gray-500 py-4">No data found</div>
          )}
        </SidebarCard>
      </div>
      <div className="w-full md:w-3/4 px-4">{children}</div>
    </>
  );
};

export default SubCommitteeLayout;
