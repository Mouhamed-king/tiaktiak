import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-r7xd7pqjqx";
import imgImage3 from "figma:asset/4c14aaaf25c0bb5c37854fdc7e6c20d65677345b.png";
import imgEllipse4 from "figma:asset/5aad7b803d8abc94232cdafef934a7e387e6470e.png";
import Vector from '../../imports/Vector-73-594';

export default function SettingsScreen() {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Récupérer les données utilisateur
    const storedUser = localStorage.getItem('tiaktiak_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Impossible de lire les donnees utilisateur:', error);
        localStorage.removeItem('tiaktiak_user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('tiaktiak_user');
    localStorage.removeItem('tiaktiak_token');
    navigate('/welcome');
  };

  return (
    <div className="bg-white relative w-full min-h-screen max-w-[430px] mx-auto">
      {/* Logo TiakTiak */}
      <div className="absolute left-[22px] top-[33px] w-[75px] h-[56px]">
        <Vector />
      </div>

      {/* Avatar profil */}
      <button 
        onClick={() => navigate('/profile')}
        className="absolute left-[136px] top-[139px] w-[152px] h-[151px] hover:opacity-80 transition-opacity"
      >
        {user?.photo_url ? (
          <img 
            src={user.photo_url} 
            alt="Photo de profil" 
            className="w-full h-full rounded-full object-cover border-4 border-[#A1D8C2]"
          />
        ) : (
          <div className="overflow-clip relative size-full">
            <div className="absolute inset-[8.33%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.667 125.833">
                <path d={svgPaths.p1fe31300} fill="var(--fill-0, #A1D8C2)" />
              </svg>
            </div>
          </div>
        )}
      </button>

      {/* Notifications */}
      <button 
        onClick={() => navigate('/notifications')}
        className="absolute left-[28px] top-[331px] flex items-center w-[336px] group"
      >
        <div className="relative h-[35px] w-[36px] overflow-clip">
          <div className="absolute inset-[8.33%_16.67%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 29.1667">
              <path d={svgPaths.pdd083f2} fill="var(--fill-0, #1D1B20)" />
            </svg>
          </div>
          {/* Badge rouge */}
          <div className="absolute bg-[#b3261e] left-[19px] top-[-4px] content-stretch flex items-center justify-center max-w-[34px] min-w-[16px] overflow-clip px-[4px] rounded-[100px] w-[16px]">
            <div className="flex flex-[1_0_0] flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[11px] text-center text-white tracking-[0.5px]">
              <p className="leading-[16px]">&nbsp;</p>
            </div>
          </div>
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-4 text-[20px] text-black group-hover:text-[#00983A] transition-colors">
          Notifications
        </p>
      </button>

      {/* Toggle notifications */}
      <div className="absolute left-[300px] top-[335px] w-[64px]">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setNotificationsEnabled(!notificationsEnabled);
          }}
          className={`flex items-center justify-between overflow-clip p-[2px] rounded-[100px] w-full transition-colors ${
            notificationsEnabled ? 'bg-[#34c759]' : 'bg-gray-300'
          }`}
        >
          <div className="flex-1" />
          <div className={`bg-white h-[24px] rounded-[100px] w-[39px] transition-transform ${
            notificationsEnabled ? '' : 'translate-x-[-26px]'
          }`} />
        </button>
      </div>

      {/* Mode de paiement */}
      <button 
        onClick={() => navigate('/payment')}
        className="absolute left-[20px] top-[400px] flex items-center w-[336px] group hover:opacity-80 transition-opacity"
      >
        <div className="size-[44px] flex-shrink-0">
          <img alt="Paiement" className="size-full object-cover" src={imgImage3} />
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-4 text-[20px] text-black flex-1">
          Mode de paiement
        </p>
        <div className="ml-auto overflow-clip size-[16px] flex-shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" />
          </svg>
        </div>
      </button>

      {/* Informations */}
      <button 
        onClick={() => navigate('/informations')}
        className="absolute left-[32px] top-[481px] flex items-center w-[336px] group hover:opacity-80 transition-opacity"
      >
        <div className="overflow-clip size-[25px] flex-shrink-0 relative">
          <div className="absolute inset-[8.33%]">
            <div className="absolute inset-[-9.6%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.8333 24.8333">
                <path d={svgPaths.p16226f00} stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
              </svg>
            </div>
          </div>
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-6 text-[20px] text-black flex-1">
          Informations
        </p>
        <div className="ml-auto overflow-clip size-[16px] flex-shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" />
          </svg>
        </div>
      </button>

      {/* Devenir conducteur */}
      <button 
        onClick={() => navigate('/driver-rules')}
        className="absolute left-[28px] top-[548px] flex items-center w-[336px] group hover:opacity-80 transition-opacity"
      >
        <div className="bg-[#eaddff] overflow-clip rounded-[100px] size-[32px] flex-shrink-0 relative">
          <div className="absolute bottom-[10.92%] left-[14.77%] right-[14.77%] top-1/4">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5473 20.5057">
              <g>
                <path clipRule="evenodd" d={svgPaths.p90e9100} fill="var(--fill-0, #4F378A)" fillRule="evenodd" />
                <path d={svgPaths.p27132100} fill="var(--fill-0, #4F378A)" />
              </g>
            </svg>
          </div>
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-5 text-[20px] text-black flex-1">
          Devenir conducteur
        </p>
        <div className="ml-auto overflow-clip size-[16px] flex-shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" />
          </svg>
        </div>
      </button>

      {/* Service client */}
      <button 
        onClick={() => navigate('/support')}
        className="absolute left-[33px] top-[610px] flex items-center w-[336px] group hover:opacity-80 transition-opacity"
      >
        <div className="h-[33px] w-[38px] flex-shrink-0">
          <img alt="Service client" className="size-full" src={imgEllipse4} />
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-[15px] text-[20px] text-black flex-1">
          Service client
        </p>
        <div className="ml-auto overflow-clip size-[16px] flex-shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" />
          </svg>
        </div>
      </button>

      {/* Historique */}
      <button 
        onClick={() => navigate('/history')}
        className="absolute left-[81px] top-[675px] group hover:opacity-80 transition-opacity"
      >
        <p className="font-['Aclonica:Regular',sans-serif] text-[20px] text-black">
          Historique
        </p>
      </button>

      {/* Deconnexion */}
      <button 
        onClick={handleLogout}
        className="absolute left-[81px] top-[735px] group hover:opacity-80 transition-opacity"
      >
        <p className="font-['Aclonica:Regular',sans-serif] text-[20px] text-[#E30613]">
          Deconnexion
        </p>
      </button>

      {/* Paramètres */}
      <button 
        onClick={() => navigate('/app-settings')}
        className="absolute left-[26px] top-[790px] flex items-center group hover:opacity-80 transition-opacity"
      >
        <div className="h-[35px] w-[36px] overflow-clip">
          <div className="absolute inset-[8.33%_8.12%]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.15 29.1667">
              <path d={svgPaths.p3bf0b530} fill="var(--fill-0, #1D1B20)" />
            </svg>
          </div>
        </div>
        <p className="font-['Aclonica:Regular',sans-serif] ml-[19px] text-[20px] text-black">
          Paramètres
        </p>
      </button>

      {/* Barre système iOS */}
      <div className="absolute bg-black h-[5px] left-[127px] top-[903px] w-[136px]" />
    </div>
  );
}
