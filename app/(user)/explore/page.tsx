"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  MapPin,
  Navigation2,
  Bookmark,
  Layers,
  Compass,
  Route as RouteIcon,
  X
} from "lucide-react";
import { useLocationStore } from "../../../store/locationStore";
import { generateRoute } from "../../../services/routeService";
import RouteCard from "../../../components/map/RouteCard";
import ActiveRunDashboard from "../../../components/map/ActiveRunDashboard";

// Dynamically import the map component to avoid SSR issues with Leaflet
const ExploreMap = dynamic(() => import("../../../components/map/ExploreMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-zinc-950 flex items-center justify-center text-zinc-500">
      Loading map...
    </div>
  ),
});

export default function ExplorePage() {
  const { position, suggestedRoutes, activeRouteIndex, setRoutes, updateRunLocation, isTracking, setPosition } = useLocationStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Check if the browser supports geolocation
    if (!("geolocation" in navigator)) {
      setLocationError("Geolocation is not supported by your browser.");
      return;
    }

    // 2. Check if we are in a secure context (HTTPS or localhost)
    if (window.isSecureContext === false) {
      setLocationError("Geolocation requires HTTPS or localhost. Mobile IP testing will block GPS access.");
    }

    // Start tracking user location
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setLocationError(null);
        updateRunLocation([pos.coords.latitude, pos.coords.longitude]);
      },
      (error) => {
        console.warn(`Geolocation Error (${error.code}): ${error.message}`);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Location access denied. Ensure you use HTTPS/localhost or check site permissions.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError("Location information is currently unavailable.");
            break;
          case error.TIMEOUT:
            setLocationError("Location request timed out. Trying again...");
            break;
          default:
            setLocationError("An unknown location error occurred.");
            break;
        }
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [updateRunLocation]);

  const handleGenerateRoute = async (distance: number) => {
    if (!position) {
      setLocationError("We need your location first to generate a route.");
      return;
    }
    
    setIsGenerating(true);
    try {
      const routes = await generateRoute(position, distance);
      setRoutes(routes);
    } catch (error) {
      console.error("Error generating route:", error);
      setLocationError("Failed to generate routes. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative h-screen w-full bg-zinc-950 overflow-hidden font-sans">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
        <ExploreMap />
      </div>

      {/* Top Search Bar & Filters */}
      {!isTracking && (
        <div className="absolute top-0 left-0 right-0 z-10 p-4 pt-12 md:pt-6 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none pb-12">
          <div className="max-w-md mx-auto pointer-events-auto">
            {/* Search Bar */}
            <div className="relative mb-4 flex items-center gap-2">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search locations"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white text-base rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all placeholder-zinc-500 shadow-lg"
                />
              </div>
              <button className="bg-zinc-900 border border-zinc-800 p-3 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
                <Bookmark className="h-5 w-5" />
                <span className="ml-1 text-sm hidden md:inline">Saved</span>
              </button>
            </div>

            {/* Location Error Toast Notification */}
            {locationError && (
              <div className="mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-4 py-3 rounded-xl flex items-start justify-between backdrop-blur-md shadow-lg animate-in fade-in slide-in-from-top-2">
                <span className="font-medium pr-2 leading-relaxed">{locationError}</span>
                <button 
                  onClick={() => setLocationError(null)} 
                  className="text-red-500 hover:text-red-300 mt-0.5 shrink-0 transition-colors"
                  aria-label="Dismiss error"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              <button className="bg-zinc-900/90 backdrop-blur-sm text-zinc-200 border border-zinc-700 px-4 py-2 rounded-full text-sm font-medium shrink-0 shadow-lg hover:bg-zinc-800 transition-colors">
                Routes
              </button>
              <button className="bg-zinc-900/90 backdrop-blur-sm text-zinc-200 border border-zinc-700 px-4 py-2 rounded-full text-sm font-medium shrink-0 shadow-lg hover:bg-zinc-800 transition-colors">
                Length
              </button>
              <button className="bg-zinc-900/90 backdrop-blur-sm text-zinc-200 border border-zinc-700 px-4 py-2 rounded-full text-sm font-medium shrink-0 shadow-lg hover:bg-zinc-800 transition-colors">
                Difficulty
              </button>
              <button className="bg-zinc-900/90 backdrop-blur-sm text-zinc-200 border border-zinc-700 px-4 py-2 rounded-full text-sm font-medium shrink-0 shadow-lg hover:bg-zinc-800 transition-colors">
                Elevation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Right Side Map Controls */}
      {!isTracking && (
        <div className="absolute right-4 top-1/4 flex flex-col gap-4 z-10">
          
          {/* Distance Generators Vertical Pill */}
          <div className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 rounded-full p-1.5 flex flex-col gap-1.5 shadow-xl">
            <div className="w-10 h-10 flex items-center justify-center text-orange-500 mb-1">
               <RouteIcon className="w-5 h-5" />
            </div>
            {[3, 5, 10, 21].map((dist) => (
              <button
                key={dist}
                onClick={() => handleGenerateRoute(dist)}
                disabled={isGenerating || !position}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all disabled:opacity-50 ${
                  isGenerating 
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" 
                    : "bg-zinc-800 text-white hover:bg-orange-500 hover:text-black cursor-pointer"
                }`}
                title={`Generate ${dist}km Route`}
              >
                {dist}k
              </button>
            ))}
          </div>

          {/* Existing View Controls */}
          <div className="flex flex-col gap-2">
            <button className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 w-11 h-11 rounded-full text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </button>
            <button className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 w-11 h-11 rounded-full text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center relative">
              <Layers className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">1</span>
            </button>
            <button className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 w-11 h-11 rounded-full text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center font-bold text-xs">
              3D
            </button>
            <button 
              onClick={() => {
                if (position && "geolocation" in navigator) {
                  navigator.geolocation.getCurrentPosition(pos => updateRunLocation([pos.coords.latitude, pos.coords.longitude]));
                } else if (!position && window.isSecureContext === false) {
                  setLocationError("Cannot fetch location. Mobile IP testing blocks GPS.");
                }
              }}
              className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 w-11 h-11 rounded-full text-white shadow-lg hover:bg-zinc-800 transition-colors mt-2 flex items-center justify-center"
            >
              <Navigation2 className="w-5 h-5" />
            </button>
            <button className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 w-11 h-11 rounded-full text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Route Card overlay or Active Run Dashboard */}
      {isTracking ? (
        <ActiveRunDashboard />
      ) : (
        suggestedRoutes && suggestedRoutes.length > 0 && (
          <RouteCard routes={suggestedRoutes} activeIndex={activeRouteIndex} />
        )
      )}
    </div>
  );
}