"use client";

import Image from "next/image";
import { MOCK_FOLLOWING, MOCK_RECOMMENDED, formatViewerCount } from "@/lib/mockData";
import { SidebarChannel } from "@/lib/types";

interface ChannelItemProps {
  channel: SidebarChannel;
}

function ChannelItem({ channel }: ChannelItemProps) {
  const isLive = channel.status === "LIVE";

  return (
    <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#1e1e1e] transition-colors group text-left">
      {/* Avatar with live indicator */}
      <div className="relative flex-shrink-0">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-[#2a2a2a]">
          <Image
            src={channel.profileImage}
            alt={channel.name}
            width={32}
            height={32}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>
        {isLive && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#00ffa3] rounded-full border-2 border-[#18181b]" />
        )}
      </div>

      {/* Channel info */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-xs font-medium truncate ${
            isLive ? "text-white" : "text-gray-500"
          }`}
        >
          {channel.name}
        </p>
        <p className="text-xs text-gray-500 truncate">{channel.category}</p>
      </div>

      {/* Viewer count for LIVE */}
      {isLive && channel.viewerCount !== undefined && (
        <span className="text-xs text-[#00ffa3] flex-shrink-0 font-medium">
          {formatViewerCount(channel.viewerCount)}
        </span>
      )}
    </button>
  );
}

export default function Sidebar() {
  const liveFollowing = MOCK_FOLLOWING.filter((c) => c.status === "LIVE");
  const offlineFollowing = MOCK_FOLLOWING.filter((c) => c.status === "OFFLINE");

  return (
    <aside className="w-[240px] flex-shrink-0 bg-[#18181b] border-r border-[#1e1e1e] flex flex-col gap-2 p-2 overflow-y-auto">
      {/* Following Section */}
      <section>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-2">
          팔로잉
        </h3>
        <div className="flex flex-col gap-0.5">
          {liveFollowing.map((channel) => (
            <ChannelItem key={channel.id} channel={channel} />
          ))}
          {offlineFollowing.length > 0 && (
            <>
              <p className="text-xs text-gray-600 px-2 pt-2 pb-1">오프라인</p>
              {offlineFollowing.map((channel) => (
                <ChannelItem key={channel.id} channel={channel} />
              ))}
            </>
          )}
        </div>
      </section>

      <div className="border-t border-[#1e1e1e] mx-2" />

      {/* Recommended Section */}
      <section>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-2">
          추천 채널
        </h3>
        <div className="flex flex-col gap-0.5">
          {MOCK_RECOMMENDED.map((channel) => (
            <ChannelItem key={channel.id} channel={channel} />
          ))}
        </div>
      </section>
    </aside>
  );
}
