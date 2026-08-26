import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Save, 
  Plus, 
  Trash2, 
  Edit3, 
  ArrowUp, 
  ArrowDown, 
  Upload, 
  RefreshCw, 
  Check, 
  AlertCircle, 
  Activity, 
  Users, 
  Image as ImageIcon, 
  FileText, 
  Phone, 
  HeartHandshake, 
  ShieldCheck, 
  Inbox, 
  LogOut,
  Sparkles,
  Eye,
  HelpCircle
} from 'lucide-react';
import { 
  NGOData, 
  HomePageContent, 
  ActivityPost, 
  Doctor, 
  GalleryItem, 
  AboutContent, 
  ContactInfo, 
  DonationDetails,
  ImpactMetric,
  Milestone
} from '../types';
import { api } from '../services/api';

interface AdminPageProps {
  data: NGOData;
  onDataUpdated: (newData: NGOData) => void;
  onExitAdmin: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ data, onDataUpdated, onExitAdmin }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'home' | 'activities' | 'doctors' | 'gallery' | 'about' | 'contact' | 'donation' | 'inquiries' | 'pledges'
  >('home');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Form states for edits
  const [homeForm, setHomeForm] = useState<HomePageContent>(data.home);
  const [aboutForm, setAboutForm] = useState<AboutContent>(data.about);
  const [contactForm, setContactForm] = useState<ContactInfo>(data.contact);
  const [donationForm, setDonationForm] = useState<DonationDetails>(data.donation);

  // Activity Modal State
  const [editingActivity, setEditingActivity] = useState<ActivityPost | null>(null);
  const [isNewActivityModal, setIsNewActivityModal] = useState(false);
  const [activityForm, setActivityForm] = useState<Partial<ActivityPost>>({
    title: '',
    category: 'Factor Distribution',
    date: new Date().toISOString().split('T')[0],
    summary: '',
    content: '',
    imageUrl: '',
    location: 'Buddha Hospital, Gorakhpur',
    author: 'Anju Verma',
    featured: false,
  });

  // Doctor Modal State
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [isNewDoctorModal, setIsNewDoctorModal] = useState(false);
  const [doctorForm, setDoctorForm] = useState<Partial<Doctor>>({
    name: '',
    designation: '',
    hospital: 'Buddha Hospital, Gorakhpur',
    specialization: '',
    experience: '10+ Years Experience',
    priority: data.doctors.length + 1,
    photoUrl: '',
    contactInfo: '+91 94152 11456',
    availability: 'Mon - Sat (10:00 AM - 2:00 PM)',
    bio: '',
    badges: ['Advisory Board'],
  });

  // Gallery Modal State
  const [isNewGalleryModal, setIsNewGalleryModal] = useState(false);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({
    type: 'photo',
    title: '',
    category: 'Factor Distribution',
    url: '',
    thumbnailUrl: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 2024 or gkp2024 or admin
    if (pinInput === '2024' || pinInput === 'gkp2024' || pinInput === 'admin') {
      setIsAuthenticated(true);
      setPinError(false);
      showToast('Welcome to Hemophilia Society Gorakhpur CMS Dashboard');
    } else {
      setPinError(true);
    }
  };

  // 1. Home Content Save
  const handleSaveHome = async () => {
    const updated = await api.updateHome(homeForm);
    onDataUpdated(updated);
    showToast('Home page banner and impact metrics updated successfully!');
  };

  // 2. Activity CRUD
  const handleSaveActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityForm.title || !activityForm.summary) return;

    if (editingActivity) {
      const updated = await api.updateActivity(editingActivity.id, activityForm);
      onDataUpdated(updated);
      showToast('Activity post updated successfully!');
    } else {
      const updated = await api.addActivity(activityForm as any);
      onDataUpdated(updated);
      showToast('New activity post published successfully!');
    }
    setEditingActivity(null);
    setIsNewActivityModal(false);
  };

  const handleDeleteActivity = async (id: string) => {
    if (confirm('Are you sure you want to delete this activity update?')) {
      const updated = await api.deleteActivity(id);
      onDataUpdated(updated);
      showToast('Activity post deleted.');
    }
  };

  // 3. Doctor CRUD & Re-ordering
  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorForm.name || !doctorForm.designation) return;

    if (editingDoctor) {
      const updated = await api.updateDoctor(editingDoctor.id, doctorForm);
      onDataUpdated(updated);
      showToast('Doctor profile updated successfully!');
    } else {
      const updated = await api.addDoctor(doctorForm as any);
      onDataUpdated(updated);
      showToast('New doctor added to medical panel!');
    }
    setEditingDoctor(null);
    setIsNewDoctorModal(false);
  };

  const handleDeleteDoctor = async (id: string) => {
    if (confirm('Are you sure you want to remove this doctor from the directory?')) {
      const updated = await api.deleteDoctor(id);
      onDataUpdated(updated);
      showToast('Doctor removed.');
    }
  };

  const handleMoveDoctor = async (currentIndex: number, direction: 'up' | 'down') => {
    const sorted = [...data.doctors].sort((a, b) => a.priority - b.priority);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const currentDoc = sorted[currentIndex];
    const targetDoc = sorted[targetIndex];

    // Swap in array
    sorted[currentIndex] = targetDoc;
    sorted[targetIndex] = currentDoc;

    const orderedIds = sorted.map((d) => d.id);
    const updated = await api.reorderDoctors(orderedIds);
    onDataUpdated(updated);
    showToast(`Doctor priority updated. ${currentDoc.name} moved ${direction}.`);
  };

  // Image Upload helper (converts uploaded file to base64 data URL)
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (dataUrl: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          callback(reader.result);
          showToast('Image file loaded successfully!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // 4. Gallery CRUD
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.url) return;

    const updated = await api.addGalleryItem(galleryForm as any);
    onDataUpdated(updated);
    showToast('New media item added to gallery!');
    setIsNewGalleryModal(false);
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm('Are you sure you want to delete this media item?')) {
      const updated = await api.deleteGalleryItem(id);
      onDataUpdated(updated);
      showToast('Media item deleted.');
    }
  };

  // 5. About & Contact & Donation
  const handleSaveAbout = async () => {
    const updated = await api.updateAbout(aboutForm);
    onDataUpdated(updated);
    showToast('About Us & 7-Year History saved successfully!');
  };

  const handleSaveContact = async () => {
    const updated = await api.updateContact(contactForm);
    onDataUpdated(updated);
    showToast('Contact info & 24/7 Helpline saved successfully!');
  };

  const handleSaveDonation = async () => {
    const updated = await api.updateDonation(donationForm);
    onDataUpdated(updated);
    showToast('Donation details, UPI ID & Bank Account saved successfully!');
  };

  // Reset to default
  const handleResetData = async () => {
    if (confirm('Reset all CMS content and records back to standard Gorakhpur Chapter defaults?')) {
      const reset = await api.resetData();
      onDataUpdated(reset);
      setHomeForm(reset.home);
      setAboutForm(reset.about);
      setContactForm(reset.contact);
      setDonationForm(reset.donation);
      showToast('Data reset to default Gorakhpur Chapter records.');
    }
  };

  // ----------------------------------------------------
  // PIN LOGIN SCREEN
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-3xl p-8 max-w-md w-full border border-slate-700 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-rose-600/20 text-rose-500 border border-rose-500/30 flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block">
              Administrative Gateway
            </span>
            <h2 className="text-2xl font-black text-white mt-1">
              CMS Dashboard Login
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Hemophilia Society Gorakhpur Chapter Management
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 text-left">
                Enter Admin PIN / Password
              </label>
              <input
                type="password"
                placeholder="Enter PIN (e.g. 2024 or gkp2024)"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-center font-mono font-bold text-white text-lg tracking-widest focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
              />
              {pinError && (
                <p className="text-xs font-bold text-rose-400 mt-1.5 flex items-center justify-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Invalid PIN. Try "2024" or "gkp2024"</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="pt-4 border-t border-slate-700/80">
            <button
              onClick={() => {
                setIsAuthenticated(true);
                showToast('Logged in via Instant Demo Access');
              }}
              className="text-xs text-slate-400 hover:text-rose-300 font-semibold underline underline-offset-2"
            >
              Instant 1-Click Demo Login (PIN: 2024)
            </button>
          </div>

          <button
            onClick={onExitAdmin}
            className="text-xs text-slate-500 hover:text-slate-300 font-medium block mx-auto"
          >
            ← Return to Public Website
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // LOGGED-IN ADMIN CMS INTERFACE
  // ----------------------------------------------------
  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl border border-rose-500/50 flex items-center gap-2 animate-in slide-in-from-top-3">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
      <div className="bg-slate-900 text-white sticky top-0 z-30 border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-600 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-extrabold text-white text-sm sm:text-base leading-tight">
                  Gorakhpur Chapter CMS
                </h1>
                <p className="text-[11px] text-rose-400 font-semibold">
                  Administrator: Smt. Anju Verma (Session Active)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={onExitAdmin}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">View Live Website</span>
              </button>

              <button
                onClick={() => setIsAuthenticated(false)}
                className="bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-rose-500/30 transition-all flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* CMS Module Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 no-scrollbar text-xs font-bold">
            {[
              { id: 'home', label: '1. Home Banner & Stats', icon: Activity },
              { id: 'activities', label: '2. Daily Updates Feed', icon: FileText },
              { id: 'doctors', label: '3. Doctors & Ranking', icon: Users },
              { id: 'gallery', label: '4. Gallery Media', icon: ImageIcon },
              { id: 'about', label: '5. About & 7-Yr Story', icon: Sparkles },
              { id: 'contact', label: '6. Contact & Helpline', icon: Phone },
              { id: 'donation', label: '7. Donation & UPI Setup', icon: HeartHandshake },
              { id: 'inquiries', label: `8. Inquiries (${data.inquiries?.length || 0})`, icon: Inbox },
              { id: 'pledges', label: `9. Pledges (${data.pledges?.length || 0})`, icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-rose-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main CMS Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* ==================================================== */}
        {/* TAB 1: HOME BANNER & IMPACT METRICS */}
        {/* ==================================================== */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Home Page Hero Banner & Problem Statement</h2>
                  <p className="text-xs text-slate-500">Edit headline, emotion appeal text, emergency badge, and problem copy.</p>
                </div>
                <button
                  onClick={handleSaveHome}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2 self-start sm:self-auto"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Home Changes</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hero Badge Text</label>
                  <input
                    type="text"
                    value={homeForm.heroBadge}
                    onChange={(e) => setHomeForm({ ...homeForm, heroBadge: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Main Hero Headline *</label>
                  <input
                    type="text"
                    value={homeForm.heroTitle}
                    onChange={(e) => setHomeForm({ ...homeForm, heroTitle: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hero Subtitle & Emotional Appeal</label>
                  <textarea
                    rows={3}
                    value={homeForm.heroSubtitle}
                    onChange={(e) => setHomeForm({ ...homeForm, heroSubtitle: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Donation Button CTA Text</label>
                  <input
                    type="text"
                    value={homeForm.heroCtaText}
                    onChange={(e) => setHomeForm({ ...homeForm, heroCtaText: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Emergency Bleed Line Number</label>
                  <input
                    type="text"
                    value={homeForm.emergencyNumber}
                    onChange={(e) => setHomeForm({ ...homeForm, emergencyNumber: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-rose-700"
                  />
                </div>
              </div>

              {/* Problem Section */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">Problem Statement (Eastern UP Crisis)</h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Problem Headline</label>
                  <input
                    type="text"
                    value={homeForm.problemHeadline}
                    onChange={(e) => setHomeForm({ ...homeForm, problemHeadline: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Problem Description</label>
                  <textarea
                    rows={4}
                    value={homeForm.problemDescription}
                    onChange={(e) => setHomeForm({ ...homeForm, problemDescription: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  ></textarea>
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">7-Year Impact Metrics</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {homeForm.impactMetrics.map((metric, idx) => (
                    <div key={metric.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-rose-700">Metric #{idx + 1}</span>
                        <input
                          type="text"
                          value={metric.value}
                          onChange={(e) => {
                            const updated = [...homeForm.impactMetrics];
                            updated[idx].value = e.target.value;
                            setHomeForm({ ...homeForm, impactMetrics: updated });
                          }}
                          className="w-24 px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg font-black text-slate-900 text-center"
                          placeholder="e.g. 350+"
                        />
                      </div>
                      <input
                        type="text"
                        value={metric.label}
                        onChange={(e) => {
                          const updated = [...homeForm.impactMetrics];
                          updated[idx].label = e.target.value;
                          setHomeForm({ ...homeForm, impactMetrics: updated });
                        }}
                        className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg font-bold"
                        placeholder="Label"
                      />
                      <input
                        type="text"
                        value={metric.description}
                        onChange={(e) => {
                          const updated = [...homeForm.impactMetrics];
                          updated[idx].description = e.target.value;
                          setHomeForm({ ...homeForm, impactMetrics: updated });
                        }}
                        className="w-full px-2 py-1 text-[11px] bg-white border border-slate-200 rounded-lg text-slate-500"
                        placeholder="Description"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSaveHome}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Home Settings</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 2: DAILY ACTIVITIES / FIELD OPERATIONS */}
        {/* ==================================================== */}
        {activeTab === 'activities' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Daily Updates & Activity Feed</h2>
                  <p className="text-xs text-slate-500">Post day-to-day camp updates, emergency factor saves, and workshops.</p>
                </div>
                <button
                  onClick={() => {
                    setEditingActivity(null);
                    setActivityForm({
                      title: '',
                      category: 'Factor Distribution',
                      date: new Date().toISOString().split('T')[0],
                      summary: '',
                      content: '',
                      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
                      location: 'Buddha Hospital, Gorakhpur',
                      author: 'Anju Verma',
                      featured: false,
                    });
                    setIsNewActivityModal(true);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Activity Post</span>
                </button>
              </div>

              {/* Activities Table / Cards */}
              <div className="space-y-3">
                {data.activities.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.imageUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                        alt={item.title}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 uppercase">
                            {item.category}
                          </span>
                          <span className="text-[11px] text-slate-400 font-semibold">{item.date}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">{item.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-1">{item.summary}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => {
                          setEditingActivity(item);
                          setActivityForm(item);
                          setIsNewActivityModal(true);
                        }}
                        className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200 text-xs font-semibold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteActivity(item.id)}
                        className="p-2 bg-white hover:bg-rose-50 text-rose-600 rounded-lg border border-slate-200 text-xs font-semibold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Modal */}
            {isNewActivityModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
                <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-6">
                  <h3 className="text-lg font-black text-slate-900">
                    {editingActivity ? 'Edit Activity Post' : 'Create New Activity Post'}
                  </h3>

                  <form onSubmit={handleSaveActivity} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Post Title *</label>
                      <input
                        type="text"
                        required
                        value={activityForm.title}
                        onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                        placeholder="e.g. Monthly Factor Distribution Camp at Chapter Office"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Category</label>
                        <select
                          value={activityForm.category}
                          onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value as any })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="Factor Distribution">Factor Distribution</option>
                          <option value="Emergency Bleed Support">Emergency Bleed Support</option>
                          <option value="Physiotherapy Workshop">Physiotherapy Workshop</option>
                          <option value="World Hemophilia Day">World Hemophilia Day</option>
                          <option value="Awareness Camp">Awareness Camp</option>
                          <option value="General Update">General Update</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Date</label>
                        <input
                          type="date"
                          value={activityForm.date}
                          onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Location / Venue</label>
                        <input
                          type="text"
                          value={activityForm.location}
                          onChange={(e) => setActivityForm({ ...activityForm, location: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="e.g. Buddha Hospital Triage, Gorakhpur"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Author / Lead</label>
                        <input
                          type="text"
                          value={activityForm.author}
                          onChange={(e) => setActivityForm({ ...activityForm, author: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="e.g. Anju Verma"
                        />
                      </div>
                    </div>

                    {/* Image URL & File Upload */}
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Photo (Upload File or Paste Image URL)</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={activityForm.imageUrl}
                          onChange={(e) => setActivityForm({ ...activityForm, imageUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700"
                          placeholder="https://..."
                        />
                        <label className="cursor-pointer bg-slate-900 text-white font-bold px-3 py-2 rounded-xl shrink-0 flex items-center gap-1 hover:bg-slate-800">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageFileUpload(e, (url) => setActivityForm({ ...activityForm, imageUrl: url }))}
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Summary (Short teaser)</label>
                      <input
                        type="text"
                        required
                        value={activityForm.summary}
                        onChange={(e) => setActivityForm({ ...activityForm, summary: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        placeholder="Brief summary of factor units, patients or outcome..."
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Full Story Content</label>
                      <textarea
                        rows={4}
                        value={activityForm.content}
                        onChange={(e) => setActivityForm({ ...activityForm, content: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                        placeholder="Full clinical details, patient quote, and donor appreciation..."
                      ></textarea>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsNewActivityModal(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold"
                      >
                        Save Activity Post
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 3: DOCTORS & MEDICAL ADVISORS (WITH PRIORITY REORDERING) */}
        {/* ==================================================== */}
        {activeTab === 'doctors' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Doctors & Medical Advisory Board</h2>
                  <p className="text-xs text-slate-500">
                    Add doctors, upload real photos, and use <strong className="text-rose-600">Move Up / Move Down</strong> to configure exact display priority.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingDoctor(null);
                    setDoctorForm({
                      name: '',
                      designation: '',
                      hospital: 'Buddha Hospital, Gorakhpur',
                      specialization: '',
                      experience: '15+ Years Experience',
                      priority: data.doctors.length + 1,
                      photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
                      contactInfo: '+91 94152 11456',
                      availability: 'Daily (10:00 AM - 2:00 PM)',
                      bio: '',
                      badges: ['Medical Board'],
                    });
                    setIsNewDoctorModal(true);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Doctor</span>
                </button>
              </div>

              {/* Re-orderable Doctor List */}
              <div className="space-y-3">
                {[...data.doctors]
                  .sort((a, b) => a.priority - b.priority)
                  .map((doc, idx, arr) => (
                    <div
                      key={doc.id}
                      className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-rose-200 transition-all"
                    >
                      {/* Priority Tag & Info */}
                      <div className="flex items-center gap-3.5">
                        <div className="flex flex-col items-center justify-center bg-slate-900 text-white rounded-xl px-2.5 py-1.5 shrink-0">
                          <span className="text-[10px] uppercase font-bold text-slate-400">Rank</span>
                          <span className="text-sm font-black text-rose-400">#{doc.priority || idx + 1}</span>
                        </div>

                        <img
                          src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'}
                          alt={doc.name}
                          className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                        />

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-slate-900 text-sm">{doc.name}</h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                              {doc.hospital}
                            </span>
                          </div>
                          <p className="text-xs text-rose-700 font-semibold">{doc.designation}</p>
                          <p className="text-[11px] text-slate-500">{doc.specialization} • {doc.availability}</p>
                        </div>
                      </div>

                      {/* Action controls: Move Up, Move Down, Edit, Delete */}
                      <div className="flex items-center gap-1.5 self-end md:self-center">
                        <button
                          disabled={idx === 0}
                          onClick={() => handleMoveDoctor(idx, 'up')}
                          title="Move Priority Up (Appear Earlier)"
                          className={`p-2 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                            idx === 0
                              ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                          <span className="hidden lg:inline">Up</span>
                        </button>

                        <button
                          disabled={idx === arr.length - 1}
                          onClick={() => handleMoveDoctor(idx, 'down')}
                          title="Move Priority Down (Appear Later)"
                          className={`p-2 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                            idx === arr.length - 1
                              ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                          <span className="hidden lg:inline">Down</span>
                        </button>

                        <button
                          onClick={() => {
                            setEditingDoctor(doc);
                            setDoctorForm(doc);
                            setIsNewDoctorModal(true);
                          }}
                          className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200 text-xs font-semibold flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleDeleteDoctor(doc.id)}
                          className="p-2 bg-white hover:bg-rose-50 text-rose-600 rounded-lg border border-slate-200 text-xs font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Doctor Modal */}
            {isNewDoctorModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
                <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-6">
                  <h3 className="text-lg font-black text-slate-900">
                    {editingDoctor ? 'Edit Doctor Profile' : 'Add New Doctor to Advisory Panel'}
                  </h3>

                  <form onSubmit={handleSaveDoctor} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Doctor Full Name *</label>
                      <input
                        type="text"
                        required
                        value={doctorForm.name}
                        onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                        placeholder="e.g. Dr. S. K. Srivastava"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Hospital / Medical College *</label>
                        <input
                          type="text"
                          required
                          value={doctorForm.hospital}
                          onChange={(e) => setDoctorForm({ ...doctorForm, hospital: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                          placeholder="e.g. Buddha Hospital, Gorakhpur"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Display Priority (Rank)</label>
                        <input
                          type="number"
                          value={doctorForm.priority}
                          onChange={(e) => setDoctorForm({ ...doctorForm, priority: parseInt(e.target.value) || 1 })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-rose-700"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Designation / Role</label>
                        <input
                          type="text"
                          required
                          value={doctorForm.designation}
                          onChange={(e) => setDoctorForm({ ...doctorForm, designation: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="e.g. Chief Medical Advisor & Consultant"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Specialization</label>
                        <input
                          type="text"
                          value={doctorForm.specialization}
                          onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="e.g. Hematology & Coagulation"
                        />
                      </div>
                    </div>

                    {/* Doctor Photo Upload */}
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Doctor Photo (Upload Real Photo or URL)</label>
                      <div className="flex gap-2 items-center">
                        {doctorForm.photoUrl && (
                          <img
                            src={doctorForm.photoUrl}
                            alt="Preview"
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                          />
                        )}
                        <input
                          type="text"
                          value={doctorForm.photoUrl}
                          onChange={(e) => setDoctorForm({ ...doctorForm, photoUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="https://..."
                        />
                        <label className="cursor-pointer bg-slate-900 text-white font-bold px-3 py-2 rounded-xl shrink-0 flex items-center gap-1 hover:bg-slate-800">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageFileUpload(e, (url) => setDoctorForm({ ...doctorForm, photoUrl: url }))}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">OPD Availability / Schedule</label>
                        <input
                          type="text"
                          value={doctorForm.availability}
                          onChange={(e) => setDoctorForm({ ...doctorForm, availability: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder="e.g. Mon, Wed, Fri (11 AM - 3 PM)"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Contact / Consultation Line</label>
                        <input
                          type="text"
                          value={doctorForm.contactInfo}
                          onChange={(e) => setDoctorForm({ ...doctorForm, contactInfo: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Doctor Biography & Clinical Focus</label>
                      <textarea
                        rows={3}
                        value={doctorForm.bio}
                        onChange={(e) => setDoctorForm({ ...doctorForm, bio: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                        placeholder="Brief bio describing their contributions to Hemophilia care in Gorakhpur..."
                      ></textarea>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsNewDoctorModal(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold"
                      >
                        Save Doctor Profile
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 4: GALLERY MANAGEMENT */}
        {/* ==================================================== */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Gallery Media Management</h2>
                  <p className="text-xs text-slate-500">Upload photos or add YouTube video embeds from camps & rallies.</p>
                </div>
                <button
                  onClick={() => {
                    setGalleryForm({
                      type: 'photo',
                      title: '',
                      category: 'Factor Distribution',
                      url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
                      date: new Date().toISOString().split('T')[0],
                      description: '',
                    });
                    setIsNewGalleryModal(true);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Photo / Video</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 relative group"
                  >
                    <div className="aspect-16/10 rounded-xl overflow-hidden bg-slate-200 relative">
                      <img
                        src={item.type === 'video' ? item.thumbnailUrl || item.url : item.url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                        {item.type} • {item.category}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-xs line-clamp-1">{item.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                      <span className="text-[10px] text-slate-400">{item.date}</span>
                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="text-rose-600 hover:text-rose-800 text-xs font-semibold flex items-center gap-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Modal */}
            {isNewGalleryModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
                <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-6">
                  <h3 className="text-lg font-black text-slate-900">Add New Media to Gallery</h3>

                  <form onSubmit={handleSaveGallery} className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Media Type</label>
                        <select
                          value={galleryForm.type}
                          onChange={(e) => setGalleryForm({ ...galleryForm, type: e.target.value as any })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        >
                          <option value="photo">Photo Image</option>
                          <option value="video">YouTube Video Link</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-1">Category</label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                        >
                          <option value="Factor Distribution">Factor Distribution</option>
                          <option value="Camps & Workshops">Camps & Workshops</option>
                          <option value="Celebrations">Celebrations</option>
                          <option value="Patient Smiles">Patient Smiles</option>
                          <option value="Clinical Sessions">Clinical Sessions</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Title *</label>
                      <input
                        type="text"
                        required
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                        placeholder="e.g. World Hemophilia Day Rally at Gorakhpur"
                      />
                    </div>

                    {/* Photo / Video URL & Upload */}
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">
                        {galleryForm.type === 'video' ? 'YouTube Watch / Embed URL *' : 'Photo Image (Upload or URL) *'}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={galleryForm.url}
                          onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                          placeholder={galleryForm.type === 'video' ? 'https://www.youtube.com/watch?v=...' : 'https://...'}
                        />
                        {galleryForm.type === 'photo' && (
                          <label className="cursor-pointer bg-slate-900 text-white font-bold px-3 py-2 rounded-xl shrink-0 flex items-center gap-1 hover:bg-slate-800">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageFileUpload(e, (url) => setGalleryForm({ ...galleryForm, url }))}
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={galleryForm.description}
                        onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                        placeholder="Details of the camp or clinical session..."
                      ></textarea>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setIsNewGalleryModal(false)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold"
                      >
                        Add to Gallery
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 5: ABOUT US & 7-YEAR STORY */}
        {/* ==================================================== */}
        {activeTab === 'about' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">About Us, 7-Year History & Legal Info</h2>
                  <p className="text-xs text-slate-500">Edit founder message, mission, vision, and tax exemption certificates.</p>
                </div>
                <button
                  onClick={handleSaveAbout}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save About Content</span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Founding Story</label>
                  <textarea
                    rows={4}
                    value={aboutForm.story}
                    onChange={(e) => setAboutForm({ ...aboutForm, story: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">7-Year Journey Summary</label>
                  <textarea
                    rows={3}
                    value={aboutForm.history7Years}
                    onChange={(e) => setAboutForm({ ...aboutForm, history7Years: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Mission Statement</label>
                    <textarea
                      rows={3}
                      value={aboutForm.mission}
                      onChange={(e) => setAboutForm({ ...aboutForm, mission: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Vision Statement</label>
                    <textarea
                      rows={3}
                      value={aboutForm.vision}
                      onChange={(e) => setAboutForm({ ...aboutForm, vision: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    ></textarea>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Society Reg. Number</label>
                    <input
                      type="text"
                      value={aboutForm.registrationNumber}
                      onChange={(e) => setAboutForm({ ...aboutForm, registrationNumber: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">PAN Number</label>
                    <input
                      type="text"
                      value={aboutForm.panNumber}
                      onChange={(e) => setAboutForm({ ...aboutForm, panNumber: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">80G Tax Exemption Ref</label>
                    <input
                      type="text"
                      value={aboutForm.taxExemption80G}
                      onChange={(e) => setAboutForm({ ...aboutForm, taxExemption80G: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Registered Address</label>
                  <input
                    type="text"
                    value={aboutForm.registeredAddress}
                    onChange={(e) => setAboutForm({ ...aboutForm, registeredAddress: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSaveAbout}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save About Content</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 6: CONTACT & HELPLINE SETTINGS */}
        {/* ==================================================== */}
        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Contact, Helplines & Office Address</h2>
                  <p className="text-xs text-slate-500">Update phone numbers, WhatsApp, office location, and Google Maps embed.</p>
                </div>
                <button
                  onClick={handleSaveContact}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Contact Details</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">24x7 Emergency Helpline *</label>
                  <input
                    type="text"
                    value={contactForm.emergencyHelpline}
                    onChange={(e) => setContactForm({ ...contactForm, emergencyHelpline: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-rose-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp Chat Number (Digits only)</label>
                  <input
                    type="text"
                    value={contactForm.whatsappNumber}
                    onChange={(e) => setContactForm({ ...contactForm, whatsappNumber: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-emerald-700"
                    placeholder="919415211456"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Official Email Address</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Office Working Hours</label>
                  <input
                    type="text"
                    value={contactForm.workingHours}
                    onChange={(e) => setContactForm({ ...contactForm, workingHours: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Office Street Address</label>
                  <input
                    type="text"
                    value={contactForm.officeAddress}
                    onChange={(e) => setContactForm({ ...contactForm, officeAddress: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Landmark (Near Buddha Hospital)</label>
                  <input
                    type="text"
                    value={contactForm.landmark}
                    onChange={(e) => setContactForm({ ...contactForm, landmark: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">City, State & Pincode</label>
                  <input
                    type="text"
                    value={contactForm.cityStateZip}
                    onChange={(e) => setContactForm({ ...contactForm, cityStateZip: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSaveContact}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Contact Details</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 7: DONATION & BANK ACCOUNT CONFIG */}
        {/* ==================================================== */}
        {activeTab === 'donation' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Donation Gateway & Bank Credentials</h2>
                  <p className="text-xs text-slate-500">Configure UPI ID for dynamic QR generation, IFSC Code, Account Number, and 80G text.</p>
                </div>
                <button
                  onClick={handleSaveDonation}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Bank & UPI Setup</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Official UPI VPA (For Dynamic QR Code) *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.upiId}
                    onChange={(e) => setDonationForm({ ...donationForm, upiId: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-rose-700"
                    placeholder="e.g. hemophiliagkp@sbi"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Account Holder Name *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.accountName}
                    onChange={(e) => setDonationForm({ ...donationForm, accountName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bank Account Number *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.accountNumber}
                    onChange={(e) => setDonationForm({ ...donationForm, accountNumber: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-extrabold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bank IFSC Code *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.ifscCode}
                    onChange={(e) => setDonationForm({ ...donationForm, ifscCode: e.target.value.toUpperCase() })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-rose-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={donationForm.bankName}
                    onChange={(e) => setDonationForm({ ...donationForm, bankName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Branch Name</label>
                  <input
                    type="text"
                    value={donationForm.branchName}
                    onChange={(e) => setDonationForm({ ...donationForm, branchName: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Section 80G Tax Exemption Notice Text</label>
                  <textarea
                    rows={3}
                    value={donationForm.taxBenefitNotice}
                    onChange={(e) => setDonationForm({ ...donationForm, taxBenefitNotice: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  ></textarea>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSaveDonation}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Bank & UPI Settings</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 8: INQUIRIES & EMERGENCY BLEED REQUESTS */}
        {/* ==================================================== */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Received Inquiries & Emergency Factor Requests</h2>
                  <p className="text-xs text-slate-500">Live submissions from patients, donors, and volunteers.</p>
                </div>
                <span className="bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Total: {data.inquiries?.length || 0}
                </span>
              </div>

              <div className="space-y-3">
                {(!data.inquiries || data.inquiries.length === 0) ? (
                  <div className="text-center py-12 text-xs text-slate-400">
                    No inquiries received yet.
                  </div>
                ) : (
                  data.inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                              inq.type === 'Emergency Factor Request'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {inq.type}
                          </span>
                          <span className="font-extrabold text-slate-900 text-sm">{inq.name}</span>
                          <span className="text-xs font-mono font-bold text-slate-600">{inq.phone}</span>
                        </div>
                        <span className="text-[11px] text-slate-400">{inq.createdAt}</span>
                      </div>

                      <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200/80 leading-relaxed">
                        {inq.message}
                      </p>

                      {(inq.patientAge || inq.factorType) && (
                        <div className="text-[11px] text-slate-500 flex gap-3">
                          {inq.patientAge && <span>Age: <strong>{inq.patientAge}</strong></span>}
                          {inq.factorType && <span>Diagnosis: <strong>{inq.factorType}</strong></span>}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 9: DONATION PLEDGES & 80G CLAIMS */}
        {/* ==================================================== */}
        {activeTab === 'pledges' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Donation Pledges & 80G Tax Receipt Ledger</h2>
                  <p className="text-xs text-slate-500">Verify donor transaction reference numbers, PAN details, and issue e-Receipts.</p>
                </div>
                <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                  Pledges: {data.pledges?.length || 0}
                </span>
              </div>

              <div className="space-y-3">
                {(!data.pledges || data.pledges.length === 0) ? (
                  <div className="text-center py-12 text-xs text-slate-400">
                    No donor pledges recorded yet.
                  </div>
                ) : (
                  data.pledges.map((plg) => (
                    <div
                      key={plg.id}
                      className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-slate-900">₹{plg.amount.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">
                            {plg.paymentMode}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">Ref: {plg.transactionRef}</span>
                        </div>
                        <p className="text-xs font-bold text-slate-800 mt-1">
                          {plg.donorName} • {plg.phone} {plg.email ? `• ${plg.email}` : ''}
                        </p>
                        {plg.panNumber && (
                          <p className="text-[11px] font-mono text-emerald-700 mt-0.5">
                            PAN for 80G: <strong>{plg.panNumber}</strong> {plg.address ? `(${plg.address})` : ''}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                          ✓ Verified
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Global Reset Option */}
        <div className="pt-8 border-t border-slate-300/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Hemophilia Society Gorakhpur Chapter • Database Synced Locally & via Express REST API</p>
          <button
            onClick={handleResetData}
            className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Default Chapter Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
