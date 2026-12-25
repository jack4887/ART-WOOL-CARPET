import React, { useState } from 'react';
import { X, Phone, Mail, MapPin, Send, CheckCircle2, Clock, MessageSquare } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

interface ContactUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactUsModal: React.FC<ContactUsModalProps> = ({ isOpen, onClose }) => {
  const { siteSettings } = useAdmin();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <div className="relative bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white p-6 sm:p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-stone-900/80 hover:bg-stone-800 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-[10px] uppercase tracking-wider rounded-full mb-2">
            <Phone className="w-3.5 h-3.5 text-amber-400" /> Concierge & Showroom Contact
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Contact Art Wool Carpet
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            Our carpet specialists and interior advisors are available 7 days a week for consultations and showroom appointments.
          </p>
        </div>

        {/* CONTENT BODY */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-stone-800 text-xs sm:text-sm">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-1">
              <Phone className="w-5 h-5 text-amber-800 mb-1" />
              <h4 className="font-bold text-stone-900 text-xs">Hotline & WhatsApp</h4>
              <p className="font-mono text-xs text-amber-900 font-bold">{siteSettings?.hotlinePhone || '055 407 8652'}</p>
              <p className="text-[10px] text-stone-500">Available 9:00 AM - 9:00 PM GST</p>
            </div>

            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-1">
              <Mail className="w-5 h-5 text-amber-800 mb-1" />
              <h4 className="font-bold text-stone-900 text-xs">Email Concierge</h4>
              <p className="font-mono text-xs text-amber-900 font-bold">{siteSettings?.supportEmail || 'info@artwoolcarpet.ae'}</p>
              <p className="text-[10px] text-stone-500">Fast 2-hour response guarantee</p>
            </div>

            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-1">
              <MapPin className="w-5 h-5 text-amber-800 mb-1" />
              <h4 className="font-bold text-stone-900 text-xs">Dubai Main Showroom</h4>
              <p className="text-xs text-stone-700 font-medium">{siteSettings?.showroomAddress || 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai'}</p>
              <p className="text-[10px] text-stone-500">Free valet parking available</p>
            </div>
          </div>

          {/* CONTACT FORM OR SUCCESS MESSAGE */}
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-emerald-900">Message Sent Successfully!</h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>. Our senior carpet advisor will contact you shortly via <strong>{formData.email || formData.phone}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 bg-stone-50 p-6 rounded-3xl border border-stone-200">
              <h3 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-800" /> Direct Inquiry Form
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-600 text-xs font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sheikh Mohammed"
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs outline-none focus:border-amber-700"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 text-xs font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs outline-none focus:border-amber-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-600 text-xs font-semibold mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+971 50 000 0000"
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs outline-none focus:border-amber-700"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 text-xs font-semibold mb-1">Inquiry Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs outline-none focus:border-amber-700"
                  >
                    <option value="General Inquiry">General Product Inquiry</option>
                    <option value="Custom Order">Custom Carpet Size & Design</option>
                    <option value="Showroom Appointment">Dubai Showroom Appointment</option>
                    <option value="B2B Wholesale">Interior Designer & Wholesale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-600 text-xs font-semibold mb-1">Message / Carpet Requirements *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your desired carpet size, color palette, or room type..."
                  className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs outline-none focus:border-amber-700"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </div>
            </form>
          )}

        </div>

        {/* FOOTER */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-stone-900 text-white font-bold text-xs rounded-xl hover:bg-stone-800 cursor-pointer"
          >
            Close Page
          </button>
        </div>

      </div>
    </div>
  );
};
