import { useState, FormEvent } from 'react';
import { Calendar, Clock, Users, Phone, Mail, MapPin, CheckCircle, X, ChevronDown, Sparkles } from 'lucide-react';
import type { ReservationFormData, OpeningHours, ContactInfo } from '../types';
import { siteData } from '../content/siteData';

const TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
  '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM',
];

const OCCASIONS = [
  { value: '', label: 'Select occasion (optional)' },
  { value: 'birthday', label: 'Birthday Celebration' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'business', label: 'Business Dinner' },
  { value: 'family', label: 'Family Gathering' },
  { value: 'romantic', label: 'Romantic Dinner' },
  { value: 'other', label: 'Other' },
];

const today = new Date().toISOString().split('T')[0];
const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

export default function Reservation() {
  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [formData, setFormData] = useState<ReservationFormData>({
    date: '',
    time: '',
    guests: 2,
    name: '',
    phone: '',
    email: '',
    occasion: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<ReservationFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ReservationFormData> = {};
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (formData.guests < 1) newErrors.guests = 'At least 1 guest required';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setStep('confirm');
  };

  const handleChange = (field: keyof ReservationFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const incrementGuests = () => handleChange('guests', formData.guests + 1);
  const decrementGuests = () => handleChange('guests', Math.max(1, formData.guests - 1));

  const resetForm = () => {
    setFormData({ date: '', time: '', guests: 2, name: '', phone: '', email: '', occasion: '', notes: '' });
    setErrors({});
    setStep('form');
  };

  const contactInfo: ContactInfo = {
    address: 'Shop 12, Al Muroor Road, Abu Dhabi, UAE',
    phone: '+971 2 634 5678',
    email: 'reservations@godavarirestaurant.me',
    mapUrl: 'https://maps.app.goo.gl/example',
  };

  const openingHours: OpeningHours[] = [
    { day: 'Monday – Thursday', hours: '11:00 AM – 11:00 PM' },
    { day: 'Friday – Sunday', hours: '10:00 AM – 12:00 AM' },
  ];

  return (
    <section id="reservation" className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-20 overflow-hidden">
      {/* Ambient Aura Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-amber-500/15 to-yellow-500/5 blur-[150px] rounded-full pointer-events-none -z-10" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] bg-gradient-to-bl from-saffron-500/10 to-amber-500/5 blur-[120px] rounded-full pointer-events-none -z-10" aria-hidden="true" />

      {/* Floating Decorative Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400/10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 4 + 6}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        {/* Left Panel: Brand Narrative & Contact */}
        <div className="relative">
          <div className="relative rounded-3xl bg-gradient-to-br from-white/[0.02] to-white/[0.01] border border-white/[0.06] p-8 md:p-10 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-saffron-500/5 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-widest uppercase text-amber-300">VIP Engagement Lounge</span>
              </div>

              {/* Headline */}
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 block mb-3">Reserve Your Table</span>
                <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-white leading-[1.1]">
                  Experience <span className="italic font-normal text-amber-200">Andhra Hospitality</span>
                </h2>
                <p className="mt-4 text-lg text-white/70 leading-relaxed max-w-xs">
                  Secure your place at our table. Whether it's an intimate dinner for two or a grand family celebration, we'll prepare everything for your arrival.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-500/20 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Visit Us</p>
                    <p className="text-white/80 mt-1">{contactInfo.address}</p>
                    <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-2 text-sm text-amber-400 hover:text-amber-300 transition-colors">
                      <span>Open in Maps</span>
                      <ChevronDown className="w-3.5 h-3.5 rotate-90" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-500/20 transition-all duration-300">
                    <Phone className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Call to Reserve</p>
                    <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-white/80 mt-1 hover:text-amber-300 transition-colors">{contactInfo.phone}</a>
                    <p className="text-xs text-white/40 mt-1">Daily 10 AM – 10 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-500/20 transition-all duration-300">
                    <Mail className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Email Us</p>
                    <a href={`mailto:${contactInfo.email}`} className="text-white/80 mt-1 hover:text-amber-300 transition-colors">{contactInfo.email}</a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs font-medium tracking-wider uppercase text-amber-400 mb-3">Opening Hours</p>
                <div className="space-y-2">
                  {openingHours.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-white/70 text-sm">
                      <span>{item.day}</span>
                      <span className="text-white/90 font-medium">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Booking Form */}
        <div className="relative">
          <div className="relative rounded-3xl bg-gradient-to-br from-white/[0.02] to-white/[0.01] border border-white/[0.06] p-8 md:p-10 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-saffron-500/5 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent pointer-events-none" />

            {step === 'form' ? (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6" noValidate>
                {/* Progress Indicator */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium tracking-wider uppercase text-amber-400">Step 1 of 2</span>
                    <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-1/2 h-full bg-gradient-to-r from-amber-400 to-saffron-400 rounded-full transition-all duration-500" />
                    </div>
                  </div>
                  <span className="text-xs text-white/40">Your Details</span>
                </div>

                {/* Date & Time Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label htmlFor="date" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">
                      <Calendar className="inline w-3.5 h-3.5 mr-1.5 text-amber-400" aria-hidden="true" />
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      min={today}
                      max={maxDate}
                      value={formData.date}
                      onChange={e => handleChange('date', e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white placeholder-white/30 transition-all duration-300 appearance-none"
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                    />
                    {errors.date && <p id="date-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.date}</p>}
                  </div>

                  <div className="relative">
                    <label htmlFor="time" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">
                      <Clock className="inline w-3.5 h-3.5 mr-1.5 text-amber-400" aria-hidden="true" />
                      Preferred Time
                    </label>
                    <div className="relative">
                      <select
                        id="time"
                        value={formData.time}
                        onChange={e => handleChange('time', e.target.value)}
                        className="w-full px-4 py-3.5 pr-12 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white appearance-none cursor-pointer transition-all duration-300"
                        aria-invalid={!!errors.time}
                        aria-describedby={errors.time ? 'time-error' : undefined}
                      >
                        <option value="">Select a time</option>
                        {TIME_SLOTS.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                        <ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
                      </div>
                    </div>
                    {errors.time && <p id="time-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.time}</p>}
                  </div>
                </div>

                {/* Guest Count Stepper */}
                <div>
                  <label className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">
                    <Users className="inline w-3.5 h-3.5 mr-1.5 text-amber-400" aria-hidden="true" />
                    Number of Guests
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={decrementGuests}
                        className="px-5 py-3.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        aria-label="Decrease guest count"
                        disabled={formData.guests <= 1}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                      </button>
                      <div className="w-16 text-center text-xl font-semibold text-white border-x border-white/10">
                        {formData.guests}
                      </div>
                      <button
                        type="button"
                        onClick={incrementGuests}
                        className="px-5 py-3.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        aria-label="Increase guest count"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                      </button>
                    </div>
                    <span className="text-sm text-white/40">(Max 12 per booking • Larger parties: call us)</span>
                  </div>
                  {errors.guests && <p className="mt-1.5 text-sm text-red-400" role="alert">{errors.guests}</p>}
                </div>

                {/* Divider */}
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/5" />
                  </div>
                  <div className="relative flex justify-center text-xs font-medium tracking-wider uppercase text-amber-400 px-4 bg-gradient-to-br from-white/[0.02] to-white/[0.01]">
                    Guest Information
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white placeholder-white/30 transition-all duration-300"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    autoComplete="name"
                  />
                  {errors.name && <p id="name-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.name}</p>}
                </div>

                {/* Phone & Email Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      placeholder="+971 5X XXX XXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white placeholder-white/30 transition-all duration-300"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      autoComplete="tel"
                    />
                    {errors.phone && <p id="phone-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={e => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white placeholder-white/30 transition-all duration-300"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      autoComplete="email"
                    />
                    {errors.email && <p id="email-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.email}</p>}
                  </div>
                </div>

                {/* Occasion Select */}
                <div>
                  <label htmlFor="occasion" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">Occasion (Optional)</label>
                  <div className="relative">
                    <select
                      id="occasion"
                      value={formData.occasion}
                      onChange={e => handleChange('occasion', e.target.value)}
                      className="w-full px-4 py-3.5 pr-12 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white appearance-none cursor-pointer transition-all duration-300"
                    >
                      {OCCASIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                      <ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="notes" className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2">Special Requests</label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={e => handleChange('notes', e.target.value)}
                    placeholder="Dietary requirements, seating preference, celebrations..."
                    rows={3}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 focus:bg-white/8 text-white placeholder-white/30 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative w-full group overflow-hidden px-8 py-4 rounded-xl font-medium text-black bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-black"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                        <span>Securing your table...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" aria-hidden="true" />
                        <span>Reserve My Table</span>
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                </button>

                <p className="text-center text-xs text-white/40">
                  By submitting, you agree to our <a href="#" className="text-amber-400 hover:text-amber-300 underline">Privacy Policy</a> & <a href="#" className="text-amber-400 hover:text-amber-300 underline">Terms of Service</a>.
                </p>
              </form>
            ) : (
              /* Confirmation State */
              <div className="relative z-10 text-center py-12">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
                  <CheckCircle className="w-12 h-12 text-amber-400" aria-hidden="true" />
                </div>
                <h3 className="text-3xl md:text-4xl font-serif tracking-tight text-white mb-3">Table Reserved!</h3>
                <p className="text-white/70 text-lg mb-8 max-w-sm mx-auto">
                  Your reservation request has been received. Our team will confirm via phone or email within 30 minutes.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 text-left">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                    <Calendar className="w-5 h-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Date</p>
                      <p className="text-white">{formData.date ? new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '—'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                    <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Time</p>
                      <p className="text-white">{formData.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                    <Users className="w-5 h-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Guests</p>
                      <p className="text-white">{formData.guests}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium tracking-wider uppercase text-amber-400">Contact</p>
                      <p className="text-white">{formData.phone}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <X className="w-4.5 h-4.5" aria-hidden="true" />
                  <span>Make Another Reservation</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export { Reservation };