import { Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import { RouteDetails } from '../../store/locationStore';

interface RouteLayerProps {
  routes: RouteDetails[];
  activeIndex: number;
  isTracking?: boolean;
  runPath?: [number, number][];
}

const createArrowIcon = (rotation: number, isActive: boolean) => {
  const color = isActive ? '#ff6b00' : '#8b4513';
  return L.divIcon({
    className: 'bg-transparent',
    html: `
      <div style="transform: rotate(${rotation}deg);" class="w-6 h-6 flex items-center justify-center bg-zinc-900 rounded-full border-2 shadow-md" style="color: ${color}; border-color: ${color};">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const createDistanceIcon = (distance: number, isActive: boolean) => {
  return L.divIcon({
    className: 'bg-transparent',
    html: `<div class="bg-zinc-900 border ${isActive ? 'border-orange-500' : 'border-zinc-700'} text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg whitespace-nowrap">${distance.toFixed(1)} km</div>`,
    iconSize: [60, 24],
    iconAnchor: [30, 12]
  });
};

function getBearing(start: [number, number], end: [number, number]) {
  const [lat1, lon1] = start;
  const [lat2, lon2] = end;
  
  const lat1Rad = lat1 * Math.PI / 180;
  const lat2Rad = lat2 * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  
  const y = Math.sin(dLon) * Math.cos(lat2Rad);
  const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) -
            Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);
  
  const bearing = Math.atan2(y, x) * 180 / Math.PI;
  return (bearing + 360) % 360;
}

export default function RouteLayer({ routes, activeIndex, isTracking, runPath }: RouteLayerProps) {
  if (!routes || routes.length === 0) return null;

  return (
    <>
      {routes.map((route, index) => {
        const isActive = index === activeIndex;
        // If tracking, ONLY show active route
        if (isTracking && !isActive) return null;

        const positions = route.coords;
        if (!positions || positions.length === 0) return null;

        const arrowIndex = Math.max(1, Math.floor(positions.length * 0.1));
        const arrowPos = positions[arrowIndex];
        const nextPos = positions[arrowIndex + 1] || positions[arrowIndex];
        const bearing = nextPos !== arrowPos ? getBearing(arrowPos, nextPos) - 90 : 0;
        
        const midIndex = Math.floor(positions.length / 2);
        const midPos = positions[midIndex];

        return (
          <div key={route.id}>
            <Polyline
              positions={positions}
              pathOptions={{
                color: isActive ? '#ff6b00' : '#8b4513',
                weight: isActive ? 5 : 3,
                opacity: isActive ? 1 : 0.6,
                lineCap: 'round',
              }}
            />
            {isActive && !isTracking && (
               <Polyline
                 positions={positions}
                 pathOptions={{
                   color: '#ff6b00',
                   weight: 15,
                   opacity: 0.15,
                   lineCap: 'round',
                 }}
               />
            )}
            {arrowPos && nextPos !== arrowPos && (
              <Marker position={arrowPos} icon={createArrowIcon(bearing, isActive)} />
            )}
            {midPos && !isTracking && (
              <Marker position={midPos} icon={createDistanceIcon(route.distance, isActive)} />
            )}
          </div>
        );
      })}

      {/* Render actual path taken by user in bright blue */}
      {isTracking && runPath && runPath.length > 0 && (
        <Polyline
          positions={runPath}
          pathOptions={{
            color: '#3b82f6', // blue-500
            weight: 6,
            opacity: 0.9,
            lineCap: 'round',
          }}
        />
      )}
    </>
  );
}
