import { getEmbedUrl } from "@/utils/getEmbedUrl";

interface VideoCardProps {
  id: number | string;
  video_title: string;
  url: string; // Embeddable YouTube URL
}

const VideoCard: React.FC<VideoCardProps> = ({ url, video_title }) => {
  const embedUrl = getEmbedUrl(url);

  return (
    <div className="relative w-full z-0 flex-none shadow-2xl border border-[#00000020] rounded-md overflow-hidden bg-white  mx-auto">
      <div className="mx-auto rounded-md border">
        {/* Embed YouTube Video */}
        <iframe
          width="100%"
          height="250"
          src={embedUrl}
          title={`YouTube video ${video_title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded"
        ></iframe>
      </div>
      <div className="px-2 py-3 text-center ">
        <h3 className="text-sm font-semibold text-primary">{video_title}</h3>
      </div>
    </div>
  );
};

export default VideoCard;
