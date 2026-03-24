import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-5c34jhhgz5";
import imgRectangle37 from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";
import imgImage12 from "figma:asset/00d8173e82e830413eef49de3bc29ebfb27b1bdc.png";

export default function SupportScreen() {
  const navigate = useNavigate();

  const supportOptions = [
    {
      title: "Assistance du service de Courses",
      description: "la conduite vous deplait-t-elle ?\nsignalez-le ici ...",
      image: imgRectangle37,
      onClick: () => navigate('/support/rides'),
    },
    {
      title: "Assistance de livraison",
      description: "signalez votre préoccupation par rapport à la livraison",
      image: imgImage12,
      onClick: () => navigate('/support/delivery'),
    },
    {
      title: "Chat d'urgence",
      description: "Ceci est le chat d'urgence de sécurité. S'il ya une urgence, ...",
      isChat: true,
      onClick: () => navigate('/support/emergency'),
    },
    {
      title: "REMARQUE A FAIRE",
      description: "vos retours d'experience seront prises en compte ici ...",
      isChat: true,
      onClick: () => navigate('/support/feedback'),
    },
  ];

  return (
    <div className="bg-white relative w-full min-h-screen max-w-[430px] mx-auto pb-20">
      {/* Bouton retour */}
      <button 
        onClick={() => navigate('/settings')}
        className="absolute left-[18px] top-[38px] h-[44px] w-[41px] overflow-clip hover:opacity-70 transition-opacity"
      >
        <div className="absolute inset-[16.67%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3333 29.3333">
            <path d={svgPaths.pa8e3300} fill="var(--fill-0, #1D1B20)" />
          </svg>
        </div>
      </button>

      {/* Titre principal */}
      <h1 className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[16px] text-[29px] text-black top-[156px] w-[414px]">
        Sur quel sujet avez-vous besoin d'aide ?
      </h1>

      {/* Liste des options */}
      <div className="pt-[280px] px-[18px]">
        {supportOptions.map((option, index) => (
          <div key={index}>
            <button
              onClick={option.onClick}
              className="w-full flex items-start gap-3 py-6 hover:bg-gray-50 transition-colors relative"
            >
              {/* Image ou icône */}
              {option.image ? (
                <div className={`flex-shrink-0 ${index === 0 ? 'w-[48px] h-[62px]' : 'w-[47px] h-[46px]'}`}>
                  <img 
                    alt={option.title} 
                    className="w-full h-full object-cover" 
                    src={option.image} 
                  />
                </div>
              ) : (
                <div className="flex-shrink-0 overflow-clip size-[43px]">
                  <div className="absolute inset-[8.33%]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.8333 35.8333">
                      <path d={svgPaths.p1f063100} fill="var(--fill-0, #1D1B20)" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Contenu */}
              <div className="flex-1 text-left">
                <h2 className="font-['Aclonica:Regular',sans-serif] text-[19px] text-black mb-1">
                  {option.title}
                </h2>
                <p className="font-['Aclonica:Regular',sans-serif] text-[15px] text-[#716060] leading-[23px] whitespace-pre-line">
                  {option.description}
                </p>
              </div>

              {/* Flèche */}
              <div className="flex-shrink-0 overflow-clip size-[24px] mt-2">
                <div className="absolute inset-[16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" />
                  </svg>
                </div>
              </div>
            </button>

            {/* Ligne de séparation */}
            {index < supportOptions.length - 1 && (
              <div className="w-full h-[1px] bg-black" />
            )}
          </div>
        ))}
      </div>

      {/* Barre système iOS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
