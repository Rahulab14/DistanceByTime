"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { 
  Settings, 
  MapPin, 
  Trophy, 
  Image as ImageIcon, 
  Eye, 
  Download, 
  Share2, 
  Moon, 
  Sun, 
  Bell, 
  Crosshair, 
  Ruler, 
  CheckCircle2, 
  Lock,
  ChevronRight,
  Activity
} from 'lucide-react';

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const savedRoutes = [
    { name: "Marina Loop", distance: "5.0 km", type: "Flat" },
    { name: "Trail Route", distance: "12.3 km", type: "Elevation" },
    { name: "City Marathon", distance: "42.2 km", type: "Mixed" },
  ];

  return (
    <div className="w-full px-6 pt-12 md:pt-16 pb-24 transition-colors duration-300">
      
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Profile</h1>
        <button className="p-3 bg-gray-50 dark:bg-zinc-900 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-transparent dark:border-zinc-800">
          <Settings className="w-6 h-6 text-gray-800 dark:text-white" />
        </button>
      </header>

      <div className="max-w-2xl space-y-8">

        {/* 1. PROFILE HEADER */}
        <section className="flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-zinc-800 mb-4 border-4 border-white dark:border-zinc-900 shadow-lg relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#a3e635] border-2 border-white dark:border-zinc-900 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Rahul A B</h2>
          <p className="text-sm font-medium text-gray-500 dark:text-zinc-400 mt-1">Joined Jan 2025</p>
        </section>

        {/* 2. RUNNING SUMMARY */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 text-center shadow-sm transition-colors">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">542</p>
            <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1 uppercase tracking-wide">km Dist</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 text-center shadow-sm transition-colors">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">67</p>
            <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1 uppercase tracking-wide">Runs</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-5 border border-gray-100 dark:border-zinc-800 text-center shadow-sm transition-colors">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">104</p>
            <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-1 uppercase tracking-wide">Hours</p>
          </div>
          <div className="bg-[#E8F0E3] dark:bg-[#a3e635]/10 rounded-3xl p-5 border border-transparent dark:border-[#a3e635]/20 text-center shadow-sm transition-colors">
            <div className="flex justify-center mb-1"><Trophy className="w-5 h-5 text-[#5c7a00] dark:text-[#a3e635]" /></div>
            <p className="text-xl font-bold text-gray-900 dark:text-[#a3e635]">23</p>
            <p className="text-[10px] font-bold text-[#5c7a00] dark:text-[#a3e635] mt-1 uppercase tracking-wide">Achieved</p>
          </div>
        </section>

        {/* 3. MY ROUTE POSTERS */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">My Route Posters</h3>
            <button className="text-sm font-bold text-gray-900 dark:text-[#a3e635] hover:underline">Gallery</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
            {/* Poster Card 1 */}
            <div className="min-w-[240px] bg-gray-900 dark:bg-black rounded-[2rem] p-4 flex flex-col justify-between h-48 relative overflow-hidden group border border-transparent dark:border-zinc-800 shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/40 to-black/80 z-0"></div>
              <div className="relative z-10">
                <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Chennai Marathon</span>
                <h4 className="text-white font-extrabold text-2xl mt-2 leading-tight">21.1 KM<br/>Finisher</h4>
              </div>
              <div className="relative z-10 flex gap-2">
                <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1 transition-colors"><Eye className="w-3.5 h-3.5" /> View</button>
                <button className="w-10 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl flex items-center justify-center transition-colors"><Download className="w-3.5 h-3.5" /></button>
                <button className="w-10 bg-[#a3e635] text-black rounded-xl flex items-center justify-center transition-colors hover:bg-[#8fd128]"><Share2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            {/* Poster Card 2 */}
            <div className="min-w-[240px] bg-gray-900 dark:bg-black rounded-[2rem] p-4 flex flex-col justify-between h-48 relative overflow-hidden group border border-transparent dark:border-zinc-800 shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-black/80 z-0"></div>
              <div className="relative z-10">
                <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Morning Track</span>
                <h4 className="text-white font-extrabold text-2xl mt-2 leading-tight">100 Days<br/>Streak</h4>
              </div>
              <div className="relative z-10 flex gap-2">
                <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1 transition-colors"><Eye className="w-3.5 h-3.5" /> View</button>
                <button className="w-10 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl flex items-center justify-center transition-colors"><Download className="w-3.5 h-3.5" /></button>
                <button className="w-10 bg-[#a3e635] text-black rounded-xl flex items-center justify-center transition-colors hover:bg-[#8fd128]"><Share2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SAVED ROUTES */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase mb-4">Saved Routes</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] p-2 border border-gray-100 dark:border-zinc-800 shadow-sm transition-colors">
            {savedRoutes.map((route, index) => (
              <div key={index} className={`flex items-center justify-between p-4 ${index !== savedRoutes.length - 1 ? 'border-b border-gray-50 dark:border-zinc-800/50' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 dark:bg-black rounded-xl flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                    <MapPin className="w-5 h-5 text-gray-400 dark:text-zinc-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{route.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium mt-0.5">{route.distance} • {route.type}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-zinc-600" />
              </div>
            ))}
          </div>
        </section>

        {/* 5. SETTINGS */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase mb-4">Settings</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] p-2 border border-gray-100 dark:border-zinc-800 shadow-sm transition-colors">
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-zinc-800/50">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-50 dark:bg-black rounded-lg flex items-center justify-center">
                  {mounted && theme === 'dark' ? <Moon className="w-4 h-4 text-gray-400" /> : <Sun className="w-4 h-4 text-gray-400" />}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Dark Mode</h4>
              </div>
              {/* Toggle Switch */}
              {mounted && (
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${theme === 'dark' ? 'bg-[#a3e635]' : 'bg-gray-200 dark:bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform transform ${theme === 'dark' ? 'translate-x-6 bg-black' : 'translate-x-0'}`}></div>
                </button>
              )}
            </div>

            {/* Units */}
            <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-zinc-800/50 cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-50 dark:bg-black rounded-lg flex items-center justify-center">
                  <Ruler className="w-4 h-4 text-gray-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Units</h4>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-400 dark:text-zinc-500">KM</span>
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-zinc-600" />
              </div>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-zinc-800/50 cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-50 dark:bg-black rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-gray-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Notifications</h4>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 dark:text-zinc-600" />
            </div>

            {/* GPS Accuracy */}
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-50 dark:bg-black rounded-lg flex items-center justify-center">
                  <Crosshair className="w-4 h-4 text-gray-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">GPS Accuracy</h4>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#a3e635]">High</span>
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-zinc-600" />
              </div>
            </div>

          </div>
        </section>

        {/* 6. CONNECTED ACCOUNTS */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase mb-4">Connected Accounts</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] p-2 border border-gray-100 dark:border-zinc-800 shadow-sm transition-colors">
            
            {/* Active Account */}
            <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-zinc-800/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 dark:bg-black rounded-xl flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Google</h4>
              </div>
              <span className="text-xs font-bold text-green-600 dark:text-[#a3e635] bg-green-50 dark:bg-[#a3e635]/10 px-3 py-1.5 rounded-full">Connected</span>
            </div>

            {/* Future Integrations */}
            <div className="p-4 opacity-50 cursor-not-allowed">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 dark:bg-black rounded-xl flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                    <Activity className="w-5 h-5 text-gray-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">Strava</h4>
                </div>
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 dark:bg-black rounded-xl flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                    <Activity className="w-5 h-5 text-gray-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">Garmin</h4>
                </div>
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 dark:bg-black rounded-xl flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                    <Activity className="w-5 h-5 text-gray-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">Apple Health</h4>
                </div>
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* Hide Scrollbar CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}