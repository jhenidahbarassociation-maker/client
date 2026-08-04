import Footer from "@/components/shared/Footer/Footer";
import Header from "@/components/shared/Navbar/Header";
import { Metadata } from "next";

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
    <>
      <Header header={1} menu={1} top={1} />
      {children}
      <Footer />
    </>
  );
};

export default CommonLayout;
