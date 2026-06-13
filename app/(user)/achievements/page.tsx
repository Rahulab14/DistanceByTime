"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  Bell,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Zap,
  Bike,
  Sun,
  Moon,
} from "lucide-react";

export default function AchievementsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full px-6 pt-12 md:pt-16 pb-12 transition-colors duration-300">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Home
        </h1>
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-3 bg-gray-50 dark:bg-zinc-900 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-zinc-400 hover:text-white" />
              ) : (
                <Moon className="w-5 h-5 text-gray-500 hover:text-black" />
              )}
            </button>
          )}

          {/* Notification Button */}
          <button className="relative p-3 bg-gray-50 dark:bg-zinc-900 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800">
            <Bell className="w-6 h-6 text-gray-800 dark:text-white" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-black dark:bg-[#a3e635] rounded-full border-2 border-white dark:border-zinc-900"></span>
          </button>
        </div>
      </header>

      {/* Main Feed Content */}
      <div className="max-w-2xl">
        {/* Post Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Victor"
              alt="Victor Borg"
              className="w-14 h-14 rounded-full bg-gray-200 dark:bg-zinc-800 object-cover border border-gray-100 dark:border-zinc-700"
            />
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">
                Victor Borg
              </h2>
              <div className="flex items-center text-sm text-gray-500 dark:text-zinc-400 font-medium mt-0.5">
                <span className="flex items-center gap-1.5 text-gray-700 dark:text-zinc-300">
                  <span className="w-2 h-2 rounded-full bg-[#a3e635] shadow-[0_0_8px_rgba(163,230,53,0.6)]"></span>
                  Running
                </span>
                <span className="mx-2 text-gray-300 dark:text-zinc-600">•</span>
                <span>Today at 10:10 AM</span>
              </div>
            </div>
          </div>
          <button className="text-gray-400 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-white transition-colors mt-2 p-2">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Post Title */}
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          Morning Run
        </h3>

        {/* Activity Card */}
        <div className="bg-gray-50 dark:bg-zinc-900 rounded-[2rem] p-5 flex flex-col sm:flex-row gap-6 mb-6 border border-transparent dark:border-zinc-800/50 shadow-sm dark:shadow-xl transition-colors duration-300">
          {/* Mock Map Area */}
          <div className="w-full sm:w-2/3 bg-[#E8F0E3] rounded-3xl relative overflow-hidden h-48 sm:h-56 border border-transparent dark:border-zinc-800 transition-colors duration-300">
            <div
              className="absolute inset-0 opacity-0 opacity-20 transition-opacity duration-300"
              style={{
                backgroundImage:
                  "radial-gradient(#3f3f46 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full opacity-60 opacity-90"
            >
              <path
                d="M 10 80 L 15 40 L 45 50 L 75 30 L 90 60"
                fill="none"
                stroke="#5c7a00"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[#a3e635] drop-shadow-[0_0_4px_rgba(163,230,53,0.5)] transition-colors duration-300"
              />
              <circle
                cx="10"
                cy="80"
                r="4"
                fill="#a3e635"
                stroke="white"
                strokeWidth="2"
                className="stroke-black transition-colors"
              />
              <circle
                cx="90"
                cy="60"
                r="3"
                fill="#333"
                className="fill-white transition-colors"
              />
            </svg>
          </div>

          {/* Activity Stats */}
          <div className="flex flex-row sm:flex-col justify-between sm:justify-center w-full sm:w-1/3 space-y-0 sm:space-y-6">
            <div>
              <p className="text-2xl sm:text-3xl font-bold leading-none tracking-tight text-gray-900 dark:text-white">
                11,35{" "}
                <span className="text-lg text-gray-500 dark:text-zinc-400">
                  km
                </span>
              </p>
              <p className="text-sm text-gray-400 dark:text-zinc-500 font-medium mt-1">
                Distance
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold leading-none tracking-tight text-gray-900 dark:text-white">
                32:12
              </p>
              <p className="text-sm text-gray-400 dark:text-zinc-500 font-medium mt-1">
                Duration
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold leading-none tracking-tight text-gray-900 dark:text-white">
                7:20
                <span className="text-lg text-gray-500 dark:text-zinc-400">
                  /km
                </span>
              </p>
              <p className="text-sm text-gray-400 dark:text-zinc-500 font-medium mt-1">
                Avg Pace
              </p>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-8 mb-12 border-b border-gray-100 dark:border-zinc-800 pb-8 transition-colors">
          <button className="flex items-center gap-2.5 text-gray-600 dark:text-zinc-300 font-bold hover:text-black dark:hover:text-white transition-colors">
            <ThumbsUp className="w-6 h-6 stroke-[2.5]" />
            <span className="text-lg">612</span>
          </button>
          <button className="flex items-center gap-2.5 text-gray-600 dark:text-zinc-300 font-bold hover:text-black dark:hover:text-white transition-colors">
            <MessageCircle className="w-6 h-6 stroke-[2.5]" />
            <span className="text-lg">10</span>
          </button>
        </div>

        {/* Suggested Challenges Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">
              Suggested Challenges
            </h3>
            <button className="text-sm font-bold text-gray-900 text-[#a3e635] hidden sm:block hover:underline">
              See all
            </button>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 gap-5 overflow-x-auto pb-4 hide-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 sm:overflow-visible">
            {/* Challenge Card 1 */}
            <div className="min-w-[160px] sm:min-w-0 border border-gray-100 dark:border-zinc-800 rounded-[2rem] p-5 flex flex-col items-center text-center shadow-sm dark:shadow-none hover:shadow-md hover:border-zinc-700 transition-all bg-white dark:bg-zinc-900">
              <div className="w-16 h-16 bg-gray-900 dark:bg-black rounded-2xl rotate-[10deg] mb-5 flex items-center justify-center relative border border-zinc-800">
                <div className="-rotate-[10deg]">
                  <Zap className="w-7 h-7 text-[#a3e635] fill-[#a3e635]" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#a3e635] text-black text-[11px] font-extrabold w-6 h-6 rounded-full flex items-center justify-center -rotate-[10deg] border-[3px] border-white dark:border-zinc-900">
                  10
                </div>
              </div>
              <h4 className="font-bold text-base leading-snug mb-5 text-gray-900 dark:text-white">
                10K Virtual
                <br />
                Running
              </h4>
              <button className="w-full bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-bold py-3 rounded-xl hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors">
                Join
              </button>
            </div>

            {/* Challenge Card 2 */}
            <div className="min-w-[160px] sm:min-w-0 border border-gray-100 dark:border-zinc-800 rounded-[2rem] p-5 flex flex-col items-center text-center shadow-sm dark:shadow-none hover:shadow-md hover:border-zinc-700 transition-all bg-white dark:bg-zinc-900">
              <div className="w-16 h-16 bg-gray-900 dark:bg-black rounded-2xl rotate-[10deg] mb-5 flex items-center justify-center relative border border-zinc-800">
                <div className="-rotate-[10deg]">
                  <Bike className="w-7 h-7 text-[#a3e635]" />
                </div>
                <div className="absolute -top-1 -right-1 bg-[#a3e635] text-black text-[11px] font-extrabold w-6 h-6 rounded-full flex items-center justify-center -rotate-[10deg] border-[3px] border-white dark:border-zinc-900">
                  +
                </div>
              </div>
              <h4 className="font-bold text-base leading-snug mb-5 text-gray-900 dark:text-white">
                Weekend
                <br />
                Ride
              </h4>
              <button className="w-full bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-bold py-3 rounded-xl hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors">
                Join
              </button>
            </div>

            {/* Extra card visible on desktop grid */}
            <div className="hidden md:flex min-w-[160px] sm:min-w-0 border border-gray-100 dark:border-zinc-800/50 rounded-[2rem] p-5 flex-col items-center text-center shadow-sm dark:shadow-none bg-gray-50 dark:bg-zinc-950/50 transition-colors">
              <div className="w-16 h-16 border-2 border-dashed border-gray-200 dark:border-zinc-700 rounded-2xl mb-5 flex items-center justify-center">
                <span className="text-gray-400 dark:text-zinc-600 font-bold">
                  More
                </span>
              </div>
              <h4 className="font-bold text-base leading-snug mb-5 text-gray-500 dark:text-zinc-500">
                Discover
                <br />
                Events
              </h4>
            </div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
}
