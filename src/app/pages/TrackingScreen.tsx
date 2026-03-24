import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { MapView } from "../components/MapView";
import svgPaths from "../../imports/svg-umkq3v5o1l";
import imgRectangle39 from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";
import imgAvatars3DAvatar21 from "figma:asset/d84e3a5f64c2c39dd46d1330e974885d023ae2d1.png";

export default function TrackingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const [estimatedTime, setEstimatedTime] = useState(5);
  
  // Position du conducteur (simulée, se rapproche progressivement)
  const [driverPosition, setDriverPosition] = useState({
    lat: 14.7167,
    lng: -17.4677,
  });

  // Position de destination (Dakar centre)
  const destination = {
    lat: 14.6928,
    lng: -17.4467,
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setEstimatedTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
      
      // Simuler le mouvement du conducteur vers la destination
      setDriverPosition((prev) => ({
        lat: prev.lat + (destination.lat - prev.lat) * 0.1,
        lng: prev.lng + (destination.lng - prev.lng) * 0.1,
      }));
    }, 3000); // Mise à jour toutes les 3 secondes

    return () => clearInterval(interval);
  }, []);

  const handleCall = () => {
    window.location.href = 'tel:778765623';
  };

  const handleChat = () => {
    // Simuler l'ouverture d'une discussion
    alert("Fonctionnalité de discussion à venir");
  };

  const handleSecurity = () => {
    alert("Numéro d'urgence: 800 00 1234");
  };

  const markers = [
    {
      latitude: driverPosition.lat,
      longitude: driverPosition.lng,
      color: '#00983A',
      label: '🏍️',
    },
    {
      latitude: destination.lat,
      longitude: destination.lng,
      color: '#E30613',
      label: 'A',
    },
  ];

  return (
    <div className="bg-white relative size-full max-w-[430px] mx-auto" data-name="iPhone 14 & 15 Pro Max - 34">
      {/* Carte en temps réel */}
      <div className="absolute h-[590px] left-0 top-0 w-full">
        <MapView 
          latitude={(driverPosition.lat + destination.lat) / 2}
          longitude={(driverPosition.lng + destination.lng) / 2}
          zoom={13}
          markers={markers}
          className="w-full h-full"
          showControls={false}
        />
      </div>
      
      <div className="absolute h-[57.905px] left-[352.79px] top-[49.4px] w-[65.411px]" data-name="3D Avatars / 22">
        <div className="absolute inset-0 rounded-[50px]" data-name="Avatars / 3d_avatar_21">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[50px] size-full" src={imgAvatars3DAvatar21} />
        </div>
      </div>
      
      <button 
        onClick={() => navigate('/home')}
        className="absolute bg-[#fdd700] left-[35.39px] overflow-clip size-[55.761px] top-[48.33px] rounded-full hover:opacity-90 transition-opacity z-10" 
        data-name="arrow_back"
      >
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.1737 37.1737">
            <path d={svgPaths.p21755f00} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </button>

      <p className="-translate-x-1/2 absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[215px] not-italic text-[20px] text-black text-center top-[607px] whitespace-nowrap">
        Arrive dans ~ {estimatedTime}mn
      </p>
      
      <div className="absolute left-[20px] top-[654px]">
        <div className="font-['Roboto:Regular',sans-serif] font-normal leading-[normal] text-[0px] text-black whitespace-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="mb-0 text-[20px]">{`Moussa Djibril Cisse   4.5`}</p>
          <p className="mb-0 text-[24px]">&nbsp;</p>
          <p className="mb-0 text-[20px]">scooter MLS R4 (rouge)</p>
          <p className="mb-0 text-[24px]">&nbsp;</p>
          <p className="font-['Roboto:ExtraBold',sans-serif] font-extrabold mb-0 text-[30px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            SN001775675667
          </p>
          <p className="text-[24px]">&nbsp;</p>
        </div>
        
        <div className="absolute h-[56px] left-[331px] top-[35px] w-[59px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle39} />
        </div>
        
        <div className="flex items-center justify-center top-[28px] w-[353px]">
          <div className="-scale-y-100 flex-none">
            <div className="content-stretch flex flex-col items-start justify-center px-[16px] relative w-[353px]" data-name="Horizontal/Middle-inset">
              <div className="h-0 relative shrink-0 w-full" data-name="Divider">
                <div className="absolute inset-[-1px_0_0_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 321 1">
                    <line id="Divider" stroke="var(--stroke-0, #CAC4D0)" x2="321" y1="0.5" y2="0.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={handleCall}
        className="absolute bg-[#a1d8c2] hover:bg-[#8fc9b0] content-stretch cursor-pointer flex h-[59px] items-center justify-center left-[29px] top-[840px] w-[90px] rounded-full transition-colors"
      >
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative shrink-0">
          <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[20px]">Appeler</p>
          </div>
        </div>
      </button>
      
      <button
        onClick={handleChat}
        className="absolute bg-[#d9d9d9] hover:bg-[#c9c9c9] content-stretch cursor-pointer flex h-[59px] items-center justify-center left-[151px] top-[840px] w-[90px] rounded-full transition-colors"
      >
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative shrink-0">
          <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[20px]">Discussion</p>
          </div>
        </div>
      </button>
      
      <button
        onClick={handleSecurity}
        className="absolute bg-[#d9d9d9] hover:bg-[#c9c9c9] content-stretch cursor-pointer flex h-[59px] items-center justify-center left-[269px] top-[840px] w-[90px] rounded-full transition-colors"
      >
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative shrink-0">
          <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[20px]">Sécurité</p>
          </div>
        </div>
      </button>
      
      <div className="absolute flex h-0 items-center justify-center left-[42px] top-[920px] w-[321px]">
        <div className="-scale-y-100 flex-none">
          <div className="h-0 relative w-[321px]" data-name="Divider">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 321 1">
                <line id="Divider" stroke="var(--stroke-0, #CAC4D0)" x2="321" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}