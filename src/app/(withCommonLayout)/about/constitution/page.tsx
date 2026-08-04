"use client";
import SidebarCard from "@/components/ui/SidebarCard";

const ConstitionPage = () => {
  const pdfUrl = "https://bronze-laureen-59.tiiny.site";

  return (
    <div>
      <SidebarCard title="Constitution" isBordered={false} isShared={true}>
        <div className="flex flex-col justify-center items-center gap-5 md:p-3 p-2">
          <iframe
            src={pdfUrl}
            className="w-full h-[600px] border border-gray-300"
            title="Constitution PDF"
          ></iframe>

          <a
            href={pdfUrl}
            download
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Download PDF
          </a>
        </div>
      </SidebarCard>
    </div>
  );
};

export default ConstitionPage;
