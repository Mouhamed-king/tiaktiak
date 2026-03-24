import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-g5j5uh2pj7";
import { authService } from '../services/auth.service';
import Vector from '../../imports/Vector-73-594';

export default function SignupScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'form' | 'verification'>('form');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [devCode, setDevCode] = useState(''); // Code de développement affiché
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await authService.signup(
        formData.nom,
        formData.prenom,
        formData.telephone
      );

      // Afficher le code de développement
      setDevCode(result.verificationCode);
      setStep('verification');
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await authService.verifyCode(formData.telephone, verificationCode);
      
      // Rediriger vers la page admin si c'est un admin
      if (result.user.is_admin) {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } catch (err: any) {
      setError(err.message || 'Code de vérification incorrect');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'verification') {
    return (
      <div className="bg-white min-h-screen w-full flex flex-col items-center justify-between px-6 py-8 overflow-hidden">
        {/* Logo Tiak Tiak */}
        <div className="w-full max-w-[300px] mt-8 mb-6 flex justify-center">
          <Vector />
        </div>

        {/* Icône utilisateur */}
        <div className="w-[clamp(80px,25vw,127px)] h-[clamp(80px,25vw,126px)] mb-8">
          <svg className="block size-full" fill="none" viewBox="0 0 126.667 125.833">
            <path d={svgPaths.p15fe8630} fill="var(--fill-0, #A1D8C2)" />
          </svg>
        </div>

        {/* Formulaire de vérification */}
        <form onSubmit={handleVerifyCode} className="w-full max-w-[400px] flex flex-col gap-5 flex-1">
          {/* Champ Code de vérification */}
          <div className="relative">
            <div className="bg-[#a1d8c2] h-[60px] sm:h-[68px] rounded-[60px] w-full" />
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Code (6 chiffres)"
              className="absolute top-1/2 -translate-y-1/2 left-8 right-8 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[20px] sm:text-[24px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none text-center"
              maxLength={6}
              required
            />
          </div>

          {/* Affichage du code en développement */}
          {devCode && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-center">
                <span className="block text-gray-600 mb-1">Code de vérification (DEV) :</span>
                <span className="text-[24px] font-bold text-black">{devCode}</span>
              </p>
            </div>
          )}

          {/* Message d'erreur */}
          {error && (
            <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-red-600 text-center">
              {error}
            </p>
          )}

          {/* Texte informatif */}
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] sm:text-[15.48px] leading-[1.2] text-black text-center mt-2">
            Entrez le code envoyé au {formData.telephone}
          </p>

          {/* Bouton Vérifier */}
          <button 
            type="submit" 
            disabled={loading}
            className="bg-[#2a7e5d] h-[58px] sm:h-[63px] rounded-[50px] w-full max-w-[200px] mx-auto hover:bg-[#236B4E] transition-colors flex items-center justify-center mt-6 disabled:opacity-50"
          >
            <span className="font-['Roboto:Medium',sans-serif] font-medium text-[20px] sm:text-[24px] text-white tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
              {loading ? 'Vérification...' : 'Vérifier'}
            </span>
          </button>
        </form>

        {/* Barre noire du bas (Home indicator) */}
        <div className="bg-black h-[5px] w-[136px] rounded-full mt-8" />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center justify-between px-6 py-8 overflow-hidden">
      {/* Logo Tiak Tiak */}
      <div className="w-full max-w-[300px] mt-8 mb-6 flex justify-center">
        <Vector />
      </div>

      {/* Icône utilisateur */}
      <div className="w-[clamp(80px,25vw,127px)] h-[clamp(80px,25vw,126px)] mb-8">
        <svg className="block size-full" fill="none" viewBox="0 0 126.667 125.833">
          <path d={svgPaths.p15fe8630} fill="var(--fill-0, #A1D8C2)" />
        </svg>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="w-full max-w-[400px] flex flex-col gap-5 flex-1">
        {/* Champ Nom */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[60px] sm:h-[68px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.nom}
            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
            placeholder="Nom"
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[20px] sm:text-[24px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Champ Prénom */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[60px] sm:h-[68px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.prenom}
            onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
            placeholder="Prénom"
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[20px] sm:text-[24px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Champ Téléphone */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[60px] sm:h-[68px] rounded-[60px] w-full" />
          <input
            type="tel"
            value={formData.telephone}
            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            placeholder="Téléphone"
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[20px] sm:text-[24px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Message d'erreur */}
        {error && (
          <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-red-600 text-center">
            {error}
          </p>
        )}

        {/* Texte informatif */}
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] sm:text-[15.48px] leading-[1.2] text-black text-center mt-2">
          un code de vérification vous sera envoyé
        </p>

        {/* Bouton S'inscrire */}
        <button 
          type="submit" 
          disabled={loading}
          className="bg-[#2a7e5d] h-[58px] sm:h-[63px] rounded-[50px] w-full max-w-[200px] mx-auto hover:bg-[#236B4E] transition-colors flex items-center justify-center mt-6 disabled:opacity-50"
        >
          <span className="font-['Roboto:Medium',sans-serif] font-medium text-[20px] sm:text-[24px] text-white tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            {loading ? 'Inscription...' : "S'inscrire"}
          </span>
        </button>

        {/* Lien vers connexion */}
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="font-['Inter:Semi_Bold',sans-serif] text-[15px] sm:text-[16px] text-[#00983A] text-center hover:underline mt-4"
        >
          Si vous avez déjà un compte connectez-vous
        </button>
      </form>

      {/* Barre noire du bas (Home indicator) */}
      <div className="bg-black h-[5px] w-[136px] rounded-full mt-8" />
    </div>
  );
}