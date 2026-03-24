import { useNavigate } from "react-router";
import Vector from "../../imports/Vector-73-594";
import svgPaths from "../../imports/svg-6nsjvg1ylf";
import imgFrame13 from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="bg-white relative w-full h-screen max-w-[430px] mx-auto overflow-hidden">
      {/* Barre système iOS en bas */}
      <div className="absolute bg-black h-[5px] left-[147px] top-[901px] w-[136px]" />
      
      {/* Image de la moto en haut à gauche - rotation */}
      <div className="absolute flex h-[211.484px] items-center justify-center left-[60px] top-[52px] w-[219.833px]">
        <div className="flex-none rotate-[32.83deg]">
          <div className="h-[142px] relative rounded-[20px] w-[170px]">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[20px] size-full" src={imgFrame13} />
          </div>
        </div>
      </div>

      {/* Logo TiakTiak au centre */}
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[221px] left-1/2 top-[calc(50%-59.5px)] w-[354px]">
        <Vector />
      </div>

      {/* Groupe avec ligne de trajet et marqueurs */}
      <div className="-translate-x-1/2 absolute left-1/2 top-[81px] w-full h-full">
        {/* Ligne de trajet */}
        <div className="absolute h-[538.96px] left-[89px] opacity-50 top-[151.4px] w-[289px]">
          <div className="absolute inset-[0_-0.27%_0_-0.11%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 290.109 539.791">
              <path d={svgPaths.p16cc0100} stroke="black" />
            </svg>
          </div>
        </div>
        
        {/* Point vert au milieu */}
        <div className="absolute left-[52px] top-[636.08px] opacity-50">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 15.7803">
            <ellipse cx="6.5" cy="7.89017" fill="#008D36" rx="6.5" ry="7.89017" />
          </svg>
        </div>
        
        {/* Marqueur jaune en haut */}
        <div className="absolute flex items-center justify-center left-[52px] size-[74.92px] top-[81px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="opacity-50 overflow-clip relative size-[74.92px]">
              <div className="absolute inset-[8.33%_16.67%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.9464 62.433">
                  <path d={svgPaths.p1d9c5500} fill="#FDD700" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Marqueur rouge en bas */}
        <div className="absolute flex items-center justify-center left-[258.54px] size-[74.92px] top-[636.08px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="opacity-50 overflow-clip relative size-[74.92px]">
              <div className="absolute inset-[8.33%_16.67%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.9464 62.433">
                  <path d={svgPaths.p1d9c5500} fill="#E30613" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Boutons en bas */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[120px] flex flex-col items-center gap-4">
        {/* Bouton Connexion */}
        <button 
          onClick={() => navigate('/login')}
          className="font-['Aclonica:Regular',sans-serif] text-[24px] text-black hover:opacity-70 transition-opacity"
        >
          Connexion
        </button>

        {/* Bouton Inscription */}
        <div className="font-['Roboto:Medium',sans-serif] font-medium text-[24px] text-black tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          <button 
            onClick={() => navigate('/signup')}
            className="hover:opacity-70 transition-opacity"
          >
            Inscription
          </button>
        </div>
      </div>
    </div>
  );
}