import SidebarCard from "@/components/ui/SidebarCard";
import EventTable from "./EventTable";

const EventsPage = () => {
  return (
    <SidebarCard title="Events" isBordered={false}>
      <EventTable />
    </SidebarCard>
  );
};

export default EventsPage;
