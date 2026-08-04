import Image from "next/image";
import Link from "next/link";
import { Clock10Icon } from "lucide-react";
import { TNews } from "@/schema/news.schema";
import moment from "moment";

const NewsCard = ({ id, title, image, created_at }: TNews) => {
  return (
    <div className="glow-shadow-gray shadow-inner shadow-gray-300">
      <div>
        <Link href={`/news/${id}`}>
          <Image
            src={image}
            className="w-full  h-[220px] object-cover  "
            alt="Blog Thumbnail"
            width={271}
            height={220}
            loading="lazy"
            placeholder="blur"
            blurDataURL="https://dhakabarassociation.com/assets/newsPhoto/istockphotox_20220823161540.jpg"
          />
        </Link>
      </div>
      <div className="px-2">
        <Link href={`/news/${id}`}>
          <h3 className="text-xl py-2 text-black my-2 hover:text-gray-700">
            {title}
          </h3>
        </Link>
        <p className="mb-3 flex items-center  gap-1 text-gray-600">
          <Clock10Icon className="text-[14px] " />{" "}
          {moment(created_at).format("DD MMM YYYY")}
        </p>
      </div>
    </div>
  );
};

export default NewsCard;
