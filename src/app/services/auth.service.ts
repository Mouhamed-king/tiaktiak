import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-768739fd`;

export interface User {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  role: 'client' | 'driver' | 'admin';
  is_driver: boolean;
  is_admin?: boolean;
  driver_info?: any;
  created_at: string;
}

class AuthService {
  private user: User | null = null;
  private accessToken: string | null = null;

  constructor() {
    // Charger depuis localStorage
    const storedUser = localStorage.getItem('tiaktiak_user');
    const storedToken = localStorage.getItem('tiaktiak_token');
    
    if (storedUser && storedToken) {
      try {
        this.user = JSON.parse(storedUser);
        this.accessToken = storedToken;
      } catch (error) {
        console.error('Impossible de lire la session locale:', error);
        localStorage.removeItem('tiaktiak_user');
        localStorage.removeItem('tiaktiak_token');
      }
    }
  }

  async signup(nom: string, prenom: string, telephone: string) {
    try {
      const response = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ nom, prenom, telephone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'inscription');
      }

      return data;
    } catch (error: any) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  }

  async requestLoginCode(telephone: string) {
    try {
      const response = await fetch(`${API_BASE}/request-login-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ telephone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la demande de code');
      }

      // Si auto-login (admin), mettre à jour les données locales
      if (data.autoLogin && data.user) {
        this.user = data.user;
        this.accessToken = 'admin_token';
      }

      return data;
    } catch (error: any) {
      console.error('Erreur de demande de code:', error);
      throw error;
    }
  }

  async verifyCode(telephone: string, code: string) {
    try {
      const response = await fetch(`${API_BASE}/verify-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ telephone, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la vérification');
      }

      // Stocker l'utilisateur et le token
      this.user = data.user;
      this.accessToken = data.accessToken;
      
      localStorage.setItem('tiaktiak_user', JSON.stringify(data.user));
      localStorage.setItem('tiaktiak_token', data.accessToken);

      return data;
    } catch (error: any) {
      console.error('Erreur de vérification:', error);
      throw error;
    }
  }

  async becomeDriver(documents: {
    permis_conduire: string;
    carte_grise: string;
    assurance: string;
    visite_technique: string;
  }) {
    try {
      const response = await fetch(`${API_BASE}/become-driver`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
        body: JSON.stringify(documents),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la demande de conducteur');
      }

      // Mettre à jour l'utilisateur local
      this.user = data.user;
      localStorage.setItem('tiaktiak_user', JSON.stringify(data.user));

      return data;
    } catch (error: any) {
      console.error('Erreur de demande conducteur:', error);
      throw error;
    }
  }

  logout() {
    this.user = null;
    this.accessToken = null;
    localStorage.removeItem('tiaktiak_user');
    localStorage.removeItem('tiaktiak_token');
  }

  getCurrentUser(): User | null {
    return this.user;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  isAuthenticated(): boolean {
    return !!this.user && !!this.accessToken;
  }

  isAdmin(): boolean {
    return !!this.user && !!this.user.is_admin;
  }

  // Méthodes Admin
  async getDriverRequests() {
    try {
      const response = await fetch(`${API_BASE}/admin/driver-requests`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la récupération des demandes');
      }

      return data.requests;
    } catch (error: any) {
      console.error('Erreur de récupération des demandes:', error);
      throw error;
    }
  }

  async updateDriverStatus(userId: string, status: 'approved' | 'rejected', reason?: string) {
    try {
      const response = await fetch(`${API_BASE}/admin/update-driver-status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
        body: JSON.stringify({ userId, status, reason }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la mise à jour du statut');
      }

      return data;
    } catch (error: any) {
      console.error('Erreur de mise à jour du statut:', error);
      throw error;
    }
  }
}

export const authService = new AuthService();
