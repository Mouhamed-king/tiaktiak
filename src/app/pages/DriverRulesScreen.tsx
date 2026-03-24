import { useNavigate } from 'react-router';

export default function DriverRulesScreen() {
  const navigate = useNavigate();

  const rules = [
    {
      title: '1. Avoir tous les papiers',
      description: 'Le conducteur doit avoir tous les papiers de la moto et ses propres papiers. Rien ne doit manquer.',
    },
    {
      title: '2. Moto en bon état',
      description: 'La moto doit passer la visite technique et être en bon état pour rouler.',
    },
    {
      title: '3. Avoir deux casques',
      description: 'Le conducteur doit toujours avoir deux casques :\n   - un pour lui,\n   - un pour le client.',
    },
    {
      title: '4. Respect de la vitesse',
      description: 'Quand il transporte un client, le conducteur ne doit pas dépasser 130 km/h et doit adapter sa vitesse au confort du client, sans jamais rouler de manière dangereuse.',
    },
    {
      title: '5. Code vestimentaire',
      description: 'Le conducteur doit porter une tenue propre et correcte.\n   Il doit porter des chaussures fermées et un vêtement adapté pour conduire en sécurité.\n   La tenue doit donner une bonne image du service et rassurer les clients.',
    },
  ];

  return (
    <div className="bg-white min-h-screen w-full max-w-[430px] mx-auto pb-8">
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <button
          onClick={() => navigate('/settings')}
          className="mb-6"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="text-center mb-8">
          <h1 className="font-['Aclonica:Regular',sans-serif] text-[20px] text-black mb-1">
            Règles d'adhésion
          </h1>
          <h2 className="font-['Aclonica:Regular',sans-serif] text-[20px] text-black">
            conducteur
          </h2>
        </div>
      </div>

      {/* Rules List */}
      <div className="px-6 space-y-8">
        {rules.map((rule, index) => (
          <div key={index}>
            <h3 className="font-['Aclonica:Regular',sans-serif] text-[20px] text-black mb-3">
              {rule.title}
            </h3>
            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-black leading-normal whitespace-pre-line pl-9">
              {rule.description}
            </p>
          </div>
        ))}
      </div>

      {/* Logo TiakTiak */}
      <div className="flex justify-end px-6 mt-12">
        <div className="flex flex-col items-end">
          <div className="font-['Aclonica:Regular',sans-serif] text-[24px] leading-tight">
            <span className="text-[#00983A]">ñu</span>
          </div>
          <div className="font-['Aclonica:Regular',sans-serif] text-[24px] leading-tight">
            <span className="text-black">D</span>
            <span className="text-[#E30613]">E</span>
            <span className="text-[#FFED00]">M</span>
          </div>
        </div>
      </div>

      {/* Apply Button */}
      <div className="px-6 mt-8">
        <button
          onClick={() => navigate('/driver-signup')}
          className="w-full bg-[#00983A] text-white font-['Inter:Semi_Bold',sans-serif] text-[16px] rounded-[12px] py-4 hover:bg-[#007A2E] transition-colors"
        >
          Continuer l'inscription
        </button>
      </div>
    </div>
  );
}