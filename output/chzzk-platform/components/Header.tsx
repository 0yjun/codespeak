"use client";

import { Bell, Search, Video } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[64px] bg-[#18181b] border-b border-[#1e1e1e] flex items-center px-4 gap-4">
      {/* Left: Logo */}
      <div className="flex items-center min-w-[200px]">
        <span
          className="text-2xl font-black tracking-tight"
          style={{
            background: "linear-gradient(135deg, #00ffa3 0%, #00c8ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          CHZZK
        </span>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-[400px]">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="채널, 스트리머, 게임을 검색하세요"
            className="w-full bg-[#1e1e1e] rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none border border-transparent focus:border-[#00ffa3] text-white placeholder-gray-500 transition-colors"
          />
        </div>
      </div>

      {/* Right: Action Icons */}
      <div className="flex items-center gap-2 min-w-[200px] justify-end">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1e1e1e] text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-colors"
          aria-label="라이브 방송"
        >
          <Video size={18} />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1e1e1e] text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-colors"
          aria-label="알림"
        >
          <Bell size={18} />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#00ffa3] text-black hover:bg-[#00e594] transition-colors font-bold text-sm"
          aria-label="프로필"
        >
          U
        </button>
      </div>
    </header>
  );
}
