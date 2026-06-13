"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Activity, Compass, Trophy, User, Plus } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Activity", href: "/activity", icon: Activity },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Achievements", href: "/achievements", icon: Trophy },
  { name: "Profile", href: "/profile", icon: User },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 h-screen border-r border-gray-100 dark:border-zinc-800/60 bg-[var(--surface)] fixed left-0 top-0 py-8 px-6 z-50 transition-colors duration-300">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 bg-[#a3e635] rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-gray-900" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            FitTrack
          </span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-semibold text-sm",
                  isActive
                    ? "bg-gray-100 dark:bg-zinc-900 text-black dark:text-white"
                    : "text-gray-500 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-zinc-900/50",
                )}
              >
                <Icon
                  className={clsx(
                    "w-5 h-5",
                    isActive ? "fill-black dark:fill-white" : "",
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <button className="w-full bg-[#a3e635] text-gray-900 font-bold rounded-2xl py-4 flex items-center justify-center gap-2 hover:bg-[#8fd128] transition-colors shadow-sm">
          <Plus className="w-5 h-5 stroke-[3]" />
          New Workout
        </button>
      </aside>

      <nav className="md:hidden fixed bottom-0 w-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-t border-gray-100 dark:border-zinc-800 px-6 py-5 flex justify-between items-center z-50 safe-area-pb transition-colors duration-300">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.name} href={item.href} className="p-2 relative">
              <Icon
                className={clsx(
                  "w-6 h-6 transition-colors",
                  isActive
                    ? "text-black dark:text-white fill-black dark:fill-white"
                    : "text-gray-400 dark:text-zinc-600",
                )}
              />
            </Link>
          );
        })}
      </nav>

      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-[#a3e635] rounded-full flex items-center justify-center shadow-lg dark:shadow-[0_0_20px_rgba(163,230,53,0.2)] hover:bg-[#8fd128] transition-all z-40">
        <Plus className="w-7 h-7 text-gray-900 stroke-[2.5]" />
      </button>
    </>
  );
}
