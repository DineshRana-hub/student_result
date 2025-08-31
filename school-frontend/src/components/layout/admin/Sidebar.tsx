"use client";

import {
  Home,
  School,Users,BarChart,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { label: "Dashboard", icon: Home, href: "/dashboard" },
  { label: "Schools", icon: School, href: "/schools" },
  { label: "Principals", icon: Users, href: "/principals" },
  { label: "Teachers", icon: Users, href: "/teachers" },
  { label: "Students", icon: Users, href: "/students" },
  { label: "Reports", icon: BarChart, href: "/reports" },
  { label: "Settings", icon: Settings, href: "/settings" },
];
export function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200">
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-semibold">
            School<span className="text-blue-600">Admin</span>
          </span>
        </div>

        {/* Nav Items */}
        <nav className="p-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl transition hover:bg-gray-100 ${
                  isActive ? "bg-gray-100 text-blue-700" : "text-gray-700"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar (Drawer) */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          sidebarOpen ? "block" : "hidden"
        }`}
      >
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setSidebarOpen(false)}
        />

        {/* Drawer */}
        <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-50 p-4">
          {/* Close button */}
          <button
            className="mb-4 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>

          {/* Nav Items */}
          <nav className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl transition hover:bg-gray-100 ${
                    isActive ? "bg-gray-100 text-blue-700" : "text-gray-700"
                  }`}
                  onClick={() => setSidebarOpen(false)} // auto-close on nav click
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}




