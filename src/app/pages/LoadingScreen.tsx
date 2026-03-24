import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import Vector from "../../imports/Vector-73-594";
import svgPaths from "../../imports/svg-j2fu5i4zt2";
import imgRectangle36 from "figma:asset/ab44109568bf66c05b83f2d9ad4d278fdff86f69.png";

export default function LoadingScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    // Rediriger vers l'écran de bienvenue après 3 secondes
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-white relative w-full h-screen max-w-[430px] mx-auto overflow-hidden">
      {/* Barre système iOS en bas */}
      <div className="absolute bg-black h-[5px] left-[159px] top-[899px] w-[136px]" />
      
      {/* Logo TiakTiak - Utilisation du composant Vector */}
      <div className="-translate-x-1/2 absolute h-[221px] left-[calc(50%-1px)] top-[226px] w-[354px]">
        <Vector />
      </div>
      
      {/* Indicateur de chargement circulaire */}
      <div className="-translate-x-1/2 absolute h-[97px] left-1/2 top-[556px] w-[94px]">
        <div className="absolute flex inset-[52.65%_0.66%_0.02%_63.31%] items-center justify-center">
          <div className="flex-none h-[11.607px] rotate-100 w-[17.176px]">
            <div className="relative size-full">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.6142 27.3042">
                <path clipRule="evenodd" d={svgPaths.p19720900} fill="#369449" fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-7.83%_-5.34%_-7.56%_-7.84%] items-center justify-center">
          <div className="flex-none h-[38.917px] rotate-100 w-[40.004px]">
            <div className="relative size-full">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96.9201 91.5441">
                <path clipRule="evenodd" d={svgPaths.p1be66b00} fill="#706A7F" fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Image de fond avec opacité */}
      <div className="absolute h-[314px] left-[37px] opacity-5 top-[534px] w-[367px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle36} />
      </div>
      
      {/* Lignes décoratives */}
      <div className="absolute h-[705.78px] left-[59px] top-[54px] w-[324.46px]">
        <div className="absolute inset-[0_-0.22%_0_-0.11%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 325.533 706.571">
            <path d={svgPaths.p82ed1a0} opacity="0.08" stroke="black" />
          </svg>
        </div>
      </div>
      
      {/* Icône de localisation jaune (haut gauche) */}
      <div className="absolute flex items-center justify-center left-[14px] size-[90.841px] top-[9px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="opacity-5 overflow-clip relative size-[90.841px]">
            <div className="absolute inset-[8.33%_16.67%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.561 75.7012">
                <path d={svgPaths.p11533900} fill="#FDD700" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Icône de localisation rouge (droite) */}
      <div className="absolute flex items-center justify-center left-[346px] size-[90.841px] top-[263px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="opacity-5 overflow-clip relative size-[90.841px]">
            <div className="absolute inset-[8.33%_16.67%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.561 75.7012">
                <path d={svgPaths.p11533900} fill="#E30613" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Animation de rotation pour le spinner */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-custom {
          animation: spin 1.5s linear infinite;
        }
      `}</style>
      <div className="absolute h-[97px] left-[168px] top-[556px] w-[94px] animate-spin-custom" />
    </div>
  );
}