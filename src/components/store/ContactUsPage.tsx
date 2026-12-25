import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, CheckCircle2, ArrowLeft, Home, Sparkles, Building2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const ContactUsPage: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { setActivePageView, resetFilters, language } = useStore();

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToHome = () => {
    setActivePageView('home');
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-stone-900 animate-fadeIn">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* TOP BREADCRUMB */}
        <div className="flex justify-between items-center border-b border-stone-200 pb-4 text-xs">
          <div className="flex items-center gap-2 text-stone-500 font-medium">
            <button onClick={handleBackToHome} className="hover:text-amber-800 font-bold transition-colors cursor-pointer flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span>/</span>
            <span className="text-stone-900 font-bold">{language === 'ar' ? 'اتصل بنا' : 'Contact Us'}</span>
          </div>

          <button
            onClick={handleBackToHome}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-700 rtl:rotate-180" />
            <span>{language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>
        </div>

        {/* HERO BANNER */}
        <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-amber-800/30">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs uppercase tracking-wider rounded-full">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> Get In Touch
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {language === 'ar' ? 'اتصل بنا واستشر خبراء السجاد' : 'Contact Art Wool Carpet'}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Have questions about carpet sizing, Persian & Turkish rug origins, bespoke orders, or in-home trial appointments? Our Dubai rug concierges are ready to assist you.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: CONTACT INFORMATION (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6 text-xs sm:text-sm">
              <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
                Dubai Showroom Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200 shrink-0">
                    <MapPin className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm">Showroom Address</h4>
                    <p className="text-stone-600 leading-relaxed mt-0.5 text-xs">
                      {siteSettings?.showroomAddress || 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai, United Arab Emirates'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200 shrink-0">
                    <Phone className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm">Direct Hotline & Mobile</h4>
                    <a href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`} className="text-amber-900 font-bold hover:underline block text-xs sm:text-sm mt-0.5">
                      {siteSettings?.hotlinePhone || '055 407 8652'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200 shrink-0">
                    <Mail className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm">Official Email</h4>
                    <a href={`mailto:${siteSettings?.contactEmail || 'sales@artwoolcarpet.ae'}`} className="text-stone-700 hover:text-amber-800 block text-xs mt-0.5">
                      {siteSettings?.contactEmail || 'sales@artwoolcarpet.ae'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200 shrink-0">
                    <Clock className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm">Showroom Opening Hours</h4>
                    <p className="text-stone-600 text-xs mt-0.5">Saturday – Thursday: 9:00 AM – 10:00 PM</p>
                    <p className="text-stone-600 text-xs">Friday: 2:00 PM – 10:00 PM</p>
                  </div>
                </div>
              </div>

              {/* DIRECT WHATSAPP ACTION BUTTON */}
              <a
                href={`https://wa.me/${(siteSettings?.whatsappNumber || '971554078652').replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Art Wool Carpet! I would like to inquire about your carpet collection.')}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat Direct on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* RIGHT: CONTACT INQUIRY FORM (7 COLS) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
                Send Us an Immediate Message
              </h2>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-6 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif font-bold text-lg">Message Received Successfully</h3>
                  <p className="text-xs text-stone-600 max-w-md mx-auto">
                    Thank you for reaching out to Art Wool Carpet! Our carpet specialists will review your message and reply within 2 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-amber-800 text-white font-bold text-xs rounded-xl hover:bg-amber-700 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-700 font-bold mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Abdullah Al-Mansoor"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 outline-none focus:border-amber-700 focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-700 font-bold mb-1">Phone Number (WhatsApp) *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. +971 55 407 8652"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 outline-none focus:border-amber-700 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. abdullah@example.com"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 outline-none focus:border-amber-700 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Inquiry Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 outline-none focus:border-amber-700 focus:bg-white transition-all"
                    >
                      <option value="">Select Inquiry Subject...</option>
                      <option value="Home Trial">Book Free In-Home Trial (Dubai/Abu Dhabi)</option>
                      <option value="Custom Size">Custom Carpet Sizing & Bespoke Quote</option>
                      <option value="B2B Wholesale">B2B Commercial & Interior Architect Wholesale</option>
                      <option value="Carpet Care">Carpet Washing & Restoration Inquiry</option>
                      <option value="General Inquiry">General Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Specify rug dimensions, villa location, or carpet preference..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-stone-900 outline-none focus:border-amber-700 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-amber-800 hover:bg-amber-700 text-white font-bold rounded-2xl shadow-lg shadow-amber-800/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Send Message Now</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
