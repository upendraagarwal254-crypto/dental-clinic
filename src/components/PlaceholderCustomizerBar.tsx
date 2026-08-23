import React, { useState } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { Settings, Sparkles, X, ChevronRight, Edit3 } from 'lucide-react';

interface PlaceholderCustomizerBarProps {
  onOpenAdminSettings: () => void;
}

export const PlaceholderCustomizerBar: React.FC<PlaceholderCustomizerBarProps> = ({ onOpenAdminSettings }) => {
  const { clinicInfo } = useAppointments();
  const [dismissed, setDismissed] = useState(false);

  // Check if clinicInfo has bracket placeholders
  const hasPlaceholders = 
    clinicInfo.name.includes('[') || 
    clinicInfo.dentistName.includes('[') || 
    clinicInfo.address.includes('[');

  if (dismissed || !hasPlaceholders) return null;

  return (
    <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-teal-950 text-white px-4 py-2 border-b border-blue-800/40 text-xs shadow-xs relative z-30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold uppercase tracking-wider text-[10px]">
            Customizable Template
          </span>
          <span className="text-slate-200">
            Placeholder brackets like <strong className="text-teal-300 font-mono">[DENTIST/CLINIC NAME]</strong>, <strong className="text-teal-300 font-mono">[ADDRESS]</strong> are ready.
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenAdminSettings}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors"
          >
            <Edit3 className="w-3 h-3" />
            <span>Customize Clinic Details</span>
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="text-slate-400 hover:text-white p-1 rounded"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
