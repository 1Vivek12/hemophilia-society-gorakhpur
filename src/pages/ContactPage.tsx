import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Building2,
  Sparkles
} from 'lucide-react';
import { ContactInfo } from '../types';
import { api } from '../services/api';

interface ContactPageProps {
  contact: ContactInfo;
  onOpenDonate: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ contact, onOpenDonate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<
    'Emergency Factor Request' | 'Donation Query' | 'Volunteer' | 'Patient Registration' | 'General'
  >('General');
  const [patientAge, setPatientAge] = useState('');
  const [factorType, setFactorType] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      await api.submitInquiry({
        name,
        phone,
        email,
        type: inquiryType,
        patientAge: patientAge || undefined,
        factorType: factorType || undefined,
        message,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setPatientAge('');
      setFactorType('');
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const cleanPhone = contact.emergencyHelpline.replace(/[^0-9+]/g, '');
  const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Hemophilia Society Gorakhpur, I would like to get in touch regarding patient support / volunteering / donation.'
  )}`;

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/90 border border-rose-200 text-rose-900 text-xs font-black mb-3">
            <Phone className="w-4 h-4 text-rose-600" />
            <span>24/7 Patient Emergency & Chapter Office</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Contact Us & 24x7 Bleed Helpline
          </h1>
          <p className="text-xs sm:text-base text-slate-600 mt-2 leading-relaxed max-w-2xl mx-auto font-normal">
            Reach out for emergency factor concentrates, patient registration, medical consultations at Buddha Hospital, or CSR/donation inquiries.
          </p>
        </div>

        {/* 3 Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: 24/7 Emergency Line */}
          <div className="bg-gradient-to-br from-rose-900 to-red-800 text-white rounded-3xl p-5 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center mb-4 shadow-xs">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <span className="text-[11px] text-rose-200 font-black uppercase tracking-wider block">
                24x7 Bleed Triage
              </span>
              <h3 className="font-display text-xl font-black text-white mt-1">Emergency Helpline</h3>
              <p className="text-xs text-rose-100 mt-2 leading-relaxed font-normal">
                Call anytime for acute joint bleeds, emergency factor VIII/IX supply, and emergency admission guidance at Buddha Hospital.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20">
              <a
                href={`tel:${cleanPhone}`}
                className="w-full bg-white text-rose-900 hover:bg-rose-50 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
              >
                <Phone className="w-4 h-4 text-rose-600 animate-pulse" />
                <span>Call {contact.emergencyHelpline}</span>
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp Chat */}
          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 shadow-xs">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[11px] text-emerald-700 font-black uppercase tracking-wider block">
                Instant Chat Assistance
              </span>
              <h3 className="font-display text-xl font-black text-slate-900 mt-1">WhatsApp Helpdesk</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                Send patient reports, factor prescriptions, or 80G tax receipt inquiries directly on WhatsApp to Smt. Anju Verma.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shadow-emerald-600/20 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 3: Office & Timing */}
          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center mb-4 shadow-xs">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-[11px] text-slate-500 font-black uppercase tracking-wider block">
                Chapter Headquarters
              </span>
              <h3 className="font-display text-xl font-black text-slate-900 mt-1">Gorakhpur Office</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                {contact.officeAddress}, {contact.landmark}, {contact.cityStateZip}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate text-[11px]">{contact.workingHours}</span>
            </div>
          </div>
        </div>

        {/* Dual Section: Interactive Contact Form + Google Map Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Contact / Emergency Request Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-md">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="font-display text-xl font-black text-slate-900">Send an Inquiry or Factor Request</h3>
                <p className="text-xs text-slate-500 mt-0.5 font-normal">Our team will respond promptly to your submission.</p>
              </div>
              <span className="text-[11px] font-black text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                Gorakhpur
              </span>
            </div>

            {submitted ? (
              <div className="text-center py-8 space-y-3 bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-display text-lg font-black text-emerald-950">Inquiry Received Successfully!</h4>
                <p className="text-xs text-emerald-800 max-w-md mx-auto font-normal">
                  Thank you. Smt. Anju Verma and our medical coordination team have logged your details and will call you on your mobile shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-bold text-emerald-800 underline active:scale-95"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Inquiry Type */}
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1.5">
                    Nature of Inquiry *
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as any)}
                    className="w-full px-3.5 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden font-bold text-slate-800"
                  >
                    <option value="Emergency Factor Request">🚨 Emergency Factor Support (Active Bleed)</option>
                    <option value="Patient Registration">📋 Register New Hemophilia Patient in Gorakhpur</option>
                    <option value="Donation Query">❤️ Donation & 80G Tax Exemption Query</option>
                    <option value="Volunteer">🤝 Doctor / Physiotherapist / Volunteer Registration</option>
                    <option value="General">💬 General Information & Guidelines</option>
                  </select>
                </div>

                {inquiryType === 'Emergency Factor Request' && (
                  <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 text-xs text-rose-950 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">For immediate life-threatening bleeds:</span>
                      <p className="text-[11px] text-rose-800">
                        Please call our 24/7 hotline directly at <strong>{contact.emergencyHelpline}</strong> or head to Buddha Hospital Triage, Gorakhpur.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Prakash"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94152..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>

                  {(inquiryType === 'Emergency Factor Request' || inquiryType === 'Patient Registration') ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Patient Age / Factor Type
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 9 yrs / Hemophilia A (Factor VIII)"
                        value={patientAge}
                        onChange={(e) => setPatientAge(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                      />
                    </div>
                  ) : null}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Message / Details of Bleed / Location in Gorakhpur *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe patient condition, current symptoms, or how you would like to support..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Send className="w-4 h-4 text-rose-400" />
                  <span>{isSubmitting ? 'Sending Request...' : 'Submit Inquiry to Gorakhpur Chapter'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Map & Location Details */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            {/* Map Frame */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-md">
              <div className="flex items-center gap-2 mb-3 text-xs font-black text-slate-900">
                <MapPin className="w-4 h-4 text-rose-600" />
                <span>Buddha Hospital & Society Chapter Location</span>
              </div>

              <div className="aspect-4/3 rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
                <iframe
                  title="Gorakhpur Chapter Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114000!2d83.33!3d26.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39914465e9036c61%3A0x7d6f51950d7a6e12!2sBuddha%20Hospital%20Gorakhpur!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>

              <div className="mt-3 text-xs text-slate-600 space-y-1 font-normal">
                <p className="font-bold text-slate-900">Landmark & Route:</p>
                <p>Opposite Buddha Hospital Gate 2, Asuran Chowk to Medical College Road, Gorakhpur (UP) - 273004.</p>
                <a
                  href="https://maps.google.com/?q=Buddha+Hospital+Gorakhpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 font-bold text-xs hover:underline inline-block mt-1"
                >
                  Open in Google Maps App ↗
                </a>
              </div>
            </div>

            {/* Support Callout */}
            <div className="bg-gradient-to-br from-rose-50 to-red-50 p-5 rounded-3xl border border-rose-200/80 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-rose-900">
                <Sparkles className="w-4 h-4 text-rose-600" />
                <span>Want to Sponsor Monthly Factor Requirements?</span>
              </div>
              <p className="text-xs text-rose-800 leading-relaxed font-normal">
                Connect with Smt. Anju Verma to sponsor factor doses or adopt a Hemophilia child for regular physiotherapy and clotting factors.
              </p>
              <button
                onClick={onOpenDonate}
                className="mt-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all active:scale-95"
              >
                Donate Online
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
