import { useNavigate, useLocation } from "react-router";
import { MapView } from "../components/MapView";
import svgPaths from "../../imports/svg-djypw975t2";
import imgRectangle37 from "figma:asset/c3977038fb75b34fac3e395b9992670061e5e163.png";
import imgShape from "figma:asset/11dbcb982f9ba115c7d5cc790cc48a457815fb67.png";

export default function DriverFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const { pickup, dropoff, type, pickupCoords, dropoffCoords } = location.state || { 
    pickup: "Sicap Mbao", 
    dropoff: "Baobab",
    type: "transport",
    pickupCoords: { lat: 14.6928, lng: -17.4467 },
    dropoffCoords: { lat: 14.7167, lng: -17.4677 },
  };

  // Position du conducteur (proche du point de départ)
  const driverPosition = {
    lat: pickupCoords.lat + 0.01,
    lng: pickupCoords.lng - 0.01,
  };

  const handleValidate = () => {
    navigate('/tracking', { state: { pickup, dropoff, type } });
  };

  const handleSearchAnother = () => {
    navigate('/search', { state: { type } });
  };

  const markers = [
    {
      latitude: driverPosition.lat,
      longitude: driverPosition.lng,
      color: '#00983A',
      label: '🏍️',
    },
    {
      latitude: pickupCoords.lat,
      longitude: pickupCoords.lng,
      color: '#FDD700',
      label: 'D',
    },
    {
      latitude: dropoffCoords.lat,
      longitude: dropoffCoords.lng,
      color: '#E30613',
      label: 'A',
    },
  ];

  return (
    <div className="relative size-full max-w-[430px] mx-auto" data-name="iPhone 14 & 15 Pro Max - 28">
      {/* Carte avec le conducteur trouvé */}
      <div className="absolute inset-0 w-full h-[339px]">
        <MapView 
          latitude={(pickupCoords.lat + dropoffCoords.lat) / 2}
          longitude={(pickupCoords.lng + dropoffCoords.lng) / 2}
          zoom={13}
          markers={markers}
          className="w-full h-full"
          showControls={false}
        />
      </div>
      
      <div className="absolute bg-white h-[628px] left-0 rounded-t-[50px] top-[339px] w-[430px]" />
      <div className="absolute bg-[#3c3c3b] h-[5px] left-[182px] rounded-[50px] top-[352px] w-[65px]" />
      
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[normal] left-[137px] text-[20px] text-black top-[592px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        778765623
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[normal] left-[321px] text-[20px] text-black top-[648px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        2500 FCFA
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[normal] left-[88px] text-[20px] text-black top-[648px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        20 KM
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[normal] left-[79px] text-[24px] text-black top-[452px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Alimatou Fatime Diallo
      </p>
      <p className="absolute font-['Poller_One:Regular',sans-serif] leading-[0] left-[94px] not-italic text-[24px] text-black top-[381px] whitespace-nowrap">
        <span className="font-['Aclonica:Regular',sans-serif] leading-[normal]">Chauffeur</span>
        <span className="leading-[normal]">{` `}</span>
        <span className="font-['Aclonica:Regular',sans-serif] leading-[normal]">trouvé</span>
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[normal] left-[70px] text-[20px] text-black top-[524px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        scooter RTR V8 (gris noir)
      </p>
      <p className="absolute font-['Roboto:Medium',sans-serif] font-medium leading-[normal] left-[9px] text-[20px] text-black top-[592px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Téléphone : `}</p>
      <p className="absolute font-['Roboto:Medium',sans-serif] font-medium leading-[normal] left-[264px] text-[20px] text-black top-[648px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Tarif : `}</p>
      <p className="absolute font-['Roboto:Medium',sans-serif] font-medium leading-[normal] left-[12px] text-[20px] text-black top-[648px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Trajet : `}</p>
      
      <div className="absolute flex h-[2px] items-center justify-center left-[6px] top-[697px] w-[418px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.27deg]">
          <div className="h-0 relative w-[418.005px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 418.005 1">
                <line id="Line 2" stroke="var(--stroke-0, black)" x2="418.005" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <button 
        onClick={handleSearchAnother}
        className="absolute bg-[#a1d8c2] hover:bg-[#8fc9b0] h-[58px] left-[7px] rounded-[50px] top-[718px] w-[193px] transition-colors"
      />
      <button 
        onClick={handleValidate}
        className="absolute bg-[#a1d8c2] hover:bg-[#8fc9b0] h-[58px] left-[128px] rounded-[50px] top-[820px] w-[193px] transition-colors"
      />
      
      <div className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[60px] not-italic text-[16px] text-black top-[729px] whitespace-nowrap whitespace-pre pointer-events-none">
        <p className="mb-0">{`Rechercher `}</p>
        <p>un autre</p>
      </div>
      <p className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[175px] not-italic text-[24px] text-black top-[835px] whitespace-nowrap pointer-events-none">Valider</p>
      
      <div className="absolute bg-black h-[5px] left-[154px] top-[916px] w-[136px]" />
      
      <button 
        onClick={() => navigate('/home')}
        className="absolute bg-[#fdd700] h-[44px] left-[28px] overflow-clip top-[16px] w-[41px] rounded-full hover:opacity-90 transition-opacity" 
        data-name="arrow_back"
      >
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3333 29.3333">
            <path d={svgPaths.pa8e3300} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </button>
      
      <div className="absolute left-[7px] size-[46px] top-[513px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle37} />
      </div>
      
      <div className="absolute left-[9px] overflow-clip rounded-[50px] size-[57px] top-[437px]" data-name="Avatar">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 rounded-[50px] size-[40px] top-1/2" data-name="Shape">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[50px] size-full" src={imgShape} />
        </div>
      </div>
    </div>
  );
}