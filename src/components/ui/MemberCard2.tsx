import Image from "next/image";
import Link from "next/link";

interface MemberCardProps {
  id: number | string;
  name: string;
  image?: string;
  btnTitle?: string;
}
const MemberCard2: React.FC<MemberCardProps> = ({
  id,
  name,
  image,
  btnTitle,
}) => {
  return (
    <div className="relative z-0 flex flex-col h-[350px] w-full max-w-sm p-2 shadow-2xl border border-[#00000020] rounded-md overflow-hidden bg-white mx-auto">
      {/* Image Section (50% Height) */}
      <div className="h-[50%]">
        <Image
          src={
            image || "https://dhakabarassociation.com/assets/memberPhoto/1.jpg"
          }
          width={280}
          height={175}
          alt="member image"
          className="w-full h-full object-cover rounded-md"
        />
      </div>

      {/* Content Section (35% Height) */}
      <div className="flex-1 flex flex-col items-center justify-center h-[35%] mt-2 text-center">
        <h3 className="text-lg font-semibold text-primary transition-colors duration-300 ease-in-out">
          Member Id: {id}
        </h3>
        <h3 className="text-sm">{name}</h3>

        <Link href={`/member/${id}`} className="group">
          <button className="mt-3 bg-primary rounded-lg px-4 py-1 hover:bg-secondary text-white font-semibold transition-all duration-300">
            {btnTitle || "Details"}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MemberCard2;
