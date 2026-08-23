export type AppointmentStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled' | 'rescheduled';

export type ServiceCategory = 'All' | 'Preventive' | 'Restorative' | 'Cosmetic' | 'Orthodontics' | 'Surgical';

export interface DentalService {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  durationMinutes: number;
  priceEstimate: string;
  iconName: string;
  benefits: string[];
  recommendedFrequency?: string;
  popular?: boolean;
}

export interface DentistProfile {
  name: string;
  title: string;
  qualifications: string;
  experienceYears: string;
  photoUrl: string;
  bio: string;
  specialties: string[];
  education: string[];
  memberships: string[];
  philosophy: string;
  availableDays: string[];
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  headline: string;
  shortDescription: string;
  dentistName: string;
  qualifications: string;
  experienceYears: string;
  address: string;
  cityStateZip: string;
  phone: string;
  email: string;
  emergencyPhone: string;
  googleMapsQuery: string;
  openingHours: {
    day: string;
    hours: string;
    isOpen: boolean;
  }[];
}

export interface Appointment {
  id: string;
  bookingRef: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // "09:00 AM"
  reason?: string;
  isFirstVisit: boolean;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  estimatedCost?: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  treatment: string;
  comment: string;
  verified: boolean;
  avatarUrl?: string;
}
