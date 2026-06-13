import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import UserMarker from './UserMarker';
import RouteLayer from './RouteLayer';
import { useLocationStore } from '../../store/locationStore';

function MapUpdater({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      // Use current zoom instead of hardcoding 14
      map.flyTo(position, map.getZoom() || 14, { animate: true });
    }
  }, [position, map]);
  return null;
}

export default function ExploreMap() {
  const { position, suggestedRoutes, activeRouteIndex, isTracking, runPath } = useLocationStore();

  const defaultCenter: [number, number] = [9.9252, 78.1198];

  return (
    <MapContainer
      center={position || defaultCenter}
      zoom={14}
      className="h-full w-full bg-zinc-950 z-0"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors'
      />
      
      <MapUpdater position={position} />
      
      {position && <UserMarker position={position} />}
      {suggestedRoutes && suggestedRoutes.length > 0 && (
        <RouteLayer 
          routes={suggestedRoutes} 
          activeIndex={activeRouteIndex} 
          isTracking={isTracking}
          runPath={runPath}
        />
      )}
    </MapContainer>
  );
}
