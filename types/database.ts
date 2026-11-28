export type UserRole = 'traveller' | 'worker';
export type ReportStatus = 'open' | 'working' | 'fixed';

export interface Profile {
  id: string;
  email: string | null;
  role: UserRole;
  created_at: string;
}

export interface Place {
  id: string;
  name: string;
  lat: number;
  lng: number;
  score: number;
  has_ramp: boolean;
  has_steps: boolean;
  surface: string | null;
  notes: string | null;
  photo_url: string | null;
  created_at: string;
}

export interface Report {
  id: string;
  place_id: string | null;
  title: string;
  note: string | null;
  photo_url: string | null;
  ai_score: number | null;
  status: ReportStatus;
  created_by: string | null;
  created_at: string;
}
