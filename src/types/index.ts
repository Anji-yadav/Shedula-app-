export interface User {
  name: string;
  role: "patient" | "admin" | "doctor";
  mobile: string;
  location: string;
  email?: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qual: string;
  hospital: string;
  exp: string;
  rating: number;
  reviews: number;
  patients: string;
  available: boolean;
  hours: string;
  about: string;
  service: string;
  specialization: string;
  consulting: string;
  consultTime: string;
  emoji: string;
  color: string;
}

export interface Appointment {
  patient: string;
  doctor: string;
  time: string;
  type: string;
  status: "Confirmed" | "Pending" | "In Progress";
  avatar: string;
}

export interface Stat {
  label: string;
  value: string;
  change: string;
  icon: string;
  color: string;
  bg: string;
}
