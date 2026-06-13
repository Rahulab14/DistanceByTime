import { Square } from 'lucide-react';
import { useLocationStore } from '../../store/locationStore';
import { useEffect, useState } from 'react';

export default function ActiveRunDashboard() {
  const { stopRun, runDistance, suggestedRoutes, activeRouteIndex } = useLocationStore();
  const [seconds, setSeconds] = useState(0);

  const activeRoute = suggestedRoutes[activeRouteIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const avgPace = runDistance > 0 ? (seconds / 60) / runDistance : 0;
  const formatPace = (paceStr: number) => {
    if (paceStr === 0) return "--:--";
    const mins = Math.floor(paceStr);
    const secs = Math.floor((paceStr - mins) * 60);
    return `${mins}'${secs.toString().padStart(2, '0')}"`;
  };

  return (
    <div className="absolute top-12 left-4 right-4 md:top-8 md:left-8 md:right-auto md:w-[320px] bg-black/80 backdrop-blur-xl rounded-3xl border border-zinc-800/50 shadow-2xl z-[1000] text-white p-5 flex flex-col pointer-events-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]"></div>
          <span className="text-xs font-black uppercase tracking-widest text-orange-500">Live</span>
        </div>
        <span className="text-xs font-medium text-zinc-400">{activeRoute?.name || 'Free Run'}</span>
      </div>

      {/* Main Stats Row */}
      <div className="flex items-end gap-4 mb-5 border-b border-zinc-800/50 pb-5">
        <div className="flex flex-col">
          <div className="text-5xl font-black tabular-nums tracking-tighter leading-none">
            {runDistance.toFixed(2)}
          </div>
          <div className="text-zinc-500 font-bold uppercase tracking-wider text-[10px] mt-1.5 ml-1">
            Kilometers
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="flex justify-between items-center mb-6 px-1">
        <div className="flex flex-col">
          <div className="text-xl font-bold tabular-nums">{formatTime(seconds)}</div>
          <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider mt-0.5">Time</div>
        </div>
        <div className="w-px h-8 bg-zinc-800/50"></div>
        <div className="flex flex-col items-end">
          <div className="text-xl font-bold tabular-nums">{formatPace(avgPace)}</div>
          <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider mt-0.5">Pace</div>
        </div>
      </div>

      {/* Stop Button */}
      <button 
        onClick={stopRun}
        className="w-full bg-zinc-900 hover:bg-zinc-800 border border-red-900/30 text-red-500 hover:text-red-400 rounded-xl py-3.5 flex items-center justify-center gap-2 font-bold transition-all active:scale-95 shadow-lg"
      >
        <Square className="w-4 h-4 fill-current" />
        Stop Workout
      </button>

    </div>
  );
}
