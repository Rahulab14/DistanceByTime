import { Marker } from 'react-leaflet';
import L from 'leaflet';

interface UserMarkerProps {
  position: [number, number];
}

const createCustomIcon = () => {
  return L.divIcon({
    className: 'bg-transparent',
    html: `
      <div class="relative flex items-center justify-center w-8 h-8">
        <div class="absolute w-full h-full bg-blue-500 rounded-full opacity-30 animate-ping"></div>
        <div class="relative w-4 h-4 bg-blue-500 border-2 border-white rounded-full shadow-md"></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

export default function UserMarker({ position }: UserMarkerProps) {
  return <Marker position={position} icon={createCustomIcon()} />;
}
