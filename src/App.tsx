import React, { useState, useEffect } from 'react';
import { NGOData } from './types';
import { initialNGOData } from './data/initialData';
import { api } from './services/api';

// Core UI Components
import { EmergencyBanner } from './components/EmergencyBanner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { FloatingActions } from './components/FloatingActions';
import { UpiQrModal } from './components/UpiQrModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AwarenessPage } from './pages/AwarenessPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const getInitialPage = (): string => {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  if (path === '/admin') return 'admin';
  return 'home';
};

export default function App() {
  const [data, setData] = useState<NGOData>(initialNGOData);
  const [currentPage, setCurrentPage] = useState<string>(getInitialPage);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [donateModalOpen, setDonateModalOpen] = useState<boolean>(false);
  const [initialDonationAmount, setInitialDonationAmount] = useState<number>(3000);

  // Sync browser back/forward navigation for /admin route
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      setCurrentPage(path === '/admin' ? 'admin' : 'home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Load latest NGO data from API/server
  useEffect(() => {
    async function loadData() {
      try {
        const fetched = await api.getData();
        if (fetched) {
          setData(fetched);
        }
      } catch (err) {
        console.warn('Using local fallback data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Handle page navigation + scroll to top
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    if (page === 'admin' && window.location.pathname !== '/admin') {
      window.history.pushState({}, '', '/admin');
    } else if (page !== 'admin' && window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDonateModal = (amount: number = 3000) => {
    setInitialDonationAmount(amount);
    setDonateModalOpen(true);
  };

  const handleDataUpdated = (newData: NGOData) => {
    setData(newData);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-rose-500 selection:text-white font-sans antialiased pb-24 md:pb-0">
      {/* 1. 24x7 Emergency Helplines Top Banner (Hide on admin) */}
      {currentPage !== 'admin' && (
        <EmergencyBanner
          emergencyNumber={data.home?.emergencyNumber || '+91 94152 11456'}
          onOpenDonate={() => handleOpenDonateModal(3000)}
        />
      )}

      {/* 2. Primary Navigation Header (Hide on admin) */}
      {currentPage !== 'admin' && (
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenDonate={() => handleOpenDonateModal(3000)}
        />
      )}

      {/* 3. Main Dynamic Content Switcher */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            data={data}
            onNavigate={handleNavigate}
            onOpenDonateModal={handleOpenDonateModal}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            about={data.about}
            onOpenDonate={() => handleOpenDonateModal(3000)}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'awareness' && (
          <AwarenessPage
            emergencyNumber={data.home?.emergencyNumber || '+91 94152 11456'}
            onOpenDonate={() => handleOpenDonateModal(3000)}
          />
        )}

        {currentPage === 'doctors' && (
          <DoctorsPage
            doctors={data.doctors}
            onOpenDonate={() => handleOpenDonateModal(3000)}
          />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage
            gallery={data.gallery}
            onOpenDonate={() => handleOpenDonateModal(3000)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            contact={data.contact}
            onOpenDonate={() => handleOpenDonateModal(3000)}
          />
        )}

        {currentPage === 'admin' && (
          <AdminPage
            data={data}
            onDataUpdated={handleDataUpdated}
            onExitAdmin={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* 4. Trustworthy NGO Footer (Hide on admin) */}
      {currentPage !== 'admin' && (
        <Footer
          contact={data.contact}
          about={data.about}
          onNavigate={handleNavigate}
          onOpenDonate={() => handleOpenDonateModal(3000)}
        />
      )}

      {/* 5. Mobile App-like Bottom Navigation Bar */}
      {currentPage !== 'admin' && (
        <MobileStickyBar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenDonate={() => handleOpenDonateModal(3000)}
        />
      )}

      {/* 6. Desktop & Tablet Floating WhatsApp & Quick Call Action Widget */}
      {currentPage !== 'admin' && (
        <FloatingActions
          whatsappNumber={data.contact?.whatsappNumber || '919415211456'}
          emergencyNumber={data.home?.emergencyNumber || '+91 94152 11456'}
        />
      )}

      {/* 7. UPI QR Code & Online Donation Pledge Modal */}
      <UpiQrModal
        isOpen={donateModalOpen}
        onClose={() => setDonateModalOpen(false)}
        donationDetails={data.donation}
        initialAmount={initialDonationAmount}
      />
    </div>
  );
}
