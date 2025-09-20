import SidebarIllustration from "@/components/SidebarIllustration";
import Image from "next/image";
import { ReactNode } from "react";

export default function LayoutAuth({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar Illustration */}
      <div className="hidden md:flex md:w-1/2 bg-white items-center justify-center shadow-lg">
        <SidebarIllustration />
      </div>

      {/* Main Section */}
      <div className="flex flex-col flex-1 items-center justify-center p-6">
        <Image src="/logo.png" alt="School Logo" width={60} height={60} />
        <div className="mt-6 w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
