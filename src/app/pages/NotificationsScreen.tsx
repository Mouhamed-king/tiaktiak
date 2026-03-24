import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Bell, MessageSquare, MapPin, Star } from 'lucide-react';

interface Notification {
  id: string;
  type: 'ride' | 'delivery' | 'rating' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationsScreen() {
  const navigate = useNavigate();
  const [notifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'ride',
      title: 'Course terminée',
      message: 'Votre course vers Plateau a été complétée avec succès',
      time: 'Il y a 5 min',
      read: false,
    },
    {
      id: '2',
      type: 'rating',
      title: 'Nouvelle note',
      message: 'Un client vous a attribué 5 étoiles !',
      time: 'Il y a 1h',
      read: false,
    },
    {
      id: '3',
      type: 'delivery',
      title: 'Livraison en cours',
      message: 'Votre colis est en route vers Almadies',
      time: 'Il y a 2h',
      read: true,
    },
    {
      id: '4',
      type: 'system',
      title: 'Mise à jour disponible',
      message: 'Une nouvelle version de TiakTiak est disponible',
      time: 'Hier',
      read: true,
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'ride':
        return <MapPin className="w-6 h-6 text-[#00983A]" />;
      case 'delivery':
        return <MessageSquare className="w-6 h-6 text-[#FDD700]" />;
      case 'rating':
        return <Star className="w-6 h-6 text-[#FDD700]" />;
      default:
        return <Bell className="w-6 h-6 text-gray-500" />;
    }
  };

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
          Notifications
        </h1>
      </div>

      {/* Liste des notifications */}
      <div className="px-6 py-4">
        {notifications.length === 0 ? (
          <div className="text-center py-20">
            <Bell className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="font-['Inter:Regular',sans-serif] text-[16px] text-gray-500">
              Aucune notification
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <button
                key={notif.id}
                className={`w-full rounded-2xl p-4 flex items-start gap-4 transition-colors ${
                  notif.read ? 'bg-gray-50' : 'bg-[#E8F5E9]'
                } hover:shadow-md`}
              >
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-black">
                      {notif.title}
                    </h3>
                    {!notif.read && (
                      <div className="w-2 h-2 bg-[#E30613] rounded-full flex-shrink-0 ml-2 mt-1" />
                    )}
                  </div>
                  <p className="font-['Inter:Regular',sans-serif] text-[14px] text-gray-600 mb-2">
                    {notif.message}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-400">
                    {notif.time}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Barre système iOS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black h-[5px] w-[136px] rounded-full" />
    </div>
  );
}
