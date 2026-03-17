import CategoryNav from "@/components/CategoryNav";
import LiveGrid from "@/components/LiveGrid";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Category navigation bar */}
      <CategoryNav />

      {/* Section title */}
      <div className="px-4 pt-4">
        <h2 className="text-lg font-bold text-white">
          라이브 방송{" "}
          <span className="text-[#00ffa3]">•</span>
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">지금 인기 있는 방송을 확인하세요</p>
      </div>

      {/* Live stream grid */}
      <LiveGrid />
    </div>
  );
}
