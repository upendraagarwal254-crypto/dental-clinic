import React, { useState, useEffect } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { DENTAL_SERVICES, AVAILABLE_TIME_SLOTS } from '../data/clinicData';
import { DentalService, Appointment } from '../types';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Printer,
  ShieldCheck,
  Building2,
  CalendarDays,
  Tag
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { 
    clinicInfo, 
    bookAppointment, 
    isSlotBooked, 
    selectedServiceForBooking,
    latestBookedAppointment,
    setLatestBookedAppointment
  } = useAppointments();

  // Multi-step state: 1 = Service, 2 = Date & Time, 3 = Patient Details, 4 = Confirmation
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);
  
  // Date selection: default to tomorrow
  const getTomorrowDateString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [selectedDate, setSelectedDate] = useState<string>(getTomorrowDateString());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  // Form Fields
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [reason, setReason] = useState('');
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  // Status
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  // Sync if pre-selected service was clicked from homepage
  useEffect(() => {
    if (selectedServiceForBooking) {
      setSelectedService(selectedServiceForBooking);
      setStep(2); // Jump straight to date/time selection
    } else {
      setSelectedService(DENTAL_SERVICES[0]);
    }
  }, [selectedServiceForBooking, isOpen]);

  if (!isOpen) return null;

  // Generate next 14 available days for fast tab selection
  const generateAvailableDays = () => {
    const days = [];
    for (let i = 1; i <= 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const isSunday = d.getDay() === 0;
      days.push({
        dateString: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        monthName: d.toLocaleDateString('en-US', { month: 'short' }),
        dayNumber: d.getDate(),
        isSunday
      });
    }
    return days;
  };

  const dateOptions = generateAvailableDays();

  const handleSelectService = (svc: DentalService) => {
    setSelectedService(svc);
    setErrorMessage(null);
    setStep(2);
  };

  const handleProceedToDetails = () => {
    if (!selectedDate) {
      setErrorMessage('Please select an appointment date.');
      return;
    }
    if (!selectedTimeSlot) {
      setErrorMessage('Please select an available time slot.');
      return;
    }
    if (isSlotBooked(selectedDate, selectedTimeSlot)) {
      setErrorMessage('This time slot was just taken. Please choose another slot.');
      return;
    }
    setErrorMessage(null);
    setStep(3);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) {
      setErrorMessage('Please choose a dental service.');
      setStep(1);
      return;
    }
    if (!patientName.trim() || !patientPhone.trim() || !patientEmail.trim()) {
      setErrorMessage('Please fill in your full name, phone number, and email address.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const newApt = await bookAppointment({
        patientName: patientName.trim(),
        patientPhone: patientPhone.trim(),
        patientEmail: patientEmail.trim(),
        serviceId: selectedService.id,
        serviceName: selectedService.title,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        reason: reason.trim() || undefined,
        isFirstVisit,
        estimatedCost: selectedService.priceEstimate
      });

      setConfirmedApt(newApt);
      setStep(4); // Confirmation step
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to confirm booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyReference = (ref: string) => {
    navigator.clipboard.writeText(ref);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const downloadCalendarFile = () => {
    if (!confirmedApt) return;
    const [year, month, day] = confirmedApt.date.split('-').map(Number);
    // Rough time parse
    const timeMatch = confirmedApt.timeSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
    let hour = 9;
    let minute = 0;
    if (timeMatch) {
      hour = parseInt(timeMatch[1], 10);
      minute = parseInt(timeMatch[2], 10);
      if (timeMatch[3].toUpperCase() === 'PM' && hour < 12) hour += 12;
      if (timeMatch[3].toUpperCase() === 'AM' && hour === 12) hour = 0;
    }

    const start = new Date(year, month - 1, day, hour, minute);
    const end = new Date(start.getTime() + 45 * 60000);

    const formatDate = (date: Date) =>
      date.toISOString().replace(/-|:|\.\d+/g, '');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dental Clinic//Appointment//EN',
      'BEGIN:VEVENT',
      `UID:${confirmedApt.bookingRef}@apexclinic.com`,
      `DTSTAMP:${formatDate(new Date())}`,
      `DTSTART:${formatDate(start)}`,
      `DTEND:${formatDate(end)}`,
      `SUMMARY:${confirmedApt.serviceName} at ${clinicInfo.name}`,
      `DESCRIPTION:Dental appointment for ${confirmedApt.patientName}. Doctor: ${clinicInfo.dentistName}. Reference: ${confirmedApt.bookingRef}`,
      `LOCATION:${clinicInfo.address}, ${clinicInfo.cityStateZip}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Dental_Appointment_${confirmedApt.bookingRef}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handlePrint = () => {
    window.print();
  };

  const resetFormAndClose = () => {
    setStep(1);
    setSelectedTimeSlot('');
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setReason('');
    setConfirmedApt(null);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        id="appointment-booking-modal"
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto max-h-[92vh]"
      >
        
        {/* Modal Top Header */}
        <div className="bg-blue-900 p-5 sm:p-6 text-white relative border-b border-blue-800">
          <button
            onClick={resetFormAndClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-300 hover:text-white hover:bg-blue-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-teal-300 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>{clinicInfo.name} • Online Booking</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {step === 1 && "Step 1: Select Dental Service"}
            {step === 2 && "Step 2: Choose Date & Time Slot"}
            {step === 3 && "Step 3: Patient Information"}
            {step === 4 && "Appointment Confirmed!"}
          </h2>

          {/* Progress Indicator */}
          {step < 4 && (
            <div className="flex items-center gap-2 mt-4">
              <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-teal-400' : 'bg-blue-950'}`} />
              <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-teal-400' : 'bg-blue-950'}`} />
              <div className={`h-1.5 flex-1 rounded-full ${step >= 3 ? 'bg-teal-400' : 'bg-blue-950'}`} />
            </div>
          )}
        </div>

        {/* Modal Body Container */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1 bg-white">
          
          {/* Error notice */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: SERVICE SELECTION */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Please select the dental treatment you need:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
                {DENTAL_SERVICES.map(svc => {
                  const isSelected = selectedService?.id === svc.id;
                  return (
                    <div
                      key={svc.id}
                      onClick={() => handleSelectService(svc)}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                        isSelected
                          ? 'border-teal-500 bg-teal-50/60 shadow-xs ring-2 ring-teal-500/20'
                          : 'border-slate-200 hover:border-teal-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className="font-bold text-blue-900 text-sm">{svc.title}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {svc.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mb-2 line-clamp-2">{svc.shortDescription}</p>
                      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          <span>{svc.durationMinutes} min</span>
                        </span>
                        <span className="text-teal-700 font-bold">{svc.priceEstimate}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: DATE & TIME SLOT SELECTION */}
          {step === 2 && (
            <div className="space-y-6">
              
              {/* Selected service summary pill */}
              {selectedService && (
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-teal-50 border border-teal-200/80 text-xs">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-teal-700" />
                    <div>
                      <span className="font-bold text-blue-900">{selectedService.title}</span>
                      <span className="text-slate-600 ml-2">({selectedService.durationMinutes} mins • {selectedService.priceEstimate})</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-teal-700 font-bold uppercase tracking-wider text-[11px] hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              )}

              {/* Date Picker Horizontal Carousel / Tabs */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Select Date:
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {dateOptions.map(item => {
                    const isSelected = selectedDate === item.dateString;
                    if (item.isSunday) {
                      return (
                        <div
                          key={item.dateString}
                          className="p-2.5 rounded-2xl border border-slate-100 bg-slate-100/70 text-center opacity-60 cursor-not-allowed"
                          title="Closed on Sundays (Emergency on call)"
                        >
                          <div className="text-[10px] font-bold text-slate-400">{item.dayName}</div>
                          <div className="text-sm font-bold text-slate-400">{item.dayNumber}</div>
                          <div className="text-[9px] text-rose-500 font-semibold">Closed</div>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={item.dateString}
                        type="button"
                        onClick={() => {
                          setSelectedDate(item.dateString);
                          setSelectedTimeSlot(''); // Reset slot on date change
                        }}
                        className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'border-blue-900 bg-blue-900 text-white shadow-md'
                            : 'border-slate-200 hover:border-teal-400 bg-white text-slate-800'
                        }`}
                      >
                        <div className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-teal-300' : 'text-slate-500'}`}>
                          {item.dayName}
                        </div>
                        <div className="text-base font-extrabold">{item.dayNumber}</div>
                        <div className={`text-[9px] font-semibold uppercase ${isSelected ? 'text-slate-200' : 'text-slate-400'}`}>
                          {item.monthName}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Grid with Real-time Booked Slots Validation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Available Time Slots for {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}:
                  </label>
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-teal-500" />
                    <span>Available</span>
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-300 ml-2" />
                    <span>Booked</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {AVAILABLE_TIME_SLOTS.map(slot => {
                    const booked = isSlotBooked(selectedDate, slot);
                    const isSelected = selectedTimeSlot === slot;

                    if (booked) {
                      return (
                        <div
                          key={slot}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-400 text-xs font-semibold text-center flex flex-col items-center justify-center cursor-not-allowed"
                          title="This slot is already reserved by another patient"
                        >
                          <span className="line-through">{slot}</span>
                          <span className="text-[10px] text-rose-500 font-bold uppercase">Booked</span>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedTimeSlot(slot);
                          setErrorMessage(null);
                        }}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'border-teal-500 bg-teal-500 text-white shadow-md shadow-teal-500/20'
                            : 'border-slate-200 hover:border-teal-400 bg-white text-slate-800 hover:bg-teal-50/50'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Services</span>
                </button>

                <button
                  type="button"
                  onClick={handleProceedToDetails}
                  disabled={!selectedTimeSlot}
                  className="inline-flex items-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-widest text-white bg-blue-900 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-full shadow-md transition-all cursor-pointer"
                >
                  <span>Patient Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: PATIENT INFORMATION FORM */}
          {step === 3 && (
            <form onSubmit={handleConfirmBooking} className="space-y-4">
              
              {/* Selected summary */}
              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 text-xs space-y-1">
                <div className="font-bold text-blue-900 flex items-center justify-between">
                  <span>{selectedService?.title}</span>
                  <span className="text-teal-700 font-bold">{selectedService?.priceEstimate}</span>
                </div>
                <div className="text-slate-600 flex items-center gap-2 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                  <span>{selectedDate} at {selectedTimeSlot}</span>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    id="booking-patient-name"
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Phone & Email 2-column */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="booking-patient-phone"
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={patientPhone}
                      onChange={e => setPatientPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="booking-patient-email"
                      type="email"
                      required
                      placeholder="john.doe@example.com"
                      value={patientEmail}
                      onChange={e => setPatientEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              {/* First Time Patient checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  id="booking-first-visit"
                  type="checkbox"
                  checked={isFirstVisit}
                  onChange={e => setIsFirstVisit(e.target.checked)}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                <label htmlFor="booking-first-visit" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  I am a first-time patient at {clinicInfo.name}
                </label>
              </div>

              {/* Optional Reason / Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Reason for Visit / Special Notes (Optional)
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <textarea
                    id="booking-patient-reason"
                    rows={2}
                    placeholder="e.g. Sensitivity in upper left molar, need routine cleaning..."
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Time Slots</span>
                </button>

                <button
                  id="submit-confirm-booking-btn"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white bg-teal-500 hover:bg-teal-600 disabled:opacity-50 rounded-full shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
                >
                  {submitting ? (
                    <span>Securing Slot...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm & Book Appointment</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {/* STEP 4: CLEAR CONFIRMATION MESSAGE & RECEIPT */}
          {step === 4 && confirmedApt && (
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-200">
              
              {/* Success Badge */}
              <div className="mx-auto w-16 h-16 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-blue-900 tracking-tight">
                  Appointment Confirmed!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-blue-900">{confirmedApt.patientName}</strong>. Your dental appointment at <strong className="text-blue-900">{clinicInfo.name}</strong> has been successfully booked.
                </p>
              </div>

              {/* Reference Code Banner */}
              <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 inline-flex items-center justify-center gap-3 text-sm">
                <span className="text-slate-600 font-medium">Booking Reference:</span>
                <span className="font-mono font-extrabold text-teal-800 text-base">{confirmedApt.bookingRef}</span>
                <button
                  type="button"
                  onClick={() => handleCopyReference(confirmedApt.bookingRef)}
                  className="p-1 rounded-md text-teal-700 hover:bg-teal-100 transition-colors cursor-pointer"
                  title="Copy Reference"
                >
                  {copiedRef ? <Check className="w-4 h-4 text-teal-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Official Confirmation Card */}
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 text-left space-y-3 max-w-lg mx-auto">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200 flex justify-between">
                  <span>Appointment Summary</span>
                  <span className="text-teal-700 font-bold">Status: Confirmed</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">Patient Name</span>
                    <span className="font-bold text-blue-900 text-sm">{confirmedApt.patientName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Dental Service</span>
                    <span className="font-bold text-teal-700 text-sm">{confirmedApt.serviceName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Appointment Date</span>
                    <span className="font-bold text-slate-900">{confirmedApt.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Appointment Time</span>
                    <span className="font-bold text-teal-700">{confirmedApt.timeSlot}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 block">Clinic & Location</span>
                    <span className="font-bold text-slate-900">{clinicInfo.name}</span>
                    <span className="text-slate-600 block">{clinicInfo.address}, {clinicInfo.cityStateZip}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Assigned Doctor</span>
                    <span className="font-bold text-slate-900">{clinicInfo.dentistName} ({clinicInfo.qualifications})</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Phone / Contact</span>
                    <span className="font-bold text-slate-900">{clinicInfo.phone}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Add to Calendar, Print, Close */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={downloadCalendarFile}
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-slate-50 rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-teal-600" />
                  <span>Add to Calendar (.ics)</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-slate-50 rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>Print Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={resetFormAndClose}
                  className="inline-flex items-center gap-1.5 px-8 py-3 text-xs font-bold uppercase tracking-widest text-white bg-blue-900 hover:bg-blue-800 rounded-full shadow-md transition-colors cursor-pointer"
                >
                  <span>Done</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
