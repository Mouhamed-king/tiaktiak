import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, CheckCircle } from 'lucide-react';

export default function DriverSignupScreen() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleType: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '',
    vehicleColor: '',
    licensePlate: '',
    licenseNumber: '',
    licenseExpiry: '',
    insuranceNumber: '',
    insuranceExpiry: '',
  });

  const [documents, setDocuments] = useState({
    licensePhoto: null as File | null,
    vehicleRegistration: null as File | null,
    insurance: null as File | null,
    profilePhoto: null as File | null,
  });

  const handleFileChange = (field: keyof typeof documents, file: File | null) => {
    setDocuments({ ...documents, [field]: file });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // TODO: Envoyer les données à Supabase
      navigate('/home');
    }
  };

  const renderProgressBar = () => (
    <div className="flex items-center gap-2 mb-6">
      {[1, 2, 3].map((step) => (
        <div
          key={step}
          className={`flex-1 h-2 rounded-full ${
            step <= currentStep ? 'bg-[#00983A]' : 'bg-gray-300'
          }`}
        />
      ))}
    </div>
  );

  const renderStepTitle = () => {
    const titles = [
      'Informations du véhicule',
      'Documents requis',
      'Vérification finale',
    ];
    return (
      <div className="mb-6">
        <h2 className="font-['Aclonica:Regular',sans-serif] text-[24px] text-[#00983A] mb-2">
          {titles[currentStep - 1]}
        </h2>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
          Étape {currentStep} sur 3
        </p>
      </div>
    );
  };

  return (
    <div className="bg-white min-h-screen w-full max-w-[430px] mx-auto">
      {/* Header */}
      <div className="bg-[#00983A] px-6 pt-12 pb-8">
        <button
          onClick={() => {
            if (currentStep > 1) {
              setCurrentStep(currentStep - 1);
            } else {
              navigate('/driver-rules');
            }
          }}
          className="mb-6 text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="font-['Aclonica:Regular',sans-serif] text-[28px] text-white">
          Inscription Conducteur
        </h1>
      </div>

      <div className="px-6 py-6">
        {renderProgressBar()}
        {renderStepTitle()}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Step 1: Vehicle Information */}
          {currentStep === 1 && (
            <>
              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Type de moto
                </label>
                <select
                  value={formData.vehicleType}
                  onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                >
                  <option value="">Sélectionnez un type</option>
                  <option value="scooter">Scooter</option>
                  <option value="moto_125">Moto 125cc</option>
                  <option value="moto_sport">Moto sportive</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Marque
                </label>
                <input
                  type="text"
                  value={formData.vehicleBrand}
                  onChange={(e) => setFormData({ ...formData, vehicleBrand: e.target.value })}
                  placeholder="Ex: Toyota, Renault..."
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Modèle
                </label>
                <input
                  type="text"
                  value={formData.vehicleModel}
                  onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                  placeholder="Ex: Corolla, Clio..."
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                    Année
                  </label>
                  <input
                    type="number"
                    value={formData.vehicleYear}
                    onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                    placeholder="2020"
                    className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                    Couleur
                  </label>
                  <input
                    type="text"
                    value={formData.vehicleColor}
                    onChange={(e) => setFormData({ ...formData, vehicleColor: e.target.value })}
                    placeholder="Gris"
                    className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Immatriculation
                </label>
                <input
                  type="text"
                  value={formData.licensePlate}
                  onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                  placeholder="DK 1234 AB"
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                />
              </div>
            </>
          )}

          {/* Step 2: Documents */}
          {currentStep === 2 && (
            <>
              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Numéro de permis
                </label>
                <input
                  type="text"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  placeholder="Entrez votre numéro de permis"
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Date d'expiration du permis
                </label>
                <input
                  type="date"
                  value={formData.licenseExpiry}
                  onChange={(e) => setFormData({ ...formData, licenseExpiry: e.target.value })}
                  className="bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[16px] focus:outline-none focus:border-[#00983A]"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Photo du permis de conduire
                </label>
                <label className="bg-[#F5F5F5] border-2 border-dashed border-gray-300 rounded-[12px] p-6 flex flex-col items-center cursor-pointer hover:border-[#00983A] transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                    {documents.licensePhoto ? documents.licensePhoto.name : 'Télécharger le permis'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('licensePhoto', e.target.files?.[0] || null)}
                    className="hidden"
                    required
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Carte grise du véhicule
                </label>
                <label className="bg-[#F5F5F5] border-2 border-dashed border-gray-300 rounded-[12px] p-6 flex flex-col items-center cursor-pointer hover:border-[#00983A] transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                    {documents.vehicleRegistration ? documents.vehicleRegistration.name : 'Télécharger la carte grise'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(e) => handleFileChange('vehicleRegistration', e.target.files?.[0] || null)}
                    className="hidden"
                    required
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700">
                  Assurance du véhicule
                </label>
                <label className="bg-[#F5F5F5] border-2 border-dashed border-gray-300 rounded-[12px] p-6 flex flex-col items-center cursor-pointer hover:border-[#00983A] transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                    {documents.insurance ? documents.insurance.name : 'Télécharger l\'assurance'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(e) => handleFileChange('insurance', e.target.files?.[0] || null)}
                    className="hidden"
                    required
                  />
                </label>
              </div>
            </>
          )}

          {/* Step 3: Final Verification */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="bg-[#E8F5E9] rounded-[16px] p-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-[#00983A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-2">
                      Vérification de vos informations
                    </h3>
                    <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-700">
                      Nos équipes vérifieront vos documents dans un délai de 24-48h. Vous recevrez une notification dès validation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F5F5F5] rounded-[16px] p-4 space-y-3">
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                  Récapitulatif
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                      Véhicule
                    </span>
                    <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                      {formData.vehicleBrand} {formData.vehicleModel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                      Type
                    </span>
                    <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                      {formData.vehicleType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                      Immatriculation
                    </span>
                    <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                      {formData.licensePlate}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                      Permis N°
                    </span>
                    <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                      {formData.licenseNumber}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFF9E6] rounded-[16px] p-4">
                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-700">
                  En soumettant cette demande, vous acceptez les{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/driver-rules')}
                    className="text-[#00983A] font-['Inter:Semi_Bold',sans-serif]"
                  >
                    règles d'adhésion
                  </button>
                  {' '}et les conditions générales de TiakTiak.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 pt-4">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-200 text-gray-700 font-['Inter:Semi_Bold',sans-serif] text-[16px] rounded-[12px] py-4 hover:bg-gray-300 transition-colors"
              >
                Précédent
              </button>
            )}
            <button
              type="submit"
              className="flex-1 bg-[#00983A] text-white font-['Inter:Semi_Bold',sans-serif] text-[16px] rounded-[12px] py-4 hover:bg-[#007A2E] transition-colors"
            >
              {currentStep === 3 ? 'Soumettre' : 'Continuer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}