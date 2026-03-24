import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CreditCard, Smartphone, Plus, Check } from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'card' | 'mobile';
  name: string;
  details: string;
  isDefault: boolean;
}

export default function PaymentScreen() {
  const navigate = useNavigate();
  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'mobile',
      name: 'Orange Money',
      details: '+221 77 *** ** 48',
      isDefault: true,
    },
    {
      id: '2',
      type: 'mobile',
      name: 'Wave',
      details: '+221 77 *** ** 48',
      isDefault: false,
    },
    {
      id: '3',
      type: 'card',
      name: 'Visa',
      details: '**** **** **** 4532',
      isDefault: false,
    },
  ]);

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
          Mode de paiement
        </h1>
      </div>

      {/* Liste des moyens de paiement */}
      <div className="px-6 py-6">
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`rounded-2xl p-4 border-2 transition-colors ${
                method.isDefault 
                  ? 'border-[#00983A] bg-[#E8F5E9]' 
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  method.type === 'mobile' ? 'bg-[#FDD700]' : 'bg-[#00983A]'
                }`}>
                  {method.type === 'mobile' ? (
                    <Smartphone className="w-6 h-6 text-black" />
                  ) : (
                    <CreditCard className="w-6 h-6 text-white" />
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-1">
                    {method.name}
                  </h3>
                  <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                    {method.details}
                  </p>
                </div>

                {method.isDefault && (
                  <div className="flex items-center gap-2 bg-[#00983A] text-white px-3 py-1 rounded-full">
                    <Check className="w-4 h-4" />
                    <span className="font-['Inter:Semi_Bold',sans-serif] text-[12px]">
                      Par défaut
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bouton ajouter */}
        <button
          className="w-full mt-6 bg-[#00983A] hover:bg-[#007a2e] text-white rounded-full py-4 flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="font-['Aclonica:Regular',sans-serif] text-[18px]">
            Ajouter un moyen de paiement
          </span>
        </button>
      </div>

      {/* Informations */}
      <div className="px-6 mt-8">
        <div className="bg-gray-50 rounded-2xl p-4">
          <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-2">
            💡 Informations
          </h3>
          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600 leading-relaxed">
            Vos informations de paiement sont sécurisées. TiakTiak ne stocke jamais vos données bancaires complètes.
          </p>
        </div>
      </div>

      {/* Barre système iOS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
