import React from 'react';
import { 
  Heart, 
  Cpu, 
  BadgeDollarSign, 
  ClockAlert, 
  ShieldCheck, 
  CalendarCheck,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { useAppointments } from '../context/AppointmentContext';

export const WhyChooseUs: React.FC = () => {
  const { clinicInfo } = useAppointments();

  const features = [
    {
      icon: Heart,
      title: "Pain-Free, Gentle Approach",
      description: "Computerized micro-anesthesia, warm scented blankets, and soothing clinical techniques designed specifically for nervous patients.",
      badge: "Gentle Care"
    },
    {
      icon: Cpu,
      title: "Advanced 3D Digital Imaging",
      description: "Low-radiation 3D cone beam scans and intraoral 3D camera mapping. Zero uncomfortable putty impressions.",
      badge: "Precision Tech"
    },
    {
      icon: BadgeDollarSign,
      title: "Transparent & Honest Pricing",
      description: "Clear, upfront treatment estimates before any procedure begins. Direct electronic insurance claims and flexible 0% payment plans.",
      badge: "No Hidden Fees"
    },
    {
      icon: ClockAlert,
      title: "Priority Same-Day Emergencies",
      description: "Sudden tooth pain or chipped veneer? We reserve dedicated daily emergency time slots to provide immediate relief.",
      badge: "Rapid Response"
    },
    {
      icon: ShieldCheck,
      title: "Hospital-Grade Sterilization",
      description: "Continuous biological monitoring and autoclave sterilization protocols exceeding CDC and OSHA infection-control standards.",
      badge: "Sterile Standard"
    },
    {
      icon: CalendarCheck,
      title: "Instant 24/7 Online Booking",
      description: "Choose your preferred time slot in real-time, receive instant SMS/calendar reminders, and reschedule easily without waiting on hold.",
      badge: "Smart Booking"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <span className="text-teal-600 font-bold">✦</span>
            <span>Why Choose {clinicInfo.name}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
            Patient-Centered Dental Care Designed Around You
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            We blend clinical precision with genuine warmth to deliver dental experiences that are calm, transparent, and completely worry-free.
          </p>
        </div>

        {/* Features 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-teal-400 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-all">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-teal-600 transition-colors">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-blue-900 mb-2.5 group-hover:text-teal-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Reassurance Banner */}
        <div className="mt-14 p-7 sm:p-9 rounded-3xl bg-blue-900 text-white shadow-xl shadow-blue-900/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="text-lg sm:text-xl font-bold flex items-center justify-center md:justify-start gap-2.5 text-white">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              <span>Zero-Anxiety First Visit Guarantee</span>
            </div>
            <p className="text-sm text-slate-200 max-w-xl">
              We take the time to answer all your questions, discuss comfort options, and let you control the pace of every procedure.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-950/80 text-xs font-semibold text-teal-300 border border-teal-400/30 uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5 text-teal-400" />
              <span>No Judgment Policy</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-950/80 text-xs font-semibold text-teal-300 border border-teal-400/30 uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5 text-teal-400" />
              <span>Painless Numbing Tech</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
