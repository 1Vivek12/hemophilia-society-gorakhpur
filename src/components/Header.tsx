import React, { useState } from 'react';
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
  ChevronRight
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
    { id: 'about', label: 'About Us (7 Yrs)', icon: Info },
    { id: 'awareness', label: 'Hemophilia Guide', icon: ShieldCheck },
    { id: 'doctors', label: 'Doctors & Partners', icon: Users },
    { id: 'gallery', label: 'Gallery & Media', icon: ImageIcon },
    { id: 'contact', label: 'Contact & Helpline', icon: Phone },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & NGO Title */}
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-600 to-red-700 flex items-center justify-center text-white shadow-md shadow-rose-600/20 group-hover:scale-105 transition-transform duration-200">
              <Heart className="w-6 h-6 fill-white text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 tracking-tight text-lg sm:text-xl leading-tight">
                  Hemophilia Society
                </span>
                <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Gorakhpur
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                <span>7 Yrs Registered NGO (Est. 2017)</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-rose-600 font-semibold">Buddha Hospital Partner</span>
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
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-rose-50 text-rose-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: Donate CTA + Admin Link */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNav('admin')}
              title="Admin CMS Login"
              className={`p-2 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-1 ${
                currentPage === 'admin'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>CMS Admin</span>
            </button>

            <button
              onClick={onOpenDonate}
              className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-rose-600/25 hover:shadow-lg hover:shadow-rose-600/30 transition-all transform active:scale-95 flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Factor</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenDonate}
              className="sm:hidden bg-rose-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Donate</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-rose-50 text-rose-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-md ${isActive ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNav('admin')}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50"
            >
              <Lock className="w-4 h-4" />
              <span>Admin Panel</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-rose-600 text-white text-sm font-bold shadow-sm"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
