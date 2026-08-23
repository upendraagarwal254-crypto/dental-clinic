import React, { useState } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { Appointment, AppointmentStatus } from '../types';
import { DENTAL_SERVICES, AVAILABLE_TIME_SLOTS } from '../data/clinicData';
import { 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  RefreshCw, 
  FileText, 
  Plus, 
  Download, 
  Printer, 
  Settings, 
  LogOut, 
  X, 
  Tag, 
  CalendarDays,
  Sparkles,
  Check,
  ChevronDown
} from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const {
    clinicInfo,
    updateClinicInfo,
    resetClinicInfo,
    appointments,
    updateAppointmentStatus,
    rescheduleAppointment,
    addStaffNote,
    deleteAppointment,
    isSlotBooked,
    bookAppointment,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin
  } = useAppointments();

  // Login form state
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Tab & Filters
  const [activeTab, setActiveTab] = useState<'appointments' | 'newBooking' | 'clinicSettings'>('appointments');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<string>('');

  // Reschedule modal sub-state
  const [reschedulingApt, setReschedulingApt] = useState<Appointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>('');
  const [rescheduleSlot, setRescheduleSlot] = useState<string>('');
  const [rescheduleError, setRescheduleError] = useState<string | null>(null);

  // Note editing state
  const [editingNoteAptId, setEditingNoteAptId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  // Manual new appointment form state (for receptionist)
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualServiceId, setManualServiceId] = useState(DENTAL_SERVICES[0].id);
  const [manualDate, setManualDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [manualTimeSlot, setManualTimeSlot] = useState(AVAILABLE_TIME_SLOTS[0]);
  const [manualReason, setManualReason] = useState('');
  const [manualSuccessMsg, setManualSuccessMsg] = useState<string | null>(null);
  const [manualErrorMsg, setManualErrorMsg] = useState<string | null>(null);

  // Clinic info edit form state
  const [editClinicName, setEditClinicName] = useState(clinicInfo.name);
  const [editDentistName, setEditDentistName] = useState(clinicInfo.dentistName);
  const [editQualifications, setEditQualifications] = useState(clinicInfo.qualifications);
  const [editExperience, setEditExperience] = useState(clinicInfo.experienceYears);
  const [editAddress, setEditAddress] = useState(clinicInfo.address);
  const [editPhone, setEditPhone] = useState(clinicInfo.phone);
  const [editEmail, setEditEmail] = useState(clinicInfo.email);
  const [savedSettingsMsg, setSavedSettingsMsg] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(pinInput.trim());
    if (success) {
      setLoginError(null);
      setPinInput('');
    } else {
      setLoginError('Invalid PIN code. Use demo PIN: 1234');
    }
  };

  const handleQuickDemoLogin = () => {
    loginAdmin('1234');
  };

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    const matchesDate = !dateFilter || apt.date === dateFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      apt.patientName.toLowerCase().includes(q) ||
      apt.patientPhone.toLowerCase().includes(q) ||
      apt.patientEmail.toLowerCase().includes(q) ||
      apt.bookingRef.toLowerCase().includes(q) ||
      apt.serviceName.toLowerCase().includes(q);

    return matchesStatus && matchesDate && matchesQuery;
  });

  // Calculate statistics
  const todayStr = new Date().toISOString().split('T')[0];
  const totalCount = appointments.length;
  const todayCount = appointments.filter(a => a.date === todayStr && a.status !== 'cancelled').length;
  const confirmedCount = appointments.filter(a => a.status === 'confirmed').length;
  const pendingCount = appointments.filter(a => a.status === 'pending').length;
  const completedCount = appointments.filter(a => a.status === 'completed').length;

  const handleOpenReschedule = (apt: Appointment) => {
    setReschedulingApt(apt);
    setRescheduleDate(apt.date);
    setRescheduleSlot(apt.timeSlot);
    setRescheduleError(null);
  };

  const handleConfirmReschedule = () => {
    if (!reschedulingApt || !rescheduleDate || !rescheduleSlot) return;
    const success = rescheduleAppointment(reschedulingApt.id, rescheduleDate, rescheduleSlot);
    if (success) {
      setReschedulingApt(null);
      setRescheduleError(null);
    } else {
      setRescheduleError('Selected time slot is already booked on that date.');
    }
  };

  const handleSaveNote = (id: string) => {
    addStaffNote(id, noteText);
    setEditingNoteAptId(null);
    setNoteText('');
  };

  const handleManualBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setManualErrorMsg(null);
    setManualSuccessMsg(null);

    const svc = DENTAL_SERVICES.find(s => s.id === manualServiceId) || DENTAL_SERVICES[0];

    try {
      const newApt = await bookAppointment({
        patientName: manualName.trim(),
        patientPhone: manualPhone.trim(),
        patientEmail: manualEmail.trim(),
        serviceId: svc.id,
        serviceName: svc.title,
        date: manualDate,
        timeSlot: manualTimeSlot,
        reason: manualReason.trim() || undefined,
        isFirstVisit: false,
        estimatedCost: svc.priceEstimate
      });

      setManualSuccessMsg(`Appointment booked! Reference: ${newApt.bookingRef}`);
      setManualName('');
      setManualPhone('');
      setManualEmail('');
      setManualReason('');
      setTimeout(() => {
        setManualSuccessMsg(null);
        setActiveTab('appointments');
      }, 1500);
    } catch (err: any) {
      setManualErrorMsg(err.message || 'Failed to create appointment.');
    }
  };

  const handleSaveClinicSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateClinicInfo({
      name: editClinicName.trim(),
      dentistName: editDentistName.trim(),
      qualifications: editQualifications.trim(),
      experienceYears: editExperience.trim(),
      address: editAddress.trim(),
      phone: editPhone.trim(),
      email: editEmail.trim(),
    });
    setSavedSettingsMsg(true);
    setTimeout(() => setSavedSettingsMsg(false), 2000);
  };

  const exportToCSV = () => {
    const headers = ['Booking Ref', 'Patient Name', 'Phone', 'Email', 'Service', 'Date', 'Time', 'Status', 'First Visit', 'Notes'];
    const rows = filteredAppointments.map(a => [
      a.bookingRef,
      `"${a.patientName}"`,
      `"${a.patientPhone}"`,
      `"${a.patientEmail}"`,
      `"${a.serviceName}"`,
      a.date,
      a.timeSlot,
      a.status,
      a.isFirstVisit ? 'Yes' : 'No',
      `"${(a.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Clinic_Appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">Confirmed</span>;
      case 'pending':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">Pending</span>;
      case 'completed':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">Completed</span>;
      case 'rescheduled':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">Rescheduled</span>;
      case 'cancelled':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">Cancelled</span>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        id="admin-dashboard-modal"
        className="bg-white rounded-3xl max-w-6xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto max-h-[94vh]"
      >
        
        {/* Top bar header */}
        <div className="bg-blue-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-500 text-blue-950 flex items-center justify-center font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  {clinicInfo.name} — Staff Portal
                </h2>
                {isAdminAuthenticated && (
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold uppercase tracking-wider">
                    Authenticated
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300">Appointment Management & Clinic Administration</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdminAuthenticated && (
              <button
                onClick={logoutAdmin}
                className="flex items-center gap-1 px-3.5 py-2 rounded-full bg-blue-800 hover:bg-blue-700 text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-blue-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AUTHENTICATION GATE */}
        {!isAdminAuthenticated ? (
          <div className="p-8 sm:p-12 max-w-md mx-auto w-full text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-blue-900">Dentist & Staff Login</h3>
              <p className="text-xs text-slate-600">
                Enter your staff security PIN to view patient records, confirm appointments, and manage clinic schedule.
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  id="admin-pin-input"
                  type="password"
                  required
                  placeholder="Enter PIN (Default: 1234)"
                  value={pinInput}
                  onChange={e => setPinInput(e.target.value)}
                  className="w-full text-center tracking-widest text-lg font-bold px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <button
                id="admin-login-submit-btn"
                type="submit"
                className="w-full py-3.5 px-6 bg-teal-500 hover:bg-teal-600 text-white font-bold uppercase tracking-widest rounded-full shadow-lg shadow-teal-500/20 text-xs transition-all cursor-pointer"
              >
                Access Dashboard
              </button>

              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 px-4 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold uppercase tracking-wider rounded-full text-[11px] border border-teal-200 transition-colors cursor-pointer"
              >
                ⚡ 1-Click Quick Demo Login (PIN: 1234)
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED STAFF DASHBOARD */
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
            
            {/* Top Stat Ribbon */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Total Bookings</div>
                <div className="text-xl font-extrabold text-blue-900 mt-1">{totalCount}</div>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Today's Schedule</div>
                <div className="text-xl font-extrabold text-teal-600 mt-1">{todayCount}</div>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Confirmed</div>
                <div className="text-xl font-extrabold text-emerald-600 mt-1">{confirmedCount}</div>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Pending Approval</div>
                <div className="text-xl font-extrabold text-amber-600 mt-1">{pendingCount}</div>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 shadow-2xs col-span-2 sm:col-span-1">
                <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Completed</div>
                <div className="text-xl font-extrabold text-blue-700 mt-1">{completedCount}</div>
              </div>
            </div>

            {/* Navigation Tab Bar */}
            <div className="bg-white px-6 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex space-x-1 sm:space-x-4">
                <button
                  onClick={() => setActiveTab('appointments')}
                  className={`py-3.5 px-3 border-b-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'appointments'
                      ? 'border-teal-500 text-teal-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Appointments ({appointments.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('newBooking')}
                  className={`py-3.5 px-3 border-b-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'newBooking'
                      ? 'border-teal-500 text-teal-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>New Booking</span>
                </button>

                <button
                  onClick={() => setActiveTab('clinicSettings')}
                  className={`py-3.5 px-3 border-b-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'clinicSettings'
                      ? 'border-teal-500 text-teal-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Clinic Settings</span>
                </button>
              </div>

              {activeTab === 'appointments' && (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={exportToCSV}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-teal-600" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-500" />
                    <span>Print</span>
                  </button>
                </div>
              )}
            </div>

            {/* TAB 1: APPOINTMENTS LIST */}
            {activeTab === 'appointments' && (
              <div className="p-6 overflow-y-auto space-y-4 flex-1">
                
                {/* Search & Filter Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Search by patient, phone, ref (e.g. DEN-48201), service..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <select
                      value={statusFilter}
                      onChange={e => setStatusFilter(e.target.value)}
                      className="w-full py-2.5 px-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white font-semibold text-slate-700"
                    >
                      <option value="all">All Statuses</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="pending">Pending Approval</option>
                      <option value="rescheduled">Rescheduled</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <input
                      type="date"
                      value={dateFilter}
                      onChange={e => setDateFilter(e.target.value)}
                      className="w-full py-2.5 px-3 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white font-semibold text-slate-700"
                    />
                  </div>
                </div>

                {/* Table of Appointments */}
                {filteredAppointments.length === 0 ? (
                  <div className="p-12 text-center text-slate-500 space-y-2 bg-white rounded-3xl border border-slate-200">
                    <Calendar className="w-10 h-10 mx-auto text-slate-300" />
                    <p className="text-sm font-semibold">No appointments match your filter criteria.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setStatusFilter('all');
                        setDateFilter('');
                      }}
                      className="text-xs text-teal-600 hover:underline font-bold uppercase tracking-wider"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-3xl overflow-hidden bg-white shadow-xs">
                    {filteredAppointments.map(apt => (
                      <div key={apt.id} className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors space-y-3">
                        
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                              {apt.bookingRef}
                            </span>
                            <span className="font-bold text-blue-900 text-sm sm:text-base">
                              {apt.patientName}
                            </span>
                            {apt.isFirstVisit && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 uppercase tracking-wider">
                                1st Visit
                              </span>
                            )}
                            {getStatusBadge(apt.status)}
                          </div>

                          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-teal-600" />
                            <span className="font-bold text-slate-900">{apt.date}</span>
                            <span>at</span>
                            <span className="font-bold text-teal-700">{apt.timeSlot}</span>
                          </div>
                        </div>

                        {/* Patient info & Service breakdown */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-1.5">
                            <Tag className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            <span className="font-semibold text-slate-900">{apt.serviceName}</span>
                            {apt.estimatedCost && <span className="text-slate-500">({apt.estimatedCost})</span>}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            <a href={`tel:${apt.patientPhone}`} className="hover:text-teal-600 font-medium">
                              {apt.patientPhone}
                            </a>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <a href={`mailto:${apt.patientEmail}`} className="hover:text-teal-600 truncate">
                              {apt.patientEmail}
                            </a>
                          </div>
                        </div>

                        {/* Reason / Notes */}
                        {apt.reason && (
                          <div className="text-xs text-slate-600 italic">
                            <span className="font-semibold text-slate-700 not-italic">Patient Note: </span>
                            "{apt.reason}"
                          </div>
                        )}

                        {apt.notes && (
                          <div className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                            <span className="font-bold">Staff Medical Note: </span>
                            {apt.notes}
                          </div>
                        )}

                        {/* Action controls */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                          <div className="flex flex-wrap items-center gap-2">
                            
                            {apt.status === 'pending' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'confirmed')}
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>Approve</span>
                              </button>
                            )}

                            {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'completed')}
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Mark Completed</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleOpenReschedule(apt)}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5 text-teal-600" />
                              <span>Reschedule</span>
                            </button>

                            <button
                              onClick={() => {
                                setEditingNoteAptId(apt.id);
                                setNoteText(apt.notes || '');
                              }}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-slate-500" />
                              <span>Add Note</span>
                            </button>
                          </div>

                          {apt.status !== 'cancelled' && (
                            <button
                              onClick={() => updateAppointmentStatus(apt.id, 'cancelled')}
                              className="text-xs text-rose-600 hover:text-rose-800 font-bold uppercase tracking-wider hover:underline cursor-pointer"
                            >
                              Cancel Booking
                            </button>
                          )}
                        </div>

                        {/* Inline Note Editor */}
                        {editingNoteAptId === apt.id && (
                          <div className="pt-2 space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Add Staff Medical/Clinical Note:</label>
                            <textarea
                              rows={2}
                              value={noteText}
                              onChange={e => setNoteText(e.target.value)}
                              placeholder="e.g. Needs pre-medication 1hr prior; prefers Dr. Elena..."
                              className="w-full p-2.5 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setEditingNoteAptId(null)}
                                className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-200 rounded-full cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveNote(apt.id)}
                                className="px-4 py-1.5 bg-blue-900 text-white text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer"
                              >
                                Save Note
                              </button>
                            </div>
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* TAB 2: MANUAL BOOKING FORM FOR STAFF */}
            {activeTab === 'newBooking' && (
              <div className="p-6 overflow-y-auto space-y-6 flex-1 max-w-2xl mx-auto w-full">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-blue-900 tracking-tight">Create Walk-In or Phone Booking</h3>
                  <p className="text-xs text-slate-600">Reserve appointment directly on behalf of a patient.</p>
                </div>

                {manualSuccessMsg && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>{manualSuccessMsg}</span>
                  </div>
                )}

                {manualErrorMsg && (
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{manualErrorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleManualBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Patient Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Robert Smith"
                      value={manualName}
                      onChange={e => setManualName(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={manualPhone}
                        onChange={e => setManualPhone(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="patient@example.com"
                        value={manualEmail}
                        onChange={e => setManualEmail(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Dental Service</label>
                    <select
                      value={manualServiceId}
                      onChange={e => setManualServiceId(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    >
                      {DENTAL_SERVICES.map(s => (
                        <option key={s.id} value={s.id}>{s.title} ({s.durationMinutes} min • {s.priceEstimate})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Date</label>
                      <input
                        type="date"
                        required
                        value={manualDate}
                        onChange={e => setManualDate(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Time Slot</label>
                      <select
                        value={manualTimeSlot}
                        onChange={e => setManualTimeSlot(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      >
                        {AVAILABLE_TIME_SLOTS.map(slot => {
                          const booked = isSlotBooked(manualDate, slot);
                          return (
                            <option key={slot} value={slot} disabled={booked}>
                              {slot} {booked ? '(Already Booked)' : ''}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Reason / Clinical Notes</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Phone appointment request for sensitivity check"
                      value={manualReason}
                      onChange={e => setManualReason(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-teal-500 hover:bg-teal-600 text-white font-bold uppercase tracking-widest rounded-full shadow-lg shadow-teal-500/20 text-xs transition-all cursor-pointer"
                  >
                    Confirm & Save Booking
                  </button>
                </form>
              </div>
            )}

            {/* TAB 3: REPLACE PLACEHOLDER BRACKETS */}
            {activeTab === 'clinicSettings' && (
              <div className="p-6 overflow-y-auto space-y-6 flex-1 max-w-2xl mx-auto w-full">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-blue-900 tracking-tight">Replace Bracketed Placeholders</h3>
                  <p className="text-xs text-slate-600">
                    Live-update clinic name, dentist credentials, address, and phone across the entire website instantly.
                  </p>
                </div>

                {savedSettingsMsg && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Clinic settings updated successfully!</span>
                  </div>
                )}

                <form onSubmit={handleSaveClinicSettings} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Clinic Name ([DENTIST/CLINIC NAME])
                    </label>
                    <input
                      type="text"
                      value={editClinicName}
                      onChange={e => setEditClinicName(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Dentist Name ([DENTIST NAME])
                      </label>
                      <input
                        type="text"
                        value={editDentistName}
                        onChange={e => setEditDentistName(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Qualifications ([QUALIFICATIONS])
                      </label>
                      <input
                        type="text"
                        value={editQualifications}
                        onChange={e => setEditQualifications(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Experience ([YEARS])
                      </label>
                      <input
                        type="text"
                        value={editExperience}
                        onChange={e => setEditExperience(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone Number ([PHONE NUMBER])
                      </label>
                      <input
                        type="text"
                        value={editPhone}
                        onChange={e => setEditPhone(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Clinic Address ([ADDRESS])
                      </label>
                      <input
                        type="text"
                        value={editAddress}
                        onChange={e => setEditAddress(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address ([EMAIL])
                      </label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={e => setEditEmail(e.target.value)}
                        className="w-full px-4 py-3 text-sm rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={resetClinicInfo}
                      className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      Reset to Defaults
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold uppercase tracking-widest rounded-full text-xs shadow-md transition-all cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        )}

        {/* RESCHEDULE SUB-MODAL */}
        {reschedulingApt && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-extrabold text-blue-900 tracking-tight">Reschedule Appointment</h4>
                <button onClick={() => setReschedulingApt(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl space-y-1 border border-slate-100">
                <div>Patient: <strong className="text-blue-900">{reschedulingApt.patientName}</strong></div>
                <div>Service: <strong className="text-teal-700">{reschedulingApt.serviceName}</strong></div>
                <div>Current Slot: {reschedulingApt.date} at {reschedulingApt.timeSlot}</div>
              </div>

              {rescheduleError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {rescheduleError}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">New Date</label>
                  <input
                    type="date"
                    value={rescheduleDate}
                    onChange={e => setRescheduleDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-slate-200 focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">New Time Slot</label>
                  <select
                    value={rescheduleSlot}
                    onChange={e => setRescheduleSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 bg-white font-medium"
                  >
                    {AVAILABLE_TIME_SLOTS.map(slot => {
                      const taken = isSlotBooked(rescheduleDate, slot, reschedulingApt.id);
                      return (
                        <option key={slot} value={slot} disabled={taken}>
                          {slot} {taken ? '(Booked)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setReschedulingApt(null)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReschedule}
                  className="px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md cursor-pointer"
                >
                  Confirm Reschedule
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
