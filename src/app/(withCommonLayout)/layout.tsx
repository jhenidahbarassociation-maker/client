import Footer from "@/components/shared/Footer/Footer";
import Header from "@/components/shared/Navbar/Header";
import MemberSearchForm from "@/components/ui/MemberSearchForm";
import SidebarCard from "@/components/ui/SidebarCard";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Jhenaidah Bar Association ",
  description: "Jhenaidah Bar Association of Bangladesh",
};

const CommonLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <React.Fragment>
      <Header header={1} menu={1} top={1} />
      <div className="container mx-auto px-2 sm:px-4 flex lg:flex-row md:flex-row flex-col py-5">
        <div className="w-full md:w-3/4 px-2 sm:px-4">{children}</div>

        <div className="w-full md:w-1/4 px-4">
          <SidebarCard title="Member Search">
            <MemberSearchForm />
          </SidebarCard>
        </div>
      </div>

      <Footer />
    </React.Fragment>
  );
};

export default CommonLayout;
