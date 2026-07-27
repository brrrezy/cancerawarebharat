import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, CheckCircle2 } from 'lucide-react';

export default function LanguageWelcomeModal() {
  const { showWelcomeModal, selectLanguage } = useLanguage();

  if (!showWelcomeModal) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(16px)',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        maxWidth: '580px',
        width: '100%',
        padding: '3.5rem 2.5rem',
        textAlign: 'center',
        boxShadow: '0 25px 70px rgba(15, 23, 42, 0.2)',
        border: '1px solid #E2E8F0',
        position: 'relative'
      }}>
        {/* Clean Logo */}
        <img 
          src="./brand-logo.jpeg" 
          alt="Cancer Aware Bharat Logo" 
          style={{ width: '68px', height: '68px', objectFit: 'contain', borderRadius: '12px', margin: '0 auto 1.5rem auto', display: 'block' }} 
          onError={(e) => { e.target.src = './camps-photos/WhatsApp Image 2026-07-26 at 12.34.26 PM.jpeg'; }} 
        />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#059669', padding: '0.4rem 0.95rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          <Globe size={14} /> National Oncology Awareness & Referral Mission
        </div>

        <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A', marginBottom: '0.85rem', lineHeight: 1.2, letterSpacing: '-0.02em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          अपनी भाषा का चयन करें • Select Language
        </h2>
        <p style={{ fontSize: '1.02rem', color: '#475569', marginBottom: '2.5rem', maxWidth: '460px', margin: '0 auto 2.5rem auto', lineHeight: 1.65 }}>
          कृपया हमारे राष्ट्रव्यापी स्वास्थ्य जागरूकता और निःशुल्क नोडल परामर्श पोर्टल में प्रवेश हेतु अपनी पसंदीदा भाषा चुनें।
        </p>

        {/* Clean Selection Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2.25rem' }}>
          <button
            onClick={() => selectLanguage('HI')}
            style={{
              padding: '2rem 1.25rem',
              border: '2px solid #10B981',
              borderRadius: '16px',
              cursor: 'pointer',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(16, 185, 129, 0.06)',
              transition: 'all 0.2s ease',
              boxShadow: '0 10px 25px rgba(16, 185, 129, 0.1)'
            }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>हिंदी (Hindi)</span>
            <span style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 700 }}>राष्ट्रव्यापी स्वास्थ्य अभियान</span>
            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 800, color: '#10B981', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={16} /> प्रवेश करें →
            </div>
          </button>
          
          <button
            onClick={() => selectLanguage('EN')}
            style={{
              padding: '2rem 1.25rem',
              border: '1px solid #CBD5E1',
              borderRadius: '16px',
              cursor: 'pointer',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#F8FAFC',
              transition: 'all 0.2s ease'
            }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>English (EN)</span>
            <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 700 }}>National Health Mission</span>
            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 800, color: '#0284C7', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <CheckCircle2 size={16} /> Enter Portal →
            </div>
          </button>
        </div>

        <div style={{ fontSize: '0.82rem', color: '#64748B', borderTop: '1px solid #F1F5F9', paddingTop: '1.25rem', fontWeight: 600 }}>
          WHO Standard Preventive Oncology Guidelines • Accredited Nodal Network
        </div>
      </div>
    </div>
  );
}
