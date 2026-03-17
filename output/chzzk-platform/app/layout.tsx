import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "CHZZK - 네이버 라이브 스트리밍",
  description: "CHZZK - 네이버의 라이브 스트리밍 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {/* Global container */}
        <div className="flex h-screen w-full bg-[#0f0f0f] text-white overflow-hidden">
          {/* Fixed Header */}
          <Header />

          {/* Main body below header */}
          <div className="flex flex-1 pt-[64px] overflow-hidden w-full">
            {/* Left sidebar */}
            <Sidebar />

            {/* Center content area */}
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
