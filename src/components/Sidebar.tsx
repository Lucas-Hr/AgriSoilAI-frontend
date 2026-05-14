"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Radar, History, Keyboard, LogOut } from "lucide-react";
import Image from "next/image";
const navItems = [
  {
    href: "/dashboard/capteurs",
    label: "Capteurs",
    icon: (
        <Radar className="w-5 h-5" />
    ),
  },
  {
    href: "/dashboard/historique",
    label: "Historique",
    icon: (
      <History className="w-5 h-5" />
    ),
  },
  {
    href: "/dashboard/inputSensorValues",
    label: "Saisie de données",
    icon: (
      <Keyboard className="w-5 h-5" />
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <aside className="flex flex-col w-64 min-h-screen bg-gradient-to-b from-[#3dc9b0] via-[#52d48a] to-[#a8e85a] px-4 py-6 shrink-0 hidden md:block">
      {/* Brand */}
      <div className="flex items-center gap-2 mb-10">
        <div className="flex justify-center gap-4">
          <Image width={100} height={100} alt="logoISPM" src='/ISPM.jpg' className="rounded-full w-[50px] h-[50px]"/>
          <span className="text-white font-bold text-lg tracking-tight">AgrisolAI</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200
                ${active
                  ? "bg-white/25 text-white"
                  : "text-white/80 hover:bg-white/15 hover:text-white"
                }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-white/15 hover:text-white text-sm font-medium transition-all duration-200 w-full"
      >
        <LogOut className="w-5 h-5" />
        Se déconnecter
      </button>
    </aside>
  );
}