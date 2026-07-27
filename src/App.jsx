import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import HospitalsDirectory from './pages/HospitalsDirectory';
import BookScreening from './pages/BookScreening';
import RiskCalculator from './pages/RiskCalculator';
import Gallery from './pages/Gallery';
import AdminDashboard from './pages/AdminDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import LanguageWelcomeModal from './components/LanguageWelcomeModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ShieldCheck, Activity } from 'lucide-react';

function AppContent() {
  const [activeTab, setActiveTabState] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['home', 'about', 'hospitals', 'gallery', 'book-screening', 'risk-calculator', 'admin', 'hospital-dashboard'];
    return validTabs.includes(hash) ? hash : 'home';
  });
  const [selectedHospitalId, setSelectedHospitalId] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const { user } = useAuth();
  const { t, language } = useLanguage();

  const handleTabChange = useCallback((newTab) => {
    setActiveTabState(newTab);
    if (window.location.hash !== `#${newTab}`) {
      window.history.pushState({ tab: newTab }, '', `#${newTab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActiveTabState(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLoginSuccess = (loggedInUser) => {
    if (loggedInUser.role === 'ADMIN') {
      handleTabChange('admin');
    } else if (loggedInUser.role === 'HOSPITAL') {
      handleTabChange('hospital-dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>
      {/* Welcome Language Selection Modal */}
      <LanguageWelcomeModal />

      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        openLoginModal={() => setLoginModalOpen(true)}
        openRegisterModal={() => setRegisterModalOpen(true)}
      />

      <main style={{ flex: 1 }}>


        {activeTab === 'home' && (
          <Home setActiveTab={handleTabChange} onSelectHospitalForBooking={(id) => { setSelectedHospitalId(id); handleTabChange('book-screening'); }} />
        )}

        {activeTab === 'about' && (
          <About setActiveTab={handleTabChange} />
        )}

        {activeTab === 'gallery' && (
          <Gallery />
        )}

        {activeTab === 'hospitals' && (
          <HospitalsDirectory
            setActiveTab={handleTabChange}
            onSelectHospitalForBooking={(id) => { setSelectedHospitalId(id); handleTabChange('book-screening'); }}
          />
        )}

        {activeTab === 'book-screening' && (
          <BookScreening selectedHospitalId={selectedHospitalId} />
        )}

        {activeTab === 'risk-calculator' && (
          <RiskCalculator setActiveTab={handleTabChange} />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard />
        )}

        {activeTab === 'hospital-dashboard' && (
          <HospitalDashboard />
        )}
      </main>

      <Footer
        setActiveTab={handleTabChange}
        openRegisterModal={() => setRegisterModalOpen(true)}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <RegisterModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}
