import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-g5j5uh2pj7";
import { authService } from '../services/auth.service';

function TiakTiak({ className }: { className?: string }) {
  return (
    <div className={className || "relative w-full"} data-name="TIAK TIAK">
      <div className="font-['Aclonica:Regular',sans-serif] text-[#00983a] text-[clamp(32px,8vw,40px)] leading-tight whitespace-pre-wrap">
        <p className="mb-0">Tiak</p>
        <p className="text-[#3c3c3b] ml-2">{`  Tiak`}</p>
      </div>
      {/* Décoration jaune */}
      <div className="absolute top-0 left-[10%] w-[9px] h-[21px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.34096 21.5">
          <path d={svgPaths.p26e27450} fill="var(--fill-0, #EECF1F)" />
        </svg>
      </div>
      {/* Décoration verte */}
      <div className="absolute top-[2px] left-[17px] h-[11px] w-[7.75px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.75 11">
          <path d="M0 0H7.75V11H0V0Z" fill="var(--fill-0, #00983A)" />
        </svg>
      </div>
      {/* Décoration rouge */}
      <div className="absolute top-0 left-[85px] w-[12.65px] h-[13.6px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.65 13.6">
          <path d={svgPaths.p29e4d700} fill="var(--fill-0, #E30613)" />
        </svg>
      </div>
    </div>
  );
}

export default function BecomeDriverScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    permis_conduire: '',
    carte_grise: '',
    assurance: '',
    visite_technique: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.becomeDriver(formData);
      // Rediriger vers les paramètres avec un message de succès
      navigate('/settings', { state: { message: 'Demande de conducteur soumise avec succès!' } });
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la soumission');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center justify-between px-6 py-8 overflow-hidden">
      {/* Logo Tiak Tiak */}
      <div className="w-full max-w-[300px] mt-4 mb-4 flex justify-center">
        <TiakTiak />
      </div>

      {/* Icône moto (conducteur) */}
      <div className="w-[clamp(80px,25vw,127px)] h-[clamp(80px,25vw,126px)] mb-6">
        <svg className="block size-full" fill="none" viewBox="0 0 126.667 125.833">
          <path d={svgPaths.p15fe8630} fill="var(--fill-0, #FFED00)" />
        </svg>
      </div>

      {/* Titre */}
      <h2 className="font-['Aclonica:Regular',sans-serif] text-[clamp(20px,5vw,24px)] text-[#00983A] text-center mb-6">
        Devenir Conducteur
      </h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="w-full max-w-[400px] flex flex-col gap-4 flex-1 overflow-y-auto">
        {/* Champ Permis de conduire */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[55px] sm:h-[60px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.permis_conduire}
            onChange={(e) => setFormData({ ...formData, permis_conduire: e.target.value })}
            placeholder="Numéro permis de conduire"
            className="absolute top-1/2 -translate-y-1/2 left-6 right-6 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] sm:text-[20px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Champ Carte grise */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[55px] sm:h-[60px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.carte_grise}
            onChange={(e) => setFormData({ ...formData, carte_grise: e.target.value })}
            placeholder="Numéro carte grise"
            className="absolute top-1/2 -translate-y-1/2 left-6 right-6 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] sm:text-[20px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Champ Assurance */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[55px] sm:h-[60px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.assurance}
            onChange={(e) => setFormData({ ...formData, assurance: e.target.value })}
            placeholder="Numéro assurance"
            className="absolute top-1/2 -translate-y-1/2 left-6 right-6 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] sm:text-[20px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
            required
          />
        </div>

        {/* Champ Visite technique */}
        <div className="relative">
          <div className="bg-[#a1d8c2] h-[55px] sm:h-[60px] rounded-[60px] w-full" />
          <input
            type="text"
            value={formData.visite_technique}
            onChange={(e) => setFormData({ ...formData, visite_technique: e.target.value })}
            placeholder="Numéro visite technique"
            className="absolute top-1/2 -translate-y-1/2 left-6 right-6 bg-transparent font-['Inter:Semi_Bold',sans-serif] font-semibold text-[16px] sm:text-[20px] text-black placeholder:text-[rgba(0,0,0,0.33)] tracking-[-0.48px] outline-none"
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
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[13px] sm:text-[14px] leading-[1.2] text-black text-center mt-2">
          Tous les documents seront vérifiés avant validation
        </p>

        {/* Bouton Soumettre */}
        <button 
          type="submit" 
          disabled={loading}
          className="bg-[#2a7e5d] h-[55px] sm:h-[60px] rounded-[50px] w-full max-w-[200px] mx-auto hover:bg-[#236B4E] transition-colors flex items-center justify-center mt-4 disabled:opacity-50"
        >
          <span className="font-['Roboto:Medium',sans-serif] font-medium text-[18px] sm:text-[22px] text-white tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            {loading ? 'Envoi...' : 'Soumettre'}
          </span>
        </button>

        {/* Bouton Annuler */}
        <button
          type="button"
          onClick={() => navigate('/settings')}
          className="font-['Inter:Semi_Bold',sans-serif] text-[14px] sm:text-[15px] text-gray-600 text-center hover:underline"
        >
          Annuler
        </button>
      </form>

      {/* Barre noire du bas (Home indicator) */}
      <div className="bg-black h-[5px] w-[136px] rounded-full mt-4" />
    </div>
  );
}
