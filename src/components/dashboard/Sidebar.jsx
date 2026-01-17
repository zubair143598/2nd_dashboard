"use client";
import axios from "axios";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiLogOut, FiList } from "react-icons/fi";
import { FaUser } from "react-icons/fa";

export default function Sidebar({ collapsed, mobileOpen, closeMobile }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    axios.get("/api/me").then((res) => setUser(res.data.user));
  }, []);

  const handleLogout = async () => {
    await axios.post("/api/logout");
    router.push("/login");
  };

  const pathName = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`bg-gray-900 text-white transition-all duration-300 p-4 hidden md:flex flex-col ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="text-xl font-bold mb-6">{!collapsed && "Admin"}</div>

        <nav className="space-y-6 mt-4">
          <Link
            href="/admin/studentList"
            className="flex items-center gap-3 cursor-pointer"
          >
            <FiList size={22} /> {!collapsed && <span>Student List</span>}
          </Link>

          <div className="flex items-center gap-3">
            <FaUser size={22} /> {!collapsed && <span>{user?.email}</span>}
          </div>

          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleLogout}
          >
            <FiLogOut size={22} /> {!collapsed && <span>Logout</span>}
          </div>
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={closeMobile}
        />
      )}

      <aside
        className={`bg-gray-900 text-white fixed top-0 left-0 h-full z-50 transition-all duration-300 md:hidden ${
          mobileOpen ? "w-64" : "w-0 overflow-hidden"
        }`}
      >
        <nav className="mt-12 space-y-6">
          <Link
            href="/admin/studentList"
            className="flex items-center gap-3 cursor-pointer"
          >
            <FiList size={22} /> <span>Student List</span>
          </Link>

          <div className="flex items-center gap-3">
            <FaUser size={22} /> <p className="text-sm text-gray-300">{user?.email}</p>
          </div>

          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleLogout}
          >
            <FiLogOut size={22} />
            {!collapsed && <span>Logout</span>}
          </div>
        </nav>
      </aside>
    </>
  );
}
