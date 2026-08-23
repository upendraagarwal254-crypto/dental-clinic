import React, { useState } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  Star, 
  Sparkles, 
  CheckCircle2, 
  Quote, 
  MessageSquarePlus, 
  X, 
  User, 
  Send,
  ThumbsUp
} from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';

export const ReviewsSection: React.FC = () => {
  const { reviews, addReview, clinicInfo } = useAppointments();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [treatment, setTreatment] = useState(DENTAL_SERVICES[0].title);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    addReview({
      patientName: name.trim(),
      treatment,
      rating,
      comment: comment.trim(),
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReviewModalOpen(false);
      setName('');
      setComment('');
      setRating(5);
    }, 1500);
  };

  return (
    <section id="reviews" className="py-20 bg-slate-50 border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
              <span className="text-teal-600 font-bold">✦</span>
              <span>Real Patient Experiences</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
              Loved by Smiles Across Our Community
            </h2>
            <p className="text-base text-slate-600">
              Read verified testimonials from patients who transformed their dental health with {clinicInfo.name}.
            </p>
          </div>

          <button
            onClick={() => setReviewModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-blue-900 font-bold text-xs uppercase tracking-wider border border-slate-200 shadow-xs transition-colors self-start md:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-teal-600" />
            <span>Leave a Review</span>
          </button>
        </div>

        {/* Reviews 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map(rev => (
            <div
              key={rev.id}
              className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{rev.date}</span>
                </div>

                <div className="relative">
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{rev.comment.replace(/\[DENTIST NAME\]/g, clinicInfo.dentistName)}"
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {rev.avatarUrl ? (
                    <img
                      src={rev.avatarUrl}
                      alt={rev.patientName}
                      className="w-11 h-11 rounded-2xl object-cover border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-sm">
                      {rev.patientName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-bold text-blue-900 flex items-center gap-1.5">
                      <span>{rev.patientName}</span>
                      {rev.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 fill-teal-50" title="Verified Patient" />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-teal-600">{rev.treatment}</div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <ThumbsUp className="w-3.5 h-3.5 text-teal-600" />
                  <span>Verified Visit</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave Review Modal */}
        {reviewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 relative">
              <button
                onClick={() => setReviewModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="text-xs font-bold text-teal-600 uppercase tracking-wider">Your Feedback Matters</div>
                <h3 className="text-2xl font-bold text-blue-900">Share Your Experience</h3>
                <p className="text-xs text-slate-600">Help others discover gentle and trustworthy dental care.</p>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto" />
                  <h4 className="text-lg font-bold text-blue-900">Review Submitted!</h4>
                  <p className="text-xs text-slate-600">Thank you for sharing your experience with our team.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Treatment Received
                    </label>
                    <select
                      value={treatment}
                      onChange={e => setTreatment(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {DENTAL_SERVICES.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400' : 'text-slate-300'}`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-700 ml-2">{rating} of 5 Stars</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Comments *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about the clinic environment, dentist care, pain management..."
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setReviewModalOpen(false)}
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-teal-500 hover:bg-teal-600 rounded-xl shadow-md shadow-teal-500/20 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Post Review</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
