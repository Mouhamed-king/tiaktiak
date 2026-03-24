import { useNavigate } from "react-router";
import svgPaths from "../../imports/svg-a3mukb3fee";
import imgFrame12 from "figma:asset/ab44109568bf66c05b83f2d9ad4d278fdff86f69.png";
import imgFrame13 from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";
import { MapView } from "../components/MapView";
import { Settings, Clock } from "lucide-react";
import Group5 from "../../imports/Group5";
import Vector from "../../imports/Vector-73-594";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white relative w-full min-h-screen max-w-[430px] mx-auto" data-name="Home">
      {/* Arrière-plan Group5 */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <Group5 />
      </div>

      {/* Logo TiakTiak en haut à gauche */}
      <div className="absolute left-[19px] top-[13px] w-[80px] h-[60px]">
        <Vector />
      </div>

      {/* Point jaune de départ (en haut) */}
      <div className="absolute flex items-center justify-center left-[50px] size-[30px] top-[90px] z-10">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="overflow-clip relative size-[30px]" data-name="location_on">
            <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 20.8333">
                <path d={svgPaths.pe88a580} fill="#FDD700" id="icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Moto sur la ligne partant du point jaune - rotation et position */}
      <div className="absolute left-[120px] top-[100px] w-[100px] h-[80px] z-10">
        <div className="w-full h-full rotate-[25deg]">
          <img 
            alt="Moto de livraison" 
            className="w-full h-full object-contain pointer-events-none" 
            src={imgFrame13} 
          />
        </div>
      </div>
      
      <button 
        onClick={() => navigate('/search?type=livraison')}
        className="absolute h-[142px] left-[23px] rounded-[20px] top-[145px] w-[171px] hover:opacity-90 transition-opacity"
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame12} />
      </button>
      
      <button 
        onClick={() => navigate('/search?type=transport')}
        className="absolute h-[142px] left-[234px] rounded-[20px] top-[145px] w-[170px] hover:opacity-90 transition-opacity"
      >
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[20px] size-full" src={imgFrame13} />
      </button>
      
      <p className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[42px] not-italic text-[20px] text-black top-[287px] w-[119px]">Livraison</p>
      <p className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[257px] not-italic text-[20px] text-black top-[287px] w-[119px]">Transport</p>
      
      {/* Carte Mapbox agrandie jusqu'au footer */}
      <div className="absolute left-[23px] right-[23px] rounded-[30px] overflow-hidden" style={{ top: '487px', bottom: '120px' }}>
        <MapView 
          latitude={14.6928}
          longitude={-17.4467}
          zoom={11}
          markers={[
            { latitude: 14.7645, longitude: -17.3660, color: '#FDD700', label: '' },
            { latitude: 14.6937, longitude: -17.4441, color: '#FDD700', label: '' },
          ]}
          className="w-full h-full"
          showControls={false}
        />
      </div>
      
      <div className="absolute bg-black h-[5px] left-[147px] top-[899px] w-[136px]" />
      
      <button 
        onClick={() => navigate('/search')}
        className="absolute bg-[#e0e0e0] h-[70px] left-[46px] rounded-[50px] top-[396px] w-[341px] hover:bg-[#d0d0d0] transition-colors flex items-center justify-between px-6"
      >
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#49454f] text-[22px]">
          Où allez vous ?
        </span>
        <svg className="w-6 h-6 flex-shrink-0" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" id="icon" />
        </svg>
      </button>

      {/* Navigation Footer Professionnelle */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-[430px] mx-auto px-6 py-4">
          <div className="flex items-center justify-around">
            {/* Paramètres */}
            <button
              onClick={() => navigate('/settings')}
              className="flex flex-col items-center gap-2 group transition-all hover:scale-105 active:scale-95"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#00983A] rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-[#00983A] to-[#007a2e] rounded-full p-3 shadow-lg group-hover:shadow-xl transition-shadow">
                  <Settings className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-[11px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-gray-600 group-hover:text-[#00983A] transition-colors">
                Paramètres
              </span>
            </button>

            {/* Historique */}
            <button
              onClick={() => navigate('/history')}
              className="flex flex-col items-center gap-2 group transition-all hover:scale-105 active:scale-95"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#FDD700] rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-[#FDD700] to-[#ddb800] rounded-full p-3 shadow-lg group-hover:shadow-xl transition-shadow">
                  <Clock className="w-6 h-6 text-[#856404]" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-[11px] font-['Inter:Semi_Bold',sans-serif] font-semibold text-gray-600 group-hover:text-[#856404] transition-colors">
                Historique
              </span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}