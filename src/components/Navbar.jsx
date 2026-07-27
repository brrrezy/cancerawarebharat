import React, { useState, useEffect } from 'react';
import { ShieldCheck, Globe, Lock, LogOut, Calendar, Building2, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ activeTab, setActiveTab, openLoginModal }) {
  const { user, logout, isAdmin } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', labelHI: "मुखपृष्ठ", labelEN: "Home" },
    { id: 'about', labelHI: "हमारे बारे में", labelEN: "About" },
    { id: 'hospitals', labelHI: "अस्पताल नेटवर्क", labelEN: "Hospitals" },
    { id: 'risk-calculator', labelHI: "लक्षण पहचान", labelEN: "Warning Signs" },
    { id: 'gallery', labelHI: "शिविर व गैलरी", labelEN: "Camps & Gallery" },
  ];

  return (
    <header 
      style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 1000, 
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: isScrolled ? '0 10px 30px rgba(15, 23, 42, 0.05)' : 'none',
        transition: 'all 0.25s ease'
      }}
    >
      {/* 1. Sleek Top Medical Advisory Bar */}
      <div style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #F1F5F9', padding: '0.45rem 0', fontSize: '0.8rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748B', fontWeight: 500 }}>
            <span style={{ color: '#0F172A', fontWeight: 700 }}>
              {language === 'HI' ? "राष्ट्रीय ऑन्कोलॉजी जागरूकता एवं रेफरल मिशन" : "National Oncology Awareness & Referral Mission"}
            </span>
            <span style={{ color: '#CBD5E1' }}>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#475569' }}>
              <MapPin size={14} color="#10B981" />
              {language === 'HI' ? "वाराणसी • मिर्जापुर • पूर्वी उत्तर प्रदेश" : "Varanasi • Mirzapur • Eastern U.P."}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={toggleLanguage}
              style={{ 
                background: '#FFFFFF', 
                border: '1px solid #E2E8F0', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '9999px', 
                color: '#0F172A', 
                cursor: 'pointer', 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                boxShadow: '0 2px 5px rgba(15,23,42,0.03)'
              }}
            >
              <Globe size={13} color="#10B981" />
              <span>{language === 'HI' ? "HI • हिन्दी" : "EN • ENGLISH"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Luminous Navigation */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', gap: '1.5rem' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', flexShrink: 0 }}
        >
          <img 
            src="./brand-logo.jpeg" 
            alt="Cancer Aware Bharat Logo" 
            style={{ width: '46px', height: '46px', objectFit: 'contain', borderRadius: '8px', flexShrink: 0 }} 
            onError={(e) => { e.target.src = './camps-photos/WhatsApp Image 2026-07-26 at 12.34.26 PM.jpeg'; }} 
          />
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0F172A', letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif', whiteSpace: 'nowrap' }}>
            CANCER AWARE <span style={{ color: '#10B981' }}>BHARAT</span>
          </div>
        </div>

        {/* Clean Flow Menu Links */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  background: isActive ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  color: isActive ? '#059669' : '#475569',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '0.5rem 1rem',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.95rem',
                  fontWeight: isActive ? 700 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                {language === 'HI' ? item.labelHI : item.labelEN}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexShrink: 0 }}>
          <button 
            onClick={() => setActiveTab('book-screening')}
            className="btn btn-primary"
            style={{ 
              padding: '0.65rem 1.35rem', 
              fontSize: '0.88rem', 
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              whiteSpace: 'nowrap'
            }}
          >
            <Calendar size={16} />
            <span>{language === 'HI' ? "निःशुल्क ओपीडी बुक करें" : "Book Free OPD"}</span>
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <button
                onClick={() => setActiveTab(isAdmin ? 'admin-dashboard' : 'hospital-dashboard')}
                style={{ 
                  backgroundColor: '#F1F5F9', 
                  border: '1px solid #E2E8F0', 
                  color: '#0F172A', 
                  borderRadius: '9999px', 
                  padding: '0.6rem 1rem', 
                  fontSize: '0.82rem', 
                  fontWeight: 700, 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  whiteSpace: 'nowrap',
                  fontFamily: 'Plus Jakarta Sans, sans-serif'
                }}
              >
                <Building2 size={15} color="#10B981" />
                <span>{isAdmin ? "Admin" : "Portal"}</span>
              </button>
              <button 
                onClick={logout}
                style={{ 
                  background: 'transparent', 
                  border: '1px solid #E2E8F0', 
                  padding: '0.6rem 0.8rem', 
                  borderRadius: '9999px', 
                  color: '#64748B', 
                  cursor: 'pointer', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.35rem', 
                  fontSize: '0.82rem', 
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  fontFamily: 'Plus Jakarta Sans, sans-serif'
                }}
                title="Log Out"
              >
                <LogOut size={14} />
                <span>Exit</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={openLoginModal}
              style={{ 
                background: '#F8FAFC', 
                border: '1px solid #E2E8F0', 
                padding: '0.65rem 1.15rem', 
                borderRadius: '9999px', 
                color: '#334155', 
                cursor: 'pointer', 
                fontSize: '0.85rem', 
                fontWeight: 700, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem',
                whiteSpace: 'nowrap',
                fontFamily: 'Plus Jakarta Sans, sans-serif'
              }}
            >
              <Lock size={14} color="#10B981" />
              <span>{language === 'HI' ? "लॉगइन" : "Login"}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
