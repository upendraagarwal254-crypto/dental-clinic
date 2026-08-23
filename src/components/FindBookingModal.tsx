import React, { useState } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { Appointment } from '../types';
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Tag, 
  XCircle,
  Download,
  Printer
} from 'lucide-react';

interface FindBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FindBookingModal: React.FC<FindBookingModalProps> = ({ isOpen, onClose }) => {
  const { findAppointment, updateAppointmentStatus, clinicInfo } = useAppointments();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<Appointment[]>([]);
  const [cancelFeedback, setCancelFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const found = findAppointment(query);
    setResults(found);
    setHasSearched(true);
    setCancelFeedback(null);
  };

  const handleCancelApt = (id: string) => {
    updateAppointmentStatus(id, 'cancelled');
    setResults(prev => prev.map(a => (a.id === id ? { ...a, status: 'cancelled' } : a)));
    setCancelFeedback('Your appointment has been cancelled. You can book a new time whenever convenient.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        id="find-booking-modal"
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 relative max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-teal-600">Patient Self-Service</div>
          <h3 className="text-2xl font-extrabold text-blue-900 tracking-tight">Find My Appointment</h3>
          <p className="text-xs text-slate-600">
            Enter your booking reference (e.g. <span className="font-mono font-bold text-blue-900 bg-slate-100 px-1.5 py-0.5 rounded">DEN-48201</span>) or the phone number used during booking.
          </p>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              required
              placeholder="Booking Ref or Phone Number..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold uppercase tracking-wider text-xs rounded-full shadow-md shadow-teal-500/20 transition-all cursor-pointer"
          >
            Search
          </button>
        </form>

        {cancelFeedback && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{cancelFeedback}</span>
          </div>
        )}

        {/* Results */}
        {hasSearched && (
          <div className="space-y-3 pt-2">
            {results.length === 0 ? (
              <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <p className="text-sm font-bold text-slate-700">No appointments found matching "{query}"</p>
                <p className="text-xs text-slate-500">Please verify your booking reference or phone number.</p>
              </div>
            ) : (
              results.map(apt => (
                <div key={apt.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-blue-900">
                      {apt.bookingRef}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                      apt.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      apt.status === 'rescheduled' ? 'bg-indigo-100 text-indigo-800' :
                      apt.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {apt.status}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-700">
                    <div className="text-base font-bold text-blue-900">{apt.patientName}</div>
                    <div className="text-teal-700 font-semibold">{apt.serviceName}</div>
                    <div className="flex items-center gap-4 text-slate-600 pt-1 font-medium">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-teal-600" />
                        <span>{apt.date}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>{apt.timeSlot}</span>
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="font-medium">{clinicInfo.name}</span>
                    {apt.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => handleCancelApt(apt.id)}
                        className="text-rose-600 hover:text-rose-800 font-bold uppercase tracking-wider hover:underline text-[11px] cursor-pointer"
                      >
                        Cancel Appointment
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
