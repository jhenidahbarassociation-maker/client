import Image from "next/image";
import CultureImg from "@/assets/finance.webp";
import SidebarCard from "@/components/ui/SidebarCard";

const FinaceDepartmentPage = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <SidebarCard
        customPaddingOnBody="p-0"
        title="Finance Department"
        isBordered={false}
        isShared={true}
      >
        <div className="flex flex-col justify-center gap-4">
          {/* Image Section */}
          <div className="w-full max-w-lg mx-auto">
            <Image
              src={CultureImg || ""}
              alt="about image"
              className="w-full object-cover rounded-lg"
              width={440}
              height={320}
              layout="responsive"
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,...your_base64_encoded_image..."
            />
          </div>
          {/* Title Section */}
          <h2 className="text-xl md:text-2xl text-center text-primary font-medium">
            Finance Department
          </h2>
          {/* Content Section */}
          <div className="text-sm md:text-lg space-y-6 text-gray-500 leading-relaxed">
            <p className="text-[#333333] text-justify">
              The Finance Department is a critical pillar of our organization,
              dedicated to managing and optimizing our financial resources to
              achieve stability and growth. It is responsible for developing
              comprehensive financial strategies, overseeing budgeting and
              forecasting processes, and ensuring accurate and timely financial
              reporting. By maintaining compliance with regulatory requirements
              and industry standards, the department fosters accountability and
              transparency across all financial activities. Key functions
              include managing accounts payable and receivable, payroll
              processing, tax planning, and investment oversight to maximize
              returns while minimizing risks. The department plays an essential
              role in evaluating financial performance, identifying
              opportunities for cost optimization, and supporting strategic
              initiatives through detailed financial analysis and insights. Our
              Finance Department also collaborates closely with other teams to
              align financial goals with organizational objectives, ensuring the
              efficient allocation of resources. By leveraging modern financial
              tools and systems, the department stays agile and responsive in a
              dynamic business environment, contributing to the organization’s
              long-term success and sustainability. It serves as a trusted
              advisor to leadership, providing the financial guidance necessary
              to make informed decisions and drive growth.
            </p>
          </div>
        </div>
      </SidebarCard>
    </div>
  );
};

export default FinaceDepartmentPage;
