import React, { useState } from 'react';
import { DentalService, ServiceCategory } from '../types';
import { DENTAL_SERVICES } from '../data/clinicData';
import { useAppointments } from '../context/AppointmentContext';
import { 
  ShieldCheck, 
  Sparkles, 
  SunMedium, 
  Layers, 
  Activity, 
  Smile, 
  Anchor, 
  HeartHandshake, 
  Wand2, 
  Clock, 
  Tag, 
  Check, 
  ArrowRight,
  Info,
  X,
  Calendar
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const { openBookingForService } = useAppointments();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [detailModalService, setDetailModalService] = useState<DentalService | null>(null);

  const categories: ServiceCategory[] = ['All', 'Preventive', 'Restorative', 'Cosmetic', 'Orthodontics', 'Surgical'];

  const filteredServices = selectedCategory === 'All'
    ? DENTAL_SERVICES
    : DENTAL_SERVICES.filter(s => s.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Sparkles': return Sparkles;
      case 'SunMedium': return SunMedium;
      case 'Layers': return Layers;
      case 'Activity': return Activity;
      case 'Smile': return Smile;
      case 'Anchor': return Anchor;
      case 'HeartHandshake': return HeartHandshake;
      case 'Wand2': return Wand2;
      default: return Smile;
    }
  };

  const handleBookService = (service: DentalService) => {
    openBookingForService(service);
  };

  return (
    <section id="services" className="py-20 bg-slate-50 border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
              <span className="text-teal-600 font-bold">✦</span>
              <span>Comprehensive Dental Procedures</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
              Specialized Care for Every Smile Need
            </h2>
            <p className="text-base text-slate-600">
              From routine maintenance and teeth brightening to advanced dental implants and digital orthodontics, all under one roof.
            </p>
          </div>

          {/* Quick Book Any Service Button */}
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-900/10 transition-colors self-start md:self-auto cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-teal-400" />
            <span>Book Online</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-white shadow-md shadow-blue-900/15'
                  : 'bg-white text-slate-600 hover:text-blue-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid (9 Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => {
            const IconComponent = getServiceIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:border-teal-400 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Header info */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-all">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {service.popular && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200 uppercase tracking-wider">
                          Popular
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className="text-xl font-bold text-blue-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Time & Price bar */}
                  <div className="flex items-center justify-between text-xs py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-200/80 mb-4">
                    <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      <span>{service.durationMinutes} mins</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-900 font-bold">
                      <Tag className="w-3.5 h-3.5 text-teal-600" />
                      <span>{service.priceEstimate}</span>
                    </span>
                  </div>

                  {/* Key Benefits */}
                  <ul className="space-y-2 mb-6">
                    {service.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-teal-600 mt-0.5 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => handleBookService(service)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-teal-500 hover:bg-teal-600 rounded-xl shadow-md shadow-teal-500/20 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Service</span>
                  </button>
                  <button
                    onClick={() => setDetailModalService(service)}
                    className="inline-flex items-center justify-center p-3 text-slate-400 hover:text-blue-900 hover:bg-slate-50 rounded-xl border border-slate-200 transition-colors"
                    title="View service details"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Detail Modal */}
        {detailModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setDetailModalService(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
                  {React.createElement(getServiceIcon(detailModalService.iconName), { className: "w-6 h-6" })}
                </div>
                <div>
                  <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{detailModalService.category}</span>
                  <h3 className="text-2xl font-bold text-blue-900">{detailModalService.title}</h3>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>{detailModalService.fullDescription}</p>
                
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Estimated Duration:</span>
                    <span className="font-bold text-blue-900">{detailModalService.durationMinutes} minutes</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Typical Fee Range:</span>
                    <span className="font-bold text-teal-600">{detailModalService.priceEstimate}</span>
                  </div>
                  {detailModalService.recommendedFrequency && (
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>Recommended Schedule:</span>
                      <span className="font-bold text-blue-900">{detailModalService.recommendedFrequency}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-blue-900 text-xs uppercase tracking-wider">What's Included:</div>
                  <ul className="space-y-1.5">
                    {detailModalService.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-teal-600 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <button
                  onClick={() => {
                    const svc = detailModalService;
                    setDetailModalService(null);
                    handleBookService(svc);
                  }}
                  className="flex-1 py-3.5 px-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-500/20 text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book {detailModalService.title}</span>
                </button>
                <button
                  onClick={() => setDetailModalService(null)}
                  className="py-3.5 px-5 bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs uppercase tracking-wider hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
