import { useNavigate } from 'react-router';
import { Book, Shield, FileText, HelpCircle } from 'lucide-react';

export default function InformationsScreen() {
  const navigate = useNavigate();

  const infoSections = [
    {
      icon: Book,
      title: "À propos de TiakTiak",
      description: "En savoir plus sur notre application",
      onClick: () => {},
    },
    {
      icon: Shield,
      title: "Politique de confidentialité",
      description: "Comment nous protégeons vos données",
      onClick: () => {},
    },
    {
      icon: FileText,
      title: "Conditions d'utilisation",
      description: "Les règles d'utilisation de l'application",
      onClick: () => {},
    },
    {
      icon: HelpCircle,
      title: "FAQ",
      description: "Questions fréquemment posées",
      onClick: () => {},
    },
  ];

  return (
    <div className="bg-white min-h-screen w-full max-w-[430px] mx-auto pb-20">
      {/* Header */}
      <div className="bg-[#00983A] px-6 pt-12 pb-8">
        <button
          onClick={() => navigate('/settings')}
          className="mb-6 text-white hover:opacity-70 transition-opacity"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="font-['Aclonica:Regular',sans-serif] text-[32px] text-white">
          Informations
        </h1>
      </div>

      {/* Sections */}
      <div className="px-6 py-6 space-y-3">
        {infoSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <button
              key={index}
              onClick={section.onClick}
              className="w-full bg-gray-50 hover:bg-gray-100 rounded-2xl p-4 flex items-center gap-4 transition-colors"
            >
              <div className="w-12 h-12 bg-[#00983A] rounded-full flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-1">
                  {section.title}
                </h3>
                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                  {section.description}
                </p>
              </div>
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          );
        })}
      </div>

      {/* App Info */}
      <div className="px-6 mt-8">
        <div className="bg-gray-50 rounded-2xl p-6 text-center">
          <div className="w-20 h-20 bg-[#00983A] rounded-3xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-white text-[40px]">🏍️</span>
          </div>
          <h2 className="font-['Aclonica:Regular',sans-serif] text-[24px] text-black mb-2">
            TiakTiak
          </h2>
          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600 mb-4">
            Votre solution de transport et livraison au Sénégal
          </p>
          <div className="space-y-1">
            <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-500">
              Version 1.0.0
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-400">
              © 2024 TiakTiak. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>

      {/* Barre système iOS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
