import { useState, useEffect, useRef } from 'react';
import { MapPin, Loader2 } from 'lucide-react';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZmlnbWEtbWFrZSIsImEiOiJjbTBrZzd6bzYwMDJlMmtvaTkzdnFoZ3FuIn0.n_h7HHlfKPzUlwL9MPhVWw';

interface AddressSuggestion {
  place_name: string;
  center: [number, number]; // [lng, lat]
  text: string;
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelectLocation?: (coords: { lat: number; lng: number }, address: string) => void;
  placeholder: string;
  className?: string;
  markerColor?: string;
}

export default function AddressAutocomplete({
  value,
  onChange,
  onSelectLocation,
  placeholder,
  className = '',
  markerColor = '#00983A'
}: AddressAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Fermer les suggestions quand on clique en dehors
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Rechercher des adresses avec Mapbox
  useEffect(() => {
    if (!value || value.length < 3) {
      setSuggestions([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsLoading(true);
      try {
        // Focus sur le Sénégal
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(value)}.json?` +
          `access_token=${MAPBOX_TOKEN}&` +
          `country=SN&` + // Limiter au Sénégal
          `proximity=-17.4467,14.6928&` + // Dakar comme point central
          `limit=5&` +
          `language=fr`
        );

        if (response.ok) {
          const data = await response.json();
          setSuggestions(data.features || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('Erreur de géocodage:', error);
      } finally {
        setIsLoading(false);
      }
    }, 300); // Debounce de 300ms

    return () => clearTimeout(timeoutId);
  }, [value]);

  const handleSelectSuggestion = (suggestion: AddressSuggestion) => {
    onChange(suggestion.place_name);
    if (onSelectLocation) {
      onSelectLocation(
        { lat: suggestion.center[1], lng: suggestion.center[0] },
        suggestion.place_name
      );
    }
    setShowSuggestions(false);
    setSuggestions([]);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="relative">
        <div 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full" 
          style={{ backgroundColor: markerColor }}
        />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          className={`w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-full focus:border-[#00983A] focus:outline-none ${className}`}
        />
        {isLoading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
          </div>
        )}
      </div>

      {/* Liste des suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-2xl shadow-lg max-h-[300px] overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSelectSuggestion(suggestion)}
              className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors flex items-start gap-3 border-b border-gray-100 last:border-b-0"
            >
              <MapPin className="w-5 h-5 text-[#00983A] flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-black truncate">
                  {suggestion.text}
                </p>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-600 truncate">
                  {suggestion.place_name}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
