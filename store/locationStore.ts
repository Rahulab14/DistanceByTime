import { create } from 'zustand';
import * as turf from '@turf/turf';

export interface RouteDetails {
  id: string;
  name: string;
  distance: number; // in km
  elevation: number; // in m
  difficulty: 'Easy' | 'Medium' | 'Hard';
  quality: string;
  coords: [number, number][];
  estimatedTime: string;
}

interface LocationState {
  position: [number, number] | null;
  suggestedRoutes: RouteDetails[];
  activeRouteIndex: number;
  
  // Tracking State
  isTracking: boolean;
  runPath: [number, number][];
  runDistance: number;
  
  setPosition: (pos: [number, number] | null) => void;
  setRoutes: (routes: RouteDetails[]) => void;
  setActiveRoute: (index: number) => void;
  clearRoutes: () => void;
  
  // Tracking Actions
  startRun: () => void;
  stopRun: () => void;
  updateRunLocation: (pos: [number, number]) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  position: null,
  suggestedRoutes: [],
  activeRouteIndex: 0,
  
  isTracking: false,
  runPath: [],
  runDistance: 0,
  
  setPosition: (position) => set({ position }),
  setRoutes: (suggestedRoutes) => set({ suggestedRoutes, activeRouteIndex: 0 }),
  setActiveRoute: (activeRouteIndex) => set({ activeRouteIndex }),
  clearRoutes: () => set({ suggestedRoutes: [], activeRouteIndex: 0, isTracking: false, runPath: [], runDistance: 0 }),
  
  startRun: () => set((state) => ({ 
    isTracking: true, 
    runPath: state.position ? [state.position] : [], 
    runDistance: 0 
  })),
  
  stopRun: () => set({ isTracking: false, runPath: [], runDistance: 0 }),
  
  updateRunLocation: (newPos) => set((state) => {
    if (!state.isTracking) return { position: newPos };
    
    let newDistance = state.runDistance;
    const lastPos = state.runPath[state.runPath.length - 1];
    
    if (lastPos) {
      // Turf expects [lon, lat]
      const p1 = turf.point([lastPos[1], lastPos[0]]);
      const p2 = turf.point([newPos[1], newPos[0]]);
      const dist = turf.distance(p1, p2, { units: 'kilometers' });
      newDistance += dist;
    }
    
    return {
      position: newPos,
      runPath: [...state.runPath, newPos],
      runDistance: newDistance
    };
  }),
}));
