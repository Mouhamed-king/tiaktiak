import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { MapView } from "../components/MapView";
import { MapPin, Navigation, Maximize2, Minimize2 } from "lucide-react";
import AddressAutocomplete from "../components/AddressAutocomplete";

export default function SearchRide() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rideType = searchParams.get('type') || 'transport';
  
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [dropoffCoords, setDropoffCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectingPoint, setSelectingPoint] = useState<'pickup' | 'dropoff' | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Demander la permission et utiliser la position actuelle
  const useCurrentLocation = async (type: 'pickup' | 'dropoff') => {
    setIsGettingLocation(true);
    
    if (!navigator.geolocation) {
      alert("La géolocalisation n'est pas supportée par votre navigateur");
      setIsGettingLocation(false);
      return;
    }

    // Demander explicitement la permission
    try {
      const permission = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
      
      if (permission.state === 'denied') {
        alert("L'accès à votre position a été refusé. Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur.");
        setIsGettingLocation(false);
        return;
      }
    } catch (error) {
      // Certains navigateurs ne supportent pas permissions.query pour geolocation
      console.log("Permission API non disponible, tentative de géolocalisation directe");
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        // Récupérer l'adresse depuis les coordonnées (reverse geocoding)
        try {
          const MAPBOX_TOKEN = 'pk.eyJ1IjoiZmlnbWEtbWFrZSIsImEiOiJjbTBrZzd6bzYwMDJlMmtvaTkzdnFoZ3FuIn0.n_h7HHlfKPzUlwL9MPhVWw';
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${coords.lng},${coords.lat}.json?` +
            `access_token=${MAPBOX_TOKEN}&language=fr`
          );
          
          if (response.ok) {
            const data = await response.json();
            const address = data.features[0]?.place_name || `Position (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`;
            
            if (type === 'pickup') {
              setPickupCoords(coords);
              setPickup(address);
            } else {
              setDropoffCoords(coords);
              setDropoff(address);
            }
          } else {
            throw new Error('Échec du géocodage inverse');
          }
        } catch (error) {
          console.error('Erreur de géocodage inverse:', error);
          // Fallback avec coordonnées
          const fallbackAddress = `Ma position (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`;
          if (type === 'pickup') {
            setPickupCoords(coords);
            setPickup(fallbackAddress);
          } else {
            setDropoffCoords(coords);
            setDropoff(fallbackAddress);
          }
        }
        
        setIsGettingLocation(false);
      },
      (error) => {
        console.error("Erreur de géolocalisation:", error);
        let errorMessage = "Impossible d'obtenir votre position.";
        
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Veuillez autoriser l'accès à votre position dans les paramètres de votre navigateur.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Votre position n'est pas disponible pour le moment.";
            break;
          case error.TIMEOUT:
            errorMessage = "La demande de géolocalisation a expiré. Veuillez réessayer.";
            break;
        }
        
        alert(errorMessage);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Sélectionner un point sur la carte
  const handleMapClick = (lat: number, lng: number) => {
    if (!selectingPoint) return;

    const coords = { lat, lng };
    const address = `Point sélectionné (${lat.toFixed(4)}, ${lng.toFixed(4)})`;

    if (selectingPoint === 'pickup') {
      setPickupCoords(coords);
      setPickup(address);
    } else {
      setDropoffCoords(coords);
      setDropoff(address);
    }

    setSelectingPoint(null);
  };

  const handleSearch = async () => {
    if (!pickup || !dropoff) {
      alert("Veuillez renseigner les deux adresses");
      return;
    }

    setIsSearching(true);
    
    // Générer des coordonnées par défaut pour la démo
    const defaultPickupCoords = pickupCoords || { lat: 14.6928, lng: -17.4467 };
    const defaultDropoffCoords = dropoffCoords || { lat: 14.7167, lng: -17.4677 };
    
    // Simuler la recherche d'un chauffeur
    setTimeout(() => {
      navigate('/driver-found', { 
        state: { 
          pickup, 
          dropoff, 
          type: rideType,
          pickupCoords: defaultPickupCoords,
          dropoffCoords: defaultDropoffCoords,
        } 
      });
    }, 2000);
  };

  // Créer les marqueurs pour la carte
  const markers = [];
  if (pickupCoords) {
    markers.push({
      latitude: pickupCoords.lat,
      longitude: pickupCoords.lng,
      color: '#FDD700',
      label: 'D',
    });
  }
  if (dropoffCoords) {
    markers.push({
      latitude: dropoffCoords.lat,
      longitude: dropoffCoords.lng,
      color: '#E30613',
      label: 'A',
    });
  }

  return (
    <div className="bg-white relative size-full max-w-[430px] mx-auto overflow-hidden">
      {/* Boutons de navigation */}
      {!isFullScreen && (
        <>
          <button 
            onClick={() => navigate('/home')}
            className="absolute bg-[#fdd700] left-[28px] overflow-clip size-[44px] top-[16px] z-10 rounded-full hover:opacity-90 transition-opacity"
            data-name="arrow_back"
          >
            <div className="absolute inset-[16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3333 29.3333">
                <path d="M23.5001 14.6667L5.50008 14.6667M5.50008 14.6667L13.6667 6.5M5.50008 14.6667L13.6667 22.8333" stroke="var(--stroke-0, #1D1B20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" fill="none" />
              </svg>
            </div>
          </button>

          {/* Bouton plein écran */}
          <button
            onClick={() => setIsFullScreen(true)}
            className="absolute right-[28px] top-[16px] z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <Maximize2 className="w-5 h-5 text-gray-700" />
          </button>
        </>
      )}

      {/* Bouton quitter plein écran */}
      {isFullScreen && (
        <button
          onClick={() => setIsFullScreen(false)}
          className="absolute right-[28px] top-[16px] z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
        >
          <Minimize2 className="w-5 h-5 text-gray-700" />
        </button>
      )}

      {/* Message de sélection */}
      {selectingPoint && !isFullScreen && (
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 z-10 bg-[#00983A] text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">
            Cliquez sur la carte pour choisir le point {selectingPoint === 'pickup' ? 'de départ' : "d'arrivée"}
          </span>
        </div>
      )}

      {/* Carte Mapbox */}
      <div className={`relative w-full transition-all duration-300 ${isFullScreen ? 'h-screen' : 'h-[400px]'}`}>
        <MapView 
          latitude={pickupCoords?.lat || 14.6928}
          longitude={pickupCoords?.lng || -17.4467}
          zoom={12}
          markers={markers}
          className="w-full h-full"
          onMapClick={handleMapClick}
        />
      </div>

      {/* Panneau de formulaire */}
      <div className={`absolute left-0 right-0 bg-white rounded-t-[40px] p-6 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 ${isFullScreen ? 'bottom-[-100%]' : 'bottom-0'}`}>
        <div className="w-full max-w-md mx-auto">
          <h2 className="text-2xl font-['Aclonica:Regular',sans-serif] mb-6 text-center">
            {rideType === 'livraison' ? 'Livraison' : 'Transport'}
          </h2>

          <div className="space-y-4 mb-6">
            {/* Départ */}
            <div className="space-y-2">
              <AddressAutocomplete
                placeholder="Adresse de départ"
                value={pickup}
                onChange={setPickup}
                onSelectLocation={(coords, address) => {
                  setPickupCoords(coords);
                  setPickup(address);
                }}
                markerColor="#FDD700"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => useCurrentLocation('pickup')}
                  disabled={isGettingLocation}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#00983A] text-white rounded-full hover:bg-[#007a2e] transition-colors text-sm disabled:bg-gray-400"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{isGettingLocation ? 'Localisation...' : 'Ma position'}</span>
                </button>
                <button
                  onClick={() => setSelectingPoint(selectingPoint === 'pickup' ? null : 'pickup')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-colors text-sm ${
                    selectingPoint === 'pickup' 
                      ? 'bg-[#FDD700] text-black' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Choisir sur carte</span>
                </button>
              </div>
            </div>

            {/* Arrivée */}
            <div className="space-y-2">
              <AddressAutocomplete
                placeholder="Adresse d'arrivée"
                value={dropoff}
                onChange={setDropoff}
                onSelectLocation={(coords, address) => {
                  setDropoffCoords(coords);
                  setDropoff(address);
                }}
                markerColor="#E30613"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => useCurrentLocation('dropoff')}
                  disabled={isGettingLocation}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#00983A] text-white rounded-full hover:bg-[#007a2e] transition-colors text-sm disabled:bg-gray-400"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{isGettingLocation ? 'Localisation...' : 'Ma position'}</span>
                </button>
                <button
                  onClick={() => setSelectingPoint(selectingPoint === 'dropoff' ? null : 'dropoff')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-colors text-sm ${
                    selectingPoint === 'dropoff' 
                      ? 'bg-[#E30613] text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Choisir sur carte</span>
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full bg-[#a1d8c2] hover:bg-[#8fc9b0] disabled:bg-gray-300 text-black font-['Aclonica:Regular',sans-serif] text-xl py-4 rounded-full transition-colors"
          >
            {isSearching ? 'Recherche en cours...' : 'Rechercher'}
          </button>
        </div>
      </div>

      <div className="absolute bg-black h-[5px] left-[147px] bottom-4 w-[136px]" />
    </div>
  );
}