import { MOCK_STREAMS } from "@/lib/mockData";
import LiveCard from "./LiveCard";

export default function LiveGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {MOCK_STREAMS.map((stream) => (
        <LiveCard key={stream.id} stream={stream} />
      ))}
    </div>
  );
}
