import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Image from "next/image";
import Link from "next/link";
import headerlogo from "@/assets/logo2.png";
import { Header } from "antd/es/layout/layout";
import LogoutButton from "@/components/ui/LogoutButton";

type DashboardHeaderProps = {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
};
export default function DashboardHeader({
  collapsed,
  setCollapsed,
}: DashboardHeaderProps) {
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#fff",
        margin: "0px",
        padding: "0px",
        height: "100px",
        borderBottom: "1px solid lightgray",
      }}
    >
      <div className="flex items-center justify-between w-full py-3 px-5  overflow-hidden">
        <div className="flex flex-1 items-center justify-between space-x-4">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />
          <Link className="flex justify-center flex-1" href="/">
            <div className="lg:w-[400px] md:w-[350px] w-[220px]">
              <Image src={headerlogo} width={400} height={100} alt="logo" />
            </div>
          </Link>
        </div>

        <LogoutButton />
      </div>
    </Header>
  );
}
