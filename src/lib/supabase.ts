import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kdwciulzpwfjbpqjczcf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtkd2NpdWx6cHdmamJwcWpjemNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxODUwNjksImV4cCI6MjA4OTc2MTA2OX0.Din969b9gxKrCc9mThAh2NGqBjG2AFRPrt2Pk7rnPDc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour la base de données
export interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle_type: string;
  vehicle_number: string;
  rating: number;
  avatar_url?: string;
}

export interface Ride {
  id: string;
  user_id: string;
  driver_id?: string;
  type: 'transport' | 'livraison';
  pickup_location: string;
  dropoff_location: string;
  distance: number;
  price: number;
  status: 'searching' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  completed_at?: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  phone: string;
  user_type: 'client' | 'conducteur';
  avatar_url?: string;
}
