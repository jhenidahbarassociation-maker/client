import SidebarCard from "@/components/ui/SidebarCard";
import NoticeTable from "./NoticeTable";

const NoticePage = () => {
  return (
    <SidebarCard title="Notice" isBordered={false}>
      <NoticeTable />
    </SidebarCard>
  );
};

export default NoticePage;
