import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Menu, 
  X, 
  Phone, 
  Activity, 
  Users, 
  Image as ImageIcon, 
  Info, 
  ShieldCheck, 
  Lock,
  ChevronRight,
  PhoneCall,
  MessageCircle,
  Building2
} from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenDonate: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenDonate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Activity },
    { id: 'about', label: 'About Us', icon: Info, tag: '7 Yrs' },
    { id: 'awareness', label: 'Hemophilia Guide', icon: ShieldCheck },
    { id: 'doctors', label: 'Doctors & Care', icon: Users },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'contact', label: 'Contact & Helpline', icon: Phone },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close mobile drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & NGO Title */}
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none min-w-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-rose-600 via-rose-500 to-red-600 flex items-center justify-center text-white shadow-md shadow-rose-600/30 group-hover:scale-105 group-hover:shadow-rose-600/40 transition-all duration-200 shrink-0 border border-white/20">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-display font-black text-slate-900 tracking-tight text-base sm:text-xl leading-tight truncate">
                  Hemophilia Society
                </span>
                <span className="bg-rose-50 text-rose-700 border border-rose-200/80 text-[10px] font-extrabold px-1.5 sm:px-2 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                  Gorakhpur
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 mt-0.5 truncate">
                <span className="hidden xs:inline">Registered NGO (Est. 2017)</span>
                <span className="xs:hidden">Est. 2017</span>
                <span className="w-1 h-1 rounded-full bg-slate-300 shrink-0"></span>
                <span className="text-rose-600 font-semibold truncate">Buddha Hospital Partner</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-150 flex items-center gap-1.5 relative ${
                    isActive
                      ? 'bg-rose-50 text-rose-700 shadow-xs ring-1 ring-rose-200/60 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.tag && (
                    <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.2 rounded">
                      {item.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions: Donate CTA + Admin Link (Desktop) */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => handleNav('admin')}
              title="Admin CMS Login"
              className={`p-2 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                currentPage === 'admin'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Admin CMS</span>
            </button>

            <button
              onClick={onOpenDonate}
              className="bg-gradient-to-r from-rose-600 via-rose-500 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md shadow-rose-600/30 hover:shadow-lg hover:shadow-rose-600/40 transition-all transform active:scale-95 flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Factor</span>
            </button>
          </div>

          {/* Mobile Menu Toggle & Mobile Donate */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={onOpenDonate}
              className="sm:hidden bg-gradient-to-r from-rose-600 to-red-600 text-white font-extrabold text-xs px-2.5 py-1.5 rounded-xl shadow-xs shadow-rose-600/30 flex items-center gap-1 active:scale-95 transition-transform"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Donate</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-900" />}
            </button>
          </div>
        </div>
      </div>

      {/* Modern Mobile Slide Drawer with Backdrop */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-[65px] bg-slate-950/40 backdrop-blur-xs z-30 animate-in fade-in duration-200 lg:hidden"
          />

          {/* Drawer Menu Container */}
          <div className="relative z-40 lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-2xl px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-4 duration-200 max-h-[calc(100vh-70px)] overflow-y-auto">
            {/* Chapter Quick Banner */}
            <div className="bg-gradient-to-r from-rose-50 to-red-50 p-3 rounded-2xl border border-rose-100/80 mb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                  Purvanchal Chapter
                </span>
                <p className="text-xs font-bold text-slate-900">
                  Affiliated with Buddha Hospital Gorakhpur
                </p>
              </div>
              <a 
                href="tel:+919415211456" 
                className="flex items-center gap-1 bg-rose-600 text-white px-2.5 py-1.5 rounded-xl text-xs font-extrabold shadow-xs shrink-0"
              >
                <PhoneCall className="w-3 h-3" />
                <span>Call</span>
              </a>
            </div>

            {/* Nav Links */}
            <div className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 font-bold shadow-xs'
                        : 'text-slate-700 hover:bg-slate-50 active:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl transition-colors ${isActive ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-slate-900">{item.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.tag && (
                        <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
                          {item.tag}
                        </span>
                      )}
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-rose-600' : 'text-slate-400'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions inside drawer */}
            <div className="pt-4 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleNav('admin')}
                className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 active:bg-slate-100"
              >
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>CMS Admin</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonate();
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white text-xs font-extrabold shadow-md shadow-rose-600/30 active:scale-95"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Donate Factor</span>
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
