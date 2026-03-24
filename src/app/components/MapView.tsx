import { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';

// Token Mapbox PUBLIC pour TiakTiak
const MAPBOX_TOKEN = 'pk.eyJ1IjoibW91aGFtZWRrIiwiYSI6ImNtbjF4ZjJsNDB0Yjgyd3BuNHZ5dm56djAifQ.kidQ9k0DN2fvSMLNKYP0WQ';

mapboxgl.accessToken = MAPBOX_TOKEN;

interface MapViewProps {
  latitude?: number;
  longitude?: number;
  zoom?: number;
  markers?: Array<{
    latitude: number;
    longitude: number;
    color?: string;
    label?: string;
  }>;
  onMapClick?: (lat: number, lng: number) => void;
  className?: string;
  showControls?: boolean;
}

export function MapView({
  latitude = 14.6928, // Dakar par défaut
  longitude = -17.4467,
  zoom = 12,
  markers = [],
  onMapClick,
  className = '',
  showControls = true,
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);

  // Initialiser la carte
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [longitude, latitude],
        zoom: zoom,
      });

      // Ajouter les contrôles
      if (showControls) {
        map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
        map.current.addControl(
          new mapboxgl.GeolocateControl({
            positionOptions: {
              enableHighAccuracy: true,
            },
            trackUserLocation: true,
            showUserHeading: true,
          }),
          'top-right'
        );
      }

      // Gestion du clic
      if (onMapClick) {
        map.current.on('click', (e) => {
          onMapClick(e.lngLat.lat, e.lngLat.lng);
        });
      }

      map.current.on('error', (e) => {
        console.error('Mapbox error:', e);
        setMapError('Erreur lors du chargement de la carte');
      });
    } catch (error) {
      console.error('Error initializing map:', error);
      setMapError('Impossible de charger la carte. Vérifiez votre token Mapbox.');
    }

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Gérer les marqueurs
  useEffect(() => {
    if (!map.current) return;

    // Supprimer les anciens marqueurs
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Ajouter les nouveaux marqueurs
    markers.forEach((markerData) => {
      if (!map.current) return;

      // Créer l'élément HTML du marqueur
      const el = document.createElement('div');
      el.style.width = '32px';
      el.style.height = '32px';
      el.style.position = 'relative';

      const markerColor = markerData.color || '#00983A';
      
      el.innerHTML = `
        <div style="
          width: 32px;
          height: 32px;
          background-color: ${markerColor};
          border: 4px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          font-size: 12px;
        ">
          ${markerData.label || ''}
        </div>
        <div style="
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: -8px;
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 12px solid ${markerColor};
        "></div>
      `;

      const marker = new mapboxgl.Marker(el)
        .setLngLat([markerData.longitude, markerData.latitude])
        .addTo(map.current);

      markersRef.current.push(marker);
    });

    // Ajuster la vue pour afficher tous les marqueurs
    if (markers.length > 1 && map.current) {
      const bounds = new mapboxgl.LngLatBounds();
      markers.forEach((marker) => {
        bounds.extend([marker.longitude, marker.latitude]);
      });
      
      map.current.fitBounds(bounds, {
        padding: 50,
        duration: 1000,
      });
    } else if (markers.length === 1 && map.current) {
      map.current.flyTo({
        center: [markers[0].longitude, markers[0].latitude],
        zoom: 14,
        duration: 1000,
      });
    }
  }, [markers]);

  if (mapError) {
    return (
      <div className={`relative ${className} flex items-center justify-center bg-gray-100`}>
        <div className="text-center p-4">
          <p className="text-red-600 font-semibold mb-2">Erreur de carte</p>
          <p className="text-sm text-gray-600">{mapError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div ref={mapContainer} className="w-full h-full" />
    </div>
  );
}