"use client";

import { FiMenu } from "react-icons/fi";
import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        closeMobile={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main
        className={`flex-1 h-full overflow-auto transition-all duration-300 
         ml-0`}
      >
        <div className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow w-full">

          {/* Desktop Sidebar Toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="md:block hidden cursor-pointer"
          >
            <FiMenu size={26} />
          </button>

          {/* Mobile Sidebar Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden block"
          >
            <FiMenu size={26} />
          </button>

         
        </div>

        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
