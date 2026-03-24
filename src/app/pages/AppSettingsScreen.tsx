import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Globe, Volume2, Moon, Vibrate } from 'lucide-react';

export default function AppSettingsScreen() {
  const navigate = useNavigate();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [language, setLanguage] = useState('fr');

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`flex items-center justify-between overflow-clip p-[2px] rounded-[100px] w-[64px] transition-colors ${
        enabled ? 'bg-[#34c759]' : 'bg-gray-300'
      }`}
    >
      <div className="flex-1" />
      <div className={`bg-white h-[24px] rounded-[100px] w-[39px] transition-transform ${
        enabled ? '' : 'translate-x-[-26px]'
      }`} />
    </button>
  );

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
          Paramètres de l'application
        </h1>
      </div>

      {/* Settings List */}
      <div className="px-6 py-6 space-y-6">
        {/* Langue */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#00983A] rounded-full flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                  Langue
                </h3>
                <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
                  {language === 'fr' ? 'Français' : 'Wolof'}
                </p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 font-['Inter:Regular',sans-serif] text-[14px]"
            >
              <option value="fr">Français</option>
              <option value="wo">Wolof</option>
            </select>
          </div>
        </div>

        {/* Sons */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FDD700] rounded-full flex items-center justify-center">
                <Volume2 className="w-5 h-5 text-black" />
              </div>
              <div>
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                  Sons de l'application
                </h3>
                <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
                  Notifications sonores
                </p>
              </div>
            </div>
            <Toggle enabled={soundEnabled} onChange={() => setSoundEnabled(!soundEnabled)} />
          </div>
        </div>

        {/* Vibrations */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#00983A] rounded-full flex items-center justify-center">
                <Vibrate className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                  Vibrations
                </h3>
                <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
                  Retour haptique
                </p>
              </div>
            </div>
            <Toggle enabled={vibrationEnabled} onChange={() => setVibrationEnabled(!vibrationEnabled)} />
          </div>
        </div>

        {/* Mode sombre */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <Moon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                  Mode sombre
                </h3>
                <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
                  Bientôt disponible
                </p>
              </div>
            </div>
            <Toggle enabled={darkMode} onChange={() => setDarkMode(!darkMode)} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="px-6 mt-4">
        <div className="bg-[#E8F5E9] rounded-2xl p-4">
          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-700 text-center">
            💡 Ces paramètres affectent uniquement votre appareil
          </p>
        </div>
      </div>

      {/* Barre système iOS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
