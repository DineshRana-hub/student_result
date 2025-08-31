"use client";

import { Bell, Search, Menu } from "lucide-react";
import Image from "next/image";

export function Topbar({ setSidebarOpen }: { setSidebarOpen: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 h-16 flex items-center px-4 sm:px-6 lg:px-8">
      <div className="flex w-full items-center gap-3">
        
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Mobile Title */}
        <div className="lg:hidden text-lg font-semibold">
          School<span className="text-blue-600">Admin</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              className="w-full outline-none text-sm"
              placeholder="Search students, teachers, classes…"
            />
          </div>
        </div>

        {/* Actions */}
        <button className="relative p-2 rounded-xl hover:bg-gray-100">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
            3
          </span>
        </button>

        {/* Avatar */}
        <div className="h-8 w-8 rounded-full overflow-hidden ring-2 ring-gray-200">
          <Image
            src="/images/avatar.png" // 🔹 replace with dynamic user avatar later
            alt="avatar"
            width={32}
            height={32}
          />
        </div>
      </div>
    </header>
  );
}
