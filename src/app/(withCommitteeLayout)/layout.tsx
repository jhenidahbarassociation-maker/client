import Footer from "@/components/shared/Footer/Footer";
import Header from "@/components/shared/Navbar/Header";

import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Our committee",
  description: "Our committee",
};

const CommitteeLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <React.Fragment>
      <Header header={1} menu={1} top={1} />
      <div className="container  mx-auto px-4 flex lg:flex-row md:flex-row flex-col py-5">
        {children}
      </div>

      <Footer />
    </React.Fragment>
  );
};

export default CommitteeLayout;
