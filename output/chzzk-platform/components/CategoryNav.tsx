"use client";

import { useState } from "react";

const CATEGORIES = ["전체", "라이브", "라운지", "e스포츠", "합방", "버튜버"];

export default function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState("전체");

  return (
    <nav className="flex items-center gap-2 px-4 py-3 bg-[#0f0f0f] border-b border-[#1e1e1e] overflow-x-auto no-scrollbar flex-shrink-0">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            activeCategory === category
              ? "bg-[#00ffa3] text-black font-bold"
              : "bg-[#2a2a2a] text-white hover:bg-[#3e3e3e]"
          }`}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}
