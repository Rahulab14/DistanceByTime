import { useState } from 'react';
import { Play, Info, ChevronUp, ChevronDown } from 'lucide-react';
import { RouteDetails, useLocationStore } from '../../store/locationStore';

interface RouteCardProps {
  routes: RouteDetails[];
  activeIndex: number;
}

export default function RouteCard({ routes, activeIndex }: RouteCardProps) {
  const { setActiveRoute, startRun } = useLocationStore();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!routes || routes.length === 0) return null;

  return (
    <div className={`absolute left-0 right-0 md:left-4 md:w-[450px] bg-[#1a1a1a] rounded-t-3xl md:rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-[1000] text-white flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'bottom-20 md:bottom-4' : 'bottom-20 md:bottom-4 max-h-[60vh] md:max-h-[500px]'}`}>
      
      {/* Collapse Handle */}
      <div 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full flex justify-center items-center py-3 cursor-pointer hover:bg-zinc-800/50 rounded-t-3xl border-b border-zinc-800/50 transition-colors relative"
      >
        <div className="w-12 h-1.5 bg-zinc-700 rounded-full"></div>
        {isCollapsed ? (
          <ChevronUp className="w-5 h-5 text-zinc-500 absolute right-4" />
        ) : (
          <ChevronDown className="w-5 h-5 text-zinc-500 absolute right-4" />
        )}
      </div>

      <div className={`transition-all duration-300 overflow-hidden flex flex-col ${isCollapsed ? 'max-h-0 opacity-0' : 'max-h-[60vh] md:max-h-[500px] opacity-100'}`}>
        {/* Tabs */}
        <div className="flex items-center gap-6 px-6 pt-3 pb-3 border-b border-zinc-800 shrink-0">
          <button className="text-orange-500 font-medium text-sm pb-3 border-b-2 border-orange-500 -mb-3.5">
            Suggested Routes
          </button>
          <button className="text-zinc-500 font-medium text-sm pb-3 flex items-center gap-1 hover:text-zinc-400">
            Road Preference <Info className="w-4 h-4" />
          </button>
        </div>

        {/* Route List */}
        <div className="overflow-y-auto p-4 flex flex-col gap-3 scrollbar-hide pb-8">
          {routes.map((route, index) => {
            const isActive = index === activeIndex;
            return (
              <div 
                key={route.id}
                onClick={() => setActiveRoute(index)}
                className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center ${
                  isActive 
                    ? 'border-orange-500/50 bg-orange-500/5' 
                    : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                }`}
              >
                {isActive && index === 0 && (
                  <span className="absolute -top-3 left-4 bg-orange-600 text-black text-[10px] font-bold px-2 py-0.5 rounded-md">
                    Best
                  </span>
                )}

                <div className="flex gap-4 items-center overflow-hidden">
                  {/* Mini map placeholder */}
                  <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                    <svg className="w-8 h-8 opacity-50" viewBox="0 0 100 100">
                       <path d="M20,80 L30,50 L60,40 L80,60" fill="none" stroke={isActive ? "#ff6b00" : "#52525b"} strokeWidth="4" />
                    </svg>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <h3 className="font-bold text-[15px] leading-tight truncate pr-2">{route.name}</h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mt-1 whitespace-nowrap">
                      <span>{route.elevation} m Elevation</span>
                      <span>•</span>
                      <span>{route.estimatedTime}</span>
                    </div>
                    <div className="text-[11px] mt-1 text-green-500 font-medium truncate pr-2">
                      {route.quality}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 shrink-0 ml-2">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                    route.difficulty === 'Easy' ? 'bg-blue-900/30 text-blue-400 border-blue-900' :
                    route.difficulty === 'Medium' ? 'bg-orange-900/30 text-orange-400 border-orange-900' :
                    'bg-red-900/30 text-red-400 border-red-900'
                  }`}>
                    {route.difficulty}
                  </span>

                  <button 
                    className={`py-1.5 px-4 rounded-full flex items-center gap-1.5 transition-transform active:scale-95 shadow-md font-bold text-sm ${
                      isActive ? 'bg-orange-600 hover:bg-orange-500 text-white' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if(isActive) startRun();
                      else setActiveRoute(index);
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Start
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>
      
      {/* Collapsed Summary */}
      {isCollapsed && (
        <div className="px-6 pb-6 pt-3 flex justify-between items-center transition-all duration-300">
          <div className="flex flex-col">
             <span className="text-orange-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Selected</span>
             <h3 className="text-white font-bold text-lg leading-none">{routes[activeIndex]?.name}</h3>
          </div>
          <button 
            onClick={startRun}
            className="bg-orange-600 hover:bg-orange-500 text-white py-2.5 px-6 rounded-full flex items-center gap-2 font-bold shadow-lg transition-transform active:scale-95 text-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            Start
          </button>
        </div>
      )}

    </div>
  );
}
