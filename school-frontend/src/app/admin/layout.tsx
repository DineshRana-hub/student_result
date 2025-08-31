"use client"

import { Sidebar } from "@/components/layout/admin/Sidebar";
import { Topbar } from "@/components/layout/admin/Topbar";
import { useState } from "react";




export default function RootLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    
      
        <div className="flex min-h-screen">
          {/* Sidebar stays fixed on the left */}
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          {/* Main content area */}
          <main className="flex-1 min-h-screen pl-0 lg:pl-64">
            {/* Topbar is always visible */}
            <Topbar   setSidebarOpen={setSidebarOpen}/>

            {/* Page-specific content goes here */}
            <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
              {children}
            </div>
          </main>
        </div>
     
   
  );
}
