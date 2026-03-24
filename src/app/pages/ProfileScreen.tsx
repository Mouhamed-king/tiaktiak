import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Upload } from 'lucide-react';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<any>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    // Récupérer les données utilisateur
    const storedUser = localStorage.getItem('tiaktiak_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setPhotoUrl(userData.photo_url || null);
      } catch (error) {
        console.error('Impossible de lire le profil local:', error);
        localStorage.removeItem('tiaktiak_user');
      }
    }
  }, []);

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image');
      return;
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('L\'image ne doit pas dépasser 5MB');
      return;
    }

    setIsUploading(true);

    try {
      // Convertir en base64 pour le stockage local (en production, uploader sur Supabase Storage)
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPhotoUrl(base64String);
        
        // Sauvegarder dans le localStorage
        if (user) {
          const updatedUser = { ...user, photo_url: base64String };
          setUser(updatedUser);
          localStorage.setItem('tiaktiak_user', JSON.stringify(updatedUser));
        }
        
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      alert('Erreur lors du téléchargement de la photo');
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const isDriver = user?.is_driver;
  const photoRequired = isDriver;

  return (
    <div className="bg-white min-h-screen w-full max-w-[430px] mx-auto relative pb-20">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button
          onClick={() => navigate('/settings')}
          className="mb-6 hover:opacity-70 transition-opacity"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="font-['Aclonica:Regular',sans-serif] text-[35px] text-black text-right pr-8">
          Profil
        </h1>
      </div>

      {/* Profile Photo avec upload */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-[210px] h-[210px] rounded-full overflow-hidden border-4 border-[#A1D8C2]">
            {photoUrl ? (
              <img 
                alt="Photo de profil" 
                className="w-full h-full object-cover" 
                src={photoUrl} 
              />
            ) : (
              <div className="w-full h-full bg-[#A1D8C2] flex items-center justify-center">
                <svg className="w-24 h-24" fill="none" preserveAspectRatio="none" viewBox="0 0 126.667 125.833">
                  <path d="M63.3333 0C28.35 0 0 28.35 0 63.3333C0 98.3166 28.35 126.667 63.3333 126.667C98.3166 126.667 126.667 98.3166 126.667 63.3333C126.667 28.35 98.3166 0 63.3333 0ZM63.3333 19C73.85 19 82.3333 27.4833 82.3333 38C82.3333 48.5166 73.85 57 63.3333 57C52.8166 57 44.3333 48.5166 44.3333 38C44.3333 27.4833 52.8166 19 63.3333 19ZM63.3333 108.9C47.5 108.9 33.4333 101.283 25.3333 89.2166C25.5666 76.8333 50.3333 70.0166 63.3333 70.0166C76.2666 70.0166 101.1 76.8333 101.333 89.2166C93.2333 101.283 79.1666 108.9 63.3333 108.9Z" fill="#A1D8C2" />
                </svg>
              </div>
            )}
          </div>

          {/* Bouton upload */}
          <button
            onClick={triggerFileInput}
            disabled={isUploading}
            className="absolute bottom-2 right-2 bg-[#00983A] hover:bg-[#007a2e] text-white rounded-full p-3 shadow-lg transition-colors disabled:bg-gray-400"
            title={photoRequired ? "Photo obligatoire pour les conducteurs" : "Ajouter une photo"}
          >
            {isUploading ? (
              <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <Camera className="w-6 h-6" />
            )}
          </button>

          {/* Input file caché */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Message photo obligatoire */}
      {photoRequired && !photoUrl && (
        <div className="px-6 mb-4">
          <div className="bg-[#FDD700] border-2 border-[#E30613] rounded-2xl p-4 flex items-start gap-3">
            <Upload className="w-5 h-5 text-[#E30613] flex-shrink-0 mt-0.5" />
            <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
              <strong>Photo obligatoire :</strong> En tant que conducteur, vous devez ajouter une photo de profil pour être visible par les clients.
            </p>
          </div>
        </div>
      )}

      {/* Name */}
      <div className="text-center mb-8 px-6">
        <h2 className="font-['Roboto:Regular',sans-serif] text-[32px] text-black">
          {user?.nom || 'Nom complet'}
        </h2>
        {isDriver && (
          <div className="inline-flex items-center gap-2 mt-2 bg-[#00983A] text-white px-4 py-1 rounded-full">
            <span className="text-[20px]">🏍️</span>
            <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px]">Conducteur</span>
          </div>
        )}
      </div>

      {/* Vehicle Info - uniquement pour conducteurs */}
      {isDriver && user?.vehicule && (
        <div className="px-6 mb-6 flex items-center justify-center gap-3 bg-gray-50 mx-6 py-4 rounded-2xl">
          <div className="text-[40px]">🏍️</div>
          <p className="font-['Roboto:Regular',sans-serif] text-[20px] text-black">
            {user.vehicule}
          </p>
        </div>
      )}

      {/* Information Fields */}
      <div className="px-6 space-y-6">
        {/* Téléphone */}
        <div className="flex items-center gap-2">
          <p className="font-['Roboto:SemiBold',sans-serif] text-[20px] text-black min-w-[114px]">
            Téléphone :
          </p>
          <p className="font-['Roboto:Regular',sans-serif] text-[20px] text-black">
            {user?.telephone || 'Non renseigné'}
          </p>
        </div>

        {/* Email - optionnel */}
        {user?.email && (
          <div className="flex items-center gap-2">
            <p className="font-['Roboto:SemiBold',sans-serif] text-[20px] text-black min-w-[114px]">
              Email :
            </p>
            <p className="font-['Roboto:Regular',sans-serif] text-[20px] text-black break-all">
              {user.email}
            </p>
          </div>
        )}

        {/* Série - pour conducteurs */}
        {isDriver && (
          <div className="flex items-center gap-2">
            <p className="font-['Roboto:SemiBold',sans-serif] text-[20px] text-black min-w-[114px]">
              Série :
            </p>
            <p className="font-['Roboto:Regular',sans-serif] text-[20px] text-black">
              SN{user?.id?.substring(0, 12) || '000000000000'}
            </p>
          </div>
        )}

        {/* Statut conducteur */}
        {isDriver && (
          <div className="flex items-center gap-2">
            <p className="font-['Roboto:SemiBold',sans-serif] text-[20px] text-black min-w-[114px]">
              Statut :
            </p>
            <span className={`inline-flex items-center px-3 py-1 rounded-full font-['Inter:Semi_Bold',sans-serif] text-[14px] ${
              user?.driver_status === 'approved' 
                ? 'bg-green-100 text-green-800' 
                : user?.driver_status === 'pending'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {user?.driver_status === 'approved' 
                ? 'Approuvé' 
                : user?.driver_status === 'pending'
                ? 'En attente'
                : 'Rejeté'}
            </span>
          </div>
        )}
      </div>

      {/* Bouton modifier */}
      <div className="px-6 mt-8">
        <button
          onClick={() => navigate('/edit-profile')}
          className="w-full bg-[#00983A] hover:bg-[#007a2e] text-white py-4 rounded-full font-['Aclonica:Regular',sans-serif] text-[18px] transition-colors"
        >
          Modifier le profil
        </button>
      </div>

      {/* Black bar at bottom */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
