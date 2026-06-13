import { RouteDetails } from '../store/locationStore';

// Generate multiple loops using OSRM
export const generateRoute = async (
  startPos: [number, number],
  targetDistanceKm: number
): Promise<RouteDetails[]> => {
  const routes: RouteDetails[] = [];
  const [lat, lon] = startPos;
  
  // To get a loop of length `targetDistanceKm`, the rough radius is D / (2 * PI)
  // We will generate 3 loops by placing waypoints at 120-degree intervals.
  const r = targetDistanceKm / (2 * Math.PI * 111); // 1 degree latitude is approx 111km
  
  const angles = [
    [0, 120, 240],    // Loop 1 (North/East)
    [120, 240, 360],  // Loop 2 (South)
    [240, 360, 120]   // Loop 3 (West)
  ];

  for (let i = 0; i < angles.length; i++) {
    try {
      const waypoints = angles[i].map(angle => {
        const rad = angle * Math.PI / 180;
        return [lon + r * Math.cos(rad), lat + r * Math.sin(rad)];
      });
      
      const coordsString = `${lon},${lat};${waypoints[0][0]},${waypoints[0][1]};${waypoints[1][0]},${waypoints[1][1]};${waypoints[2][0]},${waypoints[2][1]};${lon},${lat}`;
      const url = `https://router.project-osrm.org/route/v1/foot/${coordsString}?overview=full&geometries=geojson`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        const distanceKm = route.distance / 1000;
        
        // Convert GeoJSON coords [lon, lat] to Leaflet coords [lat, lon]
        const leafletCoords = route.geometry.coordinates.map((c: number[]) => [c[1], c[0]] as [number, number]);
        
        // Mocking Elevation based on distance variation
        const elevation = Math.floor(distanceKm * (10 + i * 5));
        
        let difficulty: 'Easy' | 'Medium' | 'Hard' = 'Easy';
        if (distanceKm > 6 || elevation > 50) difficulty = 'Medium';
        if (distanceKm > 15 || elevation > 150) difficulty = 'Hard';

        // Calculate estimated time (average running pace ~6 mins/km)
        const mins = Math.floor(distanceKm * 6);
        const hours = Math.floor(mins / 60);
        const remainingMins = mins % 60;
        const estimatedTime = hours > 0 ? `${hours}h ${remainingMins}m` : `Est. ${mins}m`;

        const qualities = ["Good roads", "Mostly good roads", "Some busy roads"];
        
        routes.push({
          id: `route-${i}`,
          name: `${distanceKm.toFixed(1)} km Route`,
          distance: distanceKm,
          elevation,
          difficulty,
          quality: qualities[i % qualities.length],
          coords: leafletCoords,
          estimatedTime
        });
      }
    } catch (e) {
      console.error(`Failed to fetch route ${i}`, e);
    }
  }

  // Sort by closest to target distance
  routes.sort((a, b) => Math.abs(a.distance - targetDistanceKm) - Math.abs(b.distance - targetDistanceKm));

  return routes;
};
