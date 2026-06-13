"use client";

import {
  Play,
  Pause,
  MapPin,
  Clock,
  TrendingUp,
  Medal,
  Route,
  ChevronRight,
  Activity as ActivityIcon,
  Calendar1,
} from "lucide-react";

export default function ActivityPage() {
  // Calendar data matching your prompt: M T W T F S S -> ● ● ○ ● ● ● ○
  const weekDays = [
    { day: "M", active: true },
    { day: "T", active: true },
    { day: "W", active: false },
    { day: "T", active: true },
    { day: "F", active: true },
    { day: "S", active: true },
    { day: "S", active: false },
  ];

  const recentActivities = [
    { title: "Morning Run", distance: "5.2 km", time: "31 mins", type: "run" },
    {
      title: "Chennai Marathon",
      distance: "21.1 km",
      time: "2h 15m",
      type: "race",
    },
    { title: "Trail Run", distance: "12.3 km", time: "1h 22m", type: "trail" },
  ];

  return (
    <div className="w-full px-6 pt-12 md:pt-16 pb-12 transition-colors duration-300">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Activity
        </h1>
      </header>

      <div className="max-w-2xl space-y-8">
        {/* 1. CURRENT RUN CARD & START BUTTON */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Current Run Active Card */}
          <div className="bg-[var(--surface)] rounded-[2rem] p-6 text-[var(--foreground)] border border-[var(--border)] shadow-xl relative overflow-hidden group">
            {/* Pulsing indicator */}
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3e635] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#a3e635]"></span>
              </span>
              <span className="text-xs font-bold text-[#a3e635] tracking-widest uppercase">
                Live
              </span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <ActivityIcon className="w-5 h-5 text-[#a3e635]" />
              </div>
              <h2 className="font-bold text-lg">Current Run</h2>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-2xl font-bold">8.3</p>
                <p className="text-xs text-gray-400 font-medium">km</p>
              </div>
              <div>
                <p className="text-2xl font-bold">52:14</p>
                <p className="text-xs text-gray-400 font-medium">Time</p>
              </div>
              <div>
                <p className="text-2xl font-bold">6:17</p>
                <p className="text-xs text-gray-400 font-medium">/km</p>
              </div>
            </div>

            <button className="w-full bg-[#a3e635]/10 hover:bg-[#a3e635]/20 text-gray-900 dark:text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 backdrop-blur-md">
              <Pause className="w-5 h-5 fill-white" />
              Resume
            </button>
          </div>

          {/* Start New Run Action */}
          <div className="bg-[#E8F0E3] dark:bg-[#a3e635]/10 rounded-[2rem] p-6 border border-[#a3e635]/20 flex flex-col justify-center items-center text-center transition-colors">
            <div className="w-16 h-16 bg-[#a3e635] rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(163,230,53,0.4)]">
              <Play className="w-7 h-7 text-black fill-black ml-1" />
            </div>
            <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
              Start Marathon
            </h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 font-medium mb-6 px-4">
              Begin GPS tracking, timer, and distance calculation.
            </p>
            <button className="w-full bg-[#a3e635] hover:bg-[#8fd128] text-black font-extrabold py-3.5 rounded-xl transition-colors shadow-sm">
              Start Run
            </button>
          </div>
        </section>

        {/* 2. ACTIVITY STATISTICS */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase mb-4">
            All-Time Stats
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 transition-colors">
              <Route className="w-6 h-6 text-gray-400 dark:text-zinc-500 mb-3" />
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
                542{" "}
                <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">
                  km
                </span>
              </p>
              <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1">
                Total Distance
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 transition-colors">
              <TrendingUp className="w-6 h-6 text-gray-400 dark:text-zinc-500 mb-3" />
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
                67
              </p>
              <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1">
                Total Runs
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 transition-colors">
              <Clock className="w-6 h-6 text-gray-400 dark:text-zinc-500 mb-3" />
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
                104{" "}
                <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">
                  hrs
                </span>
              </p>
              <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1">
                Total Time
              </p>
            </div>
          </div>
        </section>

        {/* 3. ACTIVITY CALENDAR */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">
              This Week
            </h3>
            <button className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
              <Calendar1 className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-gray-100 dark:border-zinc-800 flex justify-between items-center shadow-sm dark:shadow-none transition-colors">
            {weekDays.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-gray-400 dark:text-zinc-500">
                  {item.day}
                </span>
                {item.active ? (
                  <div className="w-8 h-8 rounded-full bg-[#a3e635] flex items-center justify-center shadow-[0_0_10px_rgba(163,230,53,0.3)]">
                    <div className="w-2.5 h-2.5 bg-gray-900 rounded-full"></div>
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-gray-100 dark:border-zinc-800 flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-200 dark:bg-zinc-700 rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. RECENT ACTIVITIES */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">
              Recent Activities
            </h3>
            <button className="text-sm font-bold text-gray-900 text-[#a3e635] hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="bg-white dark:bg-zinc-900 rounded-2xl p-4 border border-gray-100 dark:border-zinc-800 flex items-center justify-between hover:border-gray-300 dark:hover:border-zinc-700 transition-all cursor-pointer group shadow-sm dark:shadow-none"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      activity.type === "race"
                        ? "bg-orange-100 dark:bg-orange-900/30"
                        : "bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800"
                    }`}
                  >
                    {activity.type === "race" ? (
                      <Medal className="w-6 h-6 text-orange-500" />
                    ) : (
                      <MapPin className="w-6 h-6 text-gray-800 dark:text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-base">
                      {activity.title}
                    </h4>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-zinc-400 font-medium mt-0.5">
                      <span>{activity.distance}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-600"></span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 dark:text-zinc-600 group-hover:text-gray-900 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
