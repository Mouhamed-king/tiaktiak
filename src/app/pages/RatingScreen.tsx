import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Star } from 'lucide-react';

export default function RatingScreen() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const tags = [
    'Conduite sûre',
    'Ponctuel',
    'Courtois',
    'Véhicule propre',
    'Trajet optimal',
    'Bonne conversation',
    'Professionnel',
    'Respectueux',
  ];

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    // TODO: Envoyer la notation à Supabase
    navigate('/home');
  };

  return (
    <div className="bg-white min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#00983A] px-6 pt-12 pb-8">
        <h1 className="font-['Aclonica:Regular',sans-serif] text-[28px] text-white mb-2">
          Évaluez votre course
        </h1>
        <p className="font-['Inter:Regular',sans-serif] text-[14px] text-white/90">
          Comment s'est passé votre trajet ?
        </p>
      </div>

      <div className="flex-1 px-6 py-6">
        {/* Driver Info */}
        <div className="bg-[#F5F5F5] rounded-[16px] p-4 mb-6 flex items-center gap-4">
          <div className="w-16 h-16 bg-[#00983A] rounded-full flex items-center justify-center text-white font-['Inter:Semi_Bold',sans-serif] text-[20px]">
            ID
          </div>
          <div>
            <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[18px] text-black">
              Ibrahima Diop
            </h3>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
              Toyota Corolla • DK 1234 AB
            </p>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="mb-6">
          <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-4 text-center">
            Notez votre expérience
          </h3>
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-12 h-12 ${
                    star <= (hoveredRating || rating)
                      ? 'text-[#FFED00] fill-[#FFED00]'
                      : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="text-center">
            <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
              {rating === 0 && 'Sélectionnez une note'}
              {rating === 1 && 'Très mauvais'}
              {rating === 2 && 'Mauvais'}
              {rating === 3 && 'Moyen'}
              {rating === 4 && 'Bien'}
              {rating === 5 && 'Excellent'}
            </span>
          </div>
        </div>

        {/* Tags */}
        {rating > 0 && (
          <div className="mb-6">
            <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-3">
              Qualités du conducteur
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full font-['Inter:Regular',sans-serif] text-[14px] transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-[#00983A] text-white'
                      : 'bg-[#F5F5F5] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Comment */}
        {rating > 0 && (
          <div className="mb-6">
            <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-3">
              Commentaire (optionnel)
            </h3>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partagez votre expérience..."
              className="w-full bg-[#F5F5F5] border border-gray-300 rounded-[12px] px-4 py-3 font-['Inter:Regular',sans-serif] text-[14px] focus:outline-none focus:border-[#00983A] resize-none"
              rows={4}
            />
          </div>
        )}

        {/* Trip Details */}
        <div className="bg-[#F5F5F5] rounded-[16px] p-4 mb-6">
          <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black mb-3">
            Détails de la course
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                Distance
              </span>
              <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                12.5 km
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                Durée
              </span>
              <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black">
                23 min
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600">
                Montant
              </span>
              <span className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-[#00983A]">
                3500 FCFA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="px-6 pb-8">
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={`w-full font-['Inter:Semi_Bold',sans-serif] text-[16px] rounded-[12px] py-4 transition-colors ${
            rating > 0
              ? 'bg-[#00983A] text-white hover:bg-[#007A2E]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Envoyer l'évaluation
        </button>
        
        <button
          onClick={() => navigate('/home')}
          className="w-full mt-3 font-['Inter:Regular',sans-serif] text-[14px] text-gray-600 py-2"
        >
          Passer
        </button>
      </div>
    </div>
  );
}
