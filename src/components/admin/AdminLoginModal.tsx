import React, { useState } from 'react';
import { Lock, ShieldCheck, User, Key, ArrowRight, Sparkles, Building, X, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const AdminLoginModal: React.FC = () => {
  const { isAdminLoginModalOpen, setIsAdminLoginModalOpen, loginAdmin } = useAdmin();
  const { setActiveView, language } = useStore();

  const [email, setEmail] = useState('admin@artwoolcarpet.ae');
  const [password, setPassword] = useState('admin123');
  const [role, setRole] = useState<'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant'>('Super Admin');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isAdminLoginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg(language === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter admin email address');
      return;
    }
    if (!password) {
      setErrorMsg(language === 'ar' ? 'يرجى إدخال كلمة المرور' : 'Please enter password');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      loginAdmin(email, password, role);
      setActiveView('admin');
      setIsLoading(false);
    }, 600);
  };

  const handleQuickDemoFill = () => {
    setEmail('admin@artwoolcarpet.ae');
    setPassword('admin123');
    setRole('Super Admin');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden font-sans">
        
        {/* TOP ACCENT DECORATIVE HEADER */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white p-6 sm:p-8 text-center relative">
          <button
            onClick={() => setIsAdminLoginModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-serif font-bold text-2xl shadow-lg border border-amber-400/40">
            AW
          </div>

          <h2 className="font-serif text-2xl font-bold tracking-wide text-amber-100">
            {language === 'ar' ? 'تسجيل الدخول - لوحة التحكم ERP' : 'Art Wool Carpet ERP Login'}
          </h2>
          <p className="text-xs text-amber-200/80 mt-1 font-medium">
            Migdigit IT Solution • Business Management Platform
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-3 bg-amber-500/20 border border-amber-400/30 rounded-full text-[10px] font-bold text-amber-300 uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'ar' ? 'منطقة آمنة ومحمية' : 'Restricted Admin Portal'}</span>
          </div>
        </div>

        {/* LOGIN FORM BODY */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* EMAIL FIELD */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              {language === 'ar' ? 'البريد الإلكتروني للإدارة' : 'Admin Email Address'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@artwoolcarpet.ae"
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-2xl text-xs font-semibold text-stone-900 outline-none focus:border-amber-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* PASSWORD FIELD */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              {language === 'ar' ? 'كلمة المرور' : 'Secret Password'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Key className="w-4 h-4" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-2xl text-xs font-semibold text-stone-900 outline-none focus:border-amber-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* ROLE SELECTOR */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              {language === 'ar' ? 'صلاحيات الحساب' : 'Assign Role Permission'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Building className="w-4 h-4" />
              </div>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-2xl text-xs font-bold text-stone-800 outline-none focus:border-amber-600 cursor-pointer"
              >
                <option value="Super Admin">Super Admin (Migdigit IT)</option>
                <option value="Manager">General Manager</option>
                <option value="Warehouse Staff">Warehouse & Stock Staff</option>
                <option value="Sales Staff">Sales & Concierge Representative</option>
                <option value="Accountant">ERP Accountant (VAT Tax Invoice)</option>
              </select>
            </div>
          </div>

          {/* QUICK DEMO CREDENTIALS BUTTON */}
          <button
            type="button"
            onClick={handleQuickDemoFill}
            className="w-full py-2 px-3 bg-amber-50 hover:bg-amber-100/80 text-amber-900 border border-amber-200/80 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>{language === 'ar' ? 'تعبئة بيانات التجربة العرضية' : 'Auto-Fill Demo ERP Credentials'}</span>
          </button>

          {/* SUBMIT ACTION BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>{language === 'ar' ? 'جاري التحقق...' : 'Authenticating ERP Access...'}</span>
              </span>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{language === 'ar' ? 'دخول لوحة التحكم' : 'Login to Admin Panel'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </>
            )}
          </button>
        </form>

        {/* FOOTER CERTIFICATION */}
        <div className="bg-stone-100 border-t border-stone-200 px-6 py-3 text-center text-[10px] text-stone-500 font-medium">
          Art Wool Carpet LLC • Secure 256-Bit Encrypted Admin Control Portal
        </div>
      </div>
    </div>
  );
};
