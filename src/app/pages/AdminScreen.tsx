import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { authService, User } from '../services/auth.service';
import svgPaths from "../../imports/svg-g5j5uh2pj7";
import { CheckCircle, XCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';

function TiakTiak({ className }: { className?: string }) {
  return (
    <div className={className || "relative w-full"} data-name="TIAK TIAK">
      <div className="font-['Aclonica:Regular',sans-serif] text-[#00983a] text-[clamp(24px,6vw,32px)] leading-tight whitespace-pre-wrap">
        <p className="mb-0">Tiak</p>
        <p className="text-[#3c3c3b] ml-2">{`  Tiak`}</p>
      </div>
      {/* Décoration jaune */}
      <div className="absolute top-0 left-[10%] w-[7px] h-[17px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.34096 21.5">
          <path d={svgPaths.p26e27450} fill="var(--fill-0, #EECF1F)" />
        </svg>
      </div>
      {/* Décoration verte */}
      <div className="absolute top-[2px] left-[14px] h-[9px] w-[6px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.75 11">
          <path d="M0 0H7.75V11H0V0Z" fill="var(--fill-0, #00983A)" />
        </svg>
      </div>
      {/* Décoration rouge */}
      <div className="absolute top-0 left-[68px] w-[10px] h-[11px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.65 13.6">
          <path d={svgPaths.p29e4d700} fill="var(--fill-0, #E30613)" />
        </svg>
      </div>
    </div>
  );
}

interface DriverRequest extends User {
  driver_info: {
    permis_conduire: string;
    carte_grise: string;
    assurance: string;
    visite_technique: string;
    status: 'pending' | 'approved' | 'rejected';
    submitted_at: string;
    reviewed_at?: string;
    rejection_reason?: string;
  };
}

export default function AdminScreen() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<DriverRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState<string | null>(null);

  useEffect(() => {
    // Vérifier si l'utilisateur est admin
    if (!authService.isAdmin()) {
      navigate('/home');
      return;
    }

    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await authService.getDriverRequests();
      setRequests(data);
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des demandes');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId: string) => {
    setProcessingId(userId);
    try {
      await authService.updateDriverStatus(userId, 'approved');
      await loadRequests();
    } catch (err: any) {
      alert(err.message || 'Erreur lors de l\'approbation');
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (userId: string) => {
    setProcessingId(userId);
    try {
      await authService.updateDriverStatus(userId, 'rejected', rejectionReason);
      await loadRequests();
      setShowRejectModal(null);
      setRejectionReason('');
    } catch (err: any) {
      alert(err.message || 'Erreur lors du rejet');
    } finally {
      setProcessingId(null);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.driver_info.status === filter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <div className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold">
            <Clock size={14} />
            <span>En attente</span>
          </div>
        );
      case 'approved':
        return (
          <div className="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold">
            <CheckCircle size={14} />
            <span>Approuvé</span>
          </div>
        );
      case 'rejected':
        return (
          <div className="flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-[12px] font-['Inter:Semi_Bold',sans-serif] font-semibold">
            <XCircle size={14} />
            <span>Rejeté</span>
          </div>
        );
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const pendingCount = requests.filter(r => r.driver_info.status === 'pending').length;
  const approvedCount = requests.filter(r => r.driver_info.status === 'approved').length;
  const rejectedCount = requests.filter(r => r.driver_info.status === 'rejected').length;

  if (loading) {
    return (
      <div className="bg-white min-h-screen w-full flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00983a]"></div>
        <p className="mt-4 font-['Inter:Semi_Bold',sans-serif] text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-[#f5f5f5] to-white min-h-screen w-full overflow-hidden">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <TiakTiak />
          <button
            onClick={() => navigate('/home')}
            className="bg-[#2a7e5d] px-4 py-2 rounded-lg text-white font-['Inter:Semi_Bold',sans-serif] text-[14px] hover:bg-[#236B4E] transition-colors"
          >
            Retour
          </button>
        </div>
      </div>

      {/* Titre Admin */}
      <div className="px-6 py-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-[40px] h-[40px]">
            <svg className="block size-full" fill="none" viewBox="0 0 126.667 125.833">
              <path d={svgPaths.p15fe8630} fill="var(--fill-0, #E30613)" />
            </svg>
          </div>
          <h1 className="font-['Aclonica:Regular',sans-serif] text-[clamp(24px,5vw,32px)] text-[#00983A]">
            Panneau Administrateur
          </h1>
        </div>
        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-gray-600 ml-[52px]">
          Gestion des demandes de conducteurs
        </p>
      </div>

      {/* Statistiques */}
      <div className="px-6 pb-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-yellow-700">En attente</p>
                <p className="font-['Aclonica:Regular',sans-serif] text-[32px] text-yellow-800">{pendingCount}</p>
              </div>
              <Clock size={32} className="text-yellow-600" />
            </div>
          </div>
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-green-700">Approuvés</p>
                <p className="font-['Aclonica:Regular',sans-serif] text-[32px] text-green-800">{approvedCount}</p>
              </div>
              <CheckCircle size={32} className="text-green-600" />
            </div>
          </div>
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-red-700">Rejetés</p>
                <p className="font-['Aclonica:Regular',sans-serif] text-[32px] text-red-800">{rejectedCount}</p>
              </div>
              <XCircle size={32} className="text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="px-6 pb-4 max-w-6xl mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { key: 'all', label: 'Tous' },
            { key: 'pending', label: 'En attente' },
            { key: 'approved', label: 'Approuvés' },
            { key: 'rejected', label: 'Rejetés' }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={`px-4 py-2 rounded-full font-['Inter:Semi_Bold',sans-serif] text-[14px] whitespace-nowrap transition-colors ${
                filter === f.key
                  ? 'bg-[#00983a] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-[#00983a]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste des demandes */}
      <div className="px-6 pb-8 max-w-6xl mx-auto">
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="font-['Inter:Semi_Bold',sans-serif] text-gray-500">
              Aucune demande à afficher
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRequests.map(request => (
              <div
                key={request.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Header de la carte */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-[50px] h-[50px] bg-[#a1d8c2] rounded-full flex items-center justify-center">
                          <span className="font-['Aclonica:Regular',sans-serif] text-[20px] text-[#00983a]">
                            {request.prenom[0]}{request.nom[0]}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-black">
                            {request.prenom} {request.nom}
                          </h3>
                          <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-gray-600">
                            {request.telephone}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-[62px]">
                        {getStatusBadge(request.driver_info.status)}
                        <span className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-500">
                          {formatDate(request.driver_info.submitted_at)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedId(expandedId === request.id ? null : request.id)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      {expandedId === request.id ? (
                        <ChevronUp size={24} className="text-gray-600" />
                      ) : (
                        <ChevronDown size={24} className="text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Détails expandables */}
                {expandedId === request.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <h4 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] mb-3 text-gray-700">
                      Documents fournis :
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-600 mb-1">Permis de conduire</p>
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black font-semibold">
                          {request.driver_info.permis_conduire}
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-600 mb-1">Carte grise</p>
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black font-semibold">
                          {request.driver_info.carte_grise}
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-600 mb-1">Assurance</p>
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black font-semibold">
                          {request.driver_info.assurance}
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-gray-600 mb-1">Visite technique</p>
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-black font-semibold">
                          {request.driver_info.visite_technique}
                        </p>
                      </div>
                    </div>

                    {request.driver_info.rejection_reason && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px] text-red-700 mb-1">Raison du rejet</p>
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-red-900">
                          {request.driver_info.rejection_reason}
                        </p>
                      </div>
                    )}

                    {request.driver_info.status === 'pending' && (
                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => handleApprove(request.id)}
                          disabled={processingId === request.id}
                          className="flex-1 bg-[#00983a] hover:bg-[#007a2f] text-white font-['Inter:Semi_Bold',sans-serif] font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                        >
                          <CheckCircle size={18} />
                          {processingId === request.id ? 'Traitement...' : 'Approuver'}
                        </button>
                        <button
                          onClick={() => setShowRejectModal(request.id)}
                          disabled={processingId === request.id}
                          className="flex-1 bg-[#e30613] hover:bg-[#c00511] text-white font-['Inter:Semi_Bold',sans-serif] font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                        >
                          <XCircle size={18} />
                          Rejeter
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de rejet */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="font-['Aclonica:Regular',sans-serif] text-[20px] text-[#e30613] mb-4">
              Rejeter la demande
            </h3>
            <p className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-gray-600 mb-4">
              Veuillez indiquer la raison du rejet (optionnel) :
            </p>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Ex: Documents invalides..."
              className="w-full h-24 p-3 border border-gray-300 rounded-lg font-['Inter:Semi_Bold',sans-serif] text-[14px] resize-none outline-none focus:border-[#e30613] mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(null);
                  setRejectionReason('');
                }}
                className="flex-1 bg-gray-200 text-gray-700 font-['Inter:Semi_Bold',sans-serif] font-semibold py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => handleReject(showRejectModal)}
                disabled={processingId === showRejectModal}
                className="flex-1 bg-[#e30613] text-white font-['Inter:Semi_Bold',sans-serif] font-semibold py-3 rounded-lg hover:bg-[#c00511] transition-colors disabled:opacity-50"
              >
                {processingId === showRejectModal ? 'Traitement...' : 'Confirmer le rejet'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barre noire du bas (Home indicator) */}
      <div className="bg-black h-[5px] w-[136px] rounded-full mx-auto mt-8 mb-4" />
    </div>
  );
}
