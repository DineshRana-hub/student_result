"use client";


import { Home, Users2, GraduationCap, FileText, CalendarCheck2, Settings , X} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";


const nav = [
{ label: "Dashboard", href: "/", icon: Home },
 {
    label: "Students",
    href: "/students",
    icon: Users2,
 
  },
{ label: "Teachers", href: "/teachers", icon: GraduationCap },
{ label: "Results", href: "/results", icon: FileText },
{ label: "Attendance", href: "/attendance", icon: CalendarCheck2 },
{ label: "Settings", href: "/settings", icon: Settings },
];


export function Sidebar({ sidebarOpen, setSidebarOpen }: { sidebarOpen: boolean; setSidebarOpen: (open: boolean) => void }) {
  const pathname = usePathname();


return (
     <>
<aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200">
<div className="h-16 flex items-center px-6 border-b border-gray-200">
<span className="text-xl font-semibold">School<span className="text-blue-600">Admin</span></span>
</div>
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

  <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-50 p-4">
          <button className="mb-4 p-2 rounded-lg hover:bg-gray-100" onClick={() => setSidebarOpen(false)}>
            <X className="h-6 w-6" />
          </button>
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
                  onClick={() => setSidebarOpen(false)}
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