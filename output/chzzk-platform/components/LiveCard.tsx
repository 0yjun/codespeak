import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { LiveStream } from "@/lib/types";
import { formatViewerCount } from "@/lib/mockData";

interface LiveCardProps {
  stream: LiveStream;
}

export default function LiveCard({ stream }: LiveCardProps) {
  return (
    <div className="flex flex-col cursor-pointer group">
      {/* Thumbnail Area */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[#1e1e1e]">
        <Image
          src={stream.thumbnail}
          alt={stream.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />

        {/* LIVE badge - Top left */}
        <div className="absolute top-2 left-2">
          <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
            LIVE
          </span>
        </div>

        {/* Viewer count - Bottom left */}
        <div className="absolute bottom-2 left-2">
          <span className="bg-black/70 text-white text-xs px-2 py-0.5 rounded-full">
            👁 {formatViewerCount(stream.viewerCount)}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Info Area */}
      <div className="flex mt-3 gap-3">
        {/* Streamer Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden bg-[#2a2a2a] flex-shrink-0">
          <Image
            src={stream.streamer.profileImage}
            alt={stream.streamer.name}
            width={40}
            height={40}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>

        {/* Stream details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold line-clamp-1 text-sm text-white group-hover:text-[#00ffa3] transition-colors">
            {stream.title}
          </h3>
          <p className="text-sm text-gray-400 flex items-center gap-1 mt-0.5">
            {stream.streamer.name}
            {stream.streamer.isPartner && (
              <CheckCircle
                size={13}
                className="text-[#00ffa3] flex-shrink-0"
                fill="currentColor"
                strokeWidth={0}
              />
            )}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">{stream.category}</p>

          {/* Tags */}
          {stream.tags.length > 0 && (
            <div className="flex gap-1 mt-1.5 flex-wrap">
              {stream.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-[#1e1e1e] text-gray-400 px-2 py-0.5 rounded-full hover:bg-[#2a2a2a] transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
