import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, ClinicInfo, PatientReview, DentalService } from '../types';
import { DEFAULT_CLINIC_INFO, INITIAL_APPOINTMENTS, PATIENT_REVIEWS, AVAILABLE_TIME_SLOTS, DENTAL_SERVICES } from '../data/clinicData';

interface AppointmentContextType {
  clinicInfo: ClinicInfo;
  updateClinicInfo: (info: Partial<ClinicInfo>) => void;
  resetClinicInfo: () => void;
  appointments: Appointment[];
  bookAppointment: (data: Omit<Appointment, 'id' | 'bookingRef' | 'createdAt' | 'status'>) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  rescheduleAppointment: (id: string, newDate: string, newTimeSlot: string) => boolean;
  addStaffNote: (id: string, note: string) => void;
  deleteAppointment: (id: string) => void;
  isSlotBooked: (date: string, timeSlot: string, excludeId?: string) => boolean;
  getAvailableSlotsForDate: (date: string, excludeId?: string) => string[];
  findAppointment: (query: string) => Appointment[];
  reviews: PatientReview[];
  addReview: (review: Omit<PatientReview, 'id' | 'date' | 'verified'>) => void;
  isAdminAuthenticated: boolean;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  bookingModalOpen: boolean;
  setBookingModalOpen: (open: boolean) => void;
  selectedServiceForBooking: DentalService | null;
  openBookingForService: (service: DentalService) => void;
  latestBookedAppointment: Appointment | null;
  setLatestBookedAppointment: (apt: Appointment | null) => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

const STORAGE_KEY_APPOINTMENTS = 'dental_clinic_appointments_v1';
const STORAGE_KEY_CLINIC_INFO = 'dental_clinic_info_v1';
const STORAGE_KEY_REVIEWS = 'dental_clinic_reviews_v1';
const STORAGE_KEY_ADMIN_AUTH = 'dental_clinic_admin_auth_v1';

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clinicInfo, setClinicInfo] = useState<ClinicInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CLINIC_INFO);
      return saved ? JSON.parse(saved) : DEFAULT_CLINIC_INFO;
    } catch {
      return DEFAULT_CLINIC_INFO;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_APPOINTMENTS);
      return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
    } catch {
      return INITIAL_APPOINTMENTS;
    }
  });

  const [reviews, setReviews] = useState<PatientReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REVIEWS);
      return saved ? JSON.parse(saved) : PATIENT_REVIEWS;
    } catch {
      return PATIENT_REVIEWS;
    }
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_ADMIN_AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<DentalService | null>(null);
  const [latestBookedAppointment, setLatestBookedAppointment] = useState<Appointment | null>(null);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CLINIC_INFO, JSON.stringify(clinicInfo));
    } catch (e) {
      console.error(e);
    }
  }, [clinicInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(appointments));
    } catch (e) {
      console.error(e);
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const updateClinicInfo = (info: Partial<ClinicInfo>) => {
    setClinicInfo(prev => ({ ...prev, ...info }));
  };

  const resetClinicInfo = () => {
    setClinicInfo(DEFAULT_CLINIC_INFO);
  };

  const isSlotBooked = (date: string, timeSlot: string, excludeId?: string): boolean => {
    return appointments.some(
      apt =>
        apt.date === date &&
        apt.timeSlot === timeSlot &&
        apt.status !== 'cancelled' &&
        apt.id !== excludeId
    );
  };

  const getAvailableSlotsForDate = (date: string, excludeId?: string): string[] => {
    return AVAILABLE_TIME_SLOTS.filter(slot => !isSlotBooked(date, slot, excludeId));
  };

  const bookAppointment = async (
    data: Omit<Appointment, 'id' | 'bookingRef' | 'createdAt' | 'status'>
  ): Promise<Appointment> => {
    // Check if slot is taken
    if (isSlotBooked(data.date, data.timeSlot)) {
      throw new Error(`The time slot ${data.timeSlot} on ${data.date} was just reserved. Please select another slot.`);
    }

    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const bookingRef = `DEN-${randomNum}`;
    const id = `apt-${Date.now()}-${randomNum}`;

    const newAppointment: Appointment = {
      ...data,
      id,
      bookingRef,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setAppointments(prev => [newAppointment, ...prev]);
    setLatestBookedAppointment(newAppointment);
    return newAppointment;
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev =>
      prev.map(apt => (apt.id === id ? { ...apt, status } : apt))
    );
  };

  const rescheduleAppointment = (id: string, newDate: string, newTimeSlot: string): boolean => {
    if (isSlotBooked(newDate, newTimeSlot, id)) {
      return false;
    }
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === id
          ? {
              ...apt,
              date: newDate,
              timeSlot: newTimeSlot,
              status: 'rescheduled',
              notes: (apt.notes ? apt.notes + '\n' : '') + `Rescheduled to ${newDate} at ${newTimeSlot} on ${new Date().toLocaleDateString()}`
            }
          : apt
      )
    );
    return true;
  };

  const addStaffNote = (id: string, note: string) => {
    setAppointments(prev =>
      prev.map(apt => (apt.id === id ? { ...apt, notes: note } : apt))
    );
  };

  const deleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(apt => apt.id !== id));
  };

  const findAppointment = (query: string): Appointment[] => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return appointments.filter(
      apt =>
        apt.bookingRef.toLowerCase().includes(q) ||
        apt.patientPhone.replace(/\D/g, '').includes(q.replace(/\D/g, '')) ||
        apt.patientEmail.toLowerCase().includes(q) ||
        apt.patientName.toLowerCase().includes(q)
    );
  };

  const addReview = (reviewData: Omit<PatientReview, 'id' | 'date' | 'verified'>) => {
    const newReview: PatientReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      verified: true,
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80`
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const loginAdmin = (pin: string): boolean => {
    // Standard secure staff PIN (1234 or dentist)
    if (pin === '1234' || pin === 'admin' || pin === 'dentist2026') {
      setIsAdminAuthenticated(true);
      try {
        localStorage.setItem(STORAGE_KEY_ADMIN_AUTH, 'true');
      } catch (e) {
        console.error(e);
      }
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      localStorage.removeItem(STORAGE_KEY_ADMIN_AUTH);
    } catch (e) {
      console.error(e);
    }
  };

  const openBookingForService = (service: DentalService) => {
    setSelectedServiceForBooking(service);
    setBookingModalOpen(true);
  };

  return (
    <AppointmentContext.Provider
      value={{
        clinicInfo,
        updateClinicInfo,
        resetClinicInfo,
        appointments,
        bookAppointment,
        updateAppointmentStatus,
        rescheduleAppointment,
        addStaffNote,
        deleteAppointment,
        isSlotBooked,
        getAvailableSlotsForDate,
        findAppointment,
        reviews,
        addReview,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        bookingModalOpen,
        setBookingModalOpen,
        selectedServiceForBooking,
        openBookingForService,
        latestBookedAppointment,
        setLatestBookedAppointment,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }
  return context;
};
