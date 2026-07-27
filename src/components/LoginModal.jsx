import React, { useState } from 'react';
import { X, Lock, Hospital, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const { login, loginAsDemo } = useAuth();
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginType, setLoginType] = useState('HOSPITAL'); // 'HOSPITAL' | 'ADMIN'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password, loginType);
      setLoading(false);
      onClose();
      if (onLoginSuccess) onLoginSuccess(user);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Authentication failed. Switching to demo access.');
    }
  };

  const handleQuickDemo = async (type) => {
    setLoading(true);
    try {
      const user = await loginAsDemo(type);
      setLoading(false);
      onClose();
      if (onLoginSuccess) onLoginSuccess(user);
    } catch (err) {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }} onClick={onClose}>
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        maxWidth: '500px',
        width: '100%',
        padding: '2.5rem',
        boxShadow: '0 25px 70px rgba(15, 23, 42, 0.25)',
        border: '1px solid #E2E8F0',
        position: 'relative',
        maxHeight: '90vh',
        overflowY: 'auto',
        color: '#334155',
        fontFamily: 'Plus Jakarta Sans, sans-serif'
      }} onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose} 
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            width: '36px',
            height: '36px',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#64748B',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => { e.currentTarget.style.background = '#E2E8F0'; e.currentTarget.style.color = '#0F172A'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = '#F1F5F9'; e.currentTarget.style.color = '#64748B'; }}
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ width: '52px', height: '52px', background: '#F0F9FF', color: '#0284C7', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', border: '1px solid #BAE6FD' }}>
            <Lock size={26} />
          </div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, marginBottom: '0.35rem', color: '#0F172A', letterSpacing: '-0.02em' }}>
            {language === 'HI' ? "पोर्टल प्रमाणीकरण" : "Portal Authentication"}
          </h2>
          <p style={{ color: '#475569', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
            {language === 'HI' ? "एडमिन कंसोल या सहयोगी अस्पताल डेस्क में प्रवेश करें" : "Sign in to Administration Desk or Nodal Hospital Console"}
          </p>
        </div>

        {/* Login Type Switcher */}
        <div style={{ display: 'flex', background: '#F1F5F9', padding: '0.45rem', borderRadius: '16px', marginBottom: '1.75rem', border: '1.5px solid #CBD5E1', gap: '0.5rem' }}>
          <button
            type="button"
            style={{
              flex: 1,
              padding: '0.85rem 1rem',
              border: loginType === 'HOSPITAL' ? '2px solid #059669' : '2px solid transparent',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.92rem',
              backgroundColor: loginType === 'HOSPITAL' ? '#10B981' : 'transparent',
              color: loginType === 'HOSPITAL' ? '#FFFFFF' : '#475569',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: loginType === 'HOSPITAL' ? '0 8px 20px rgba(16, 185, 129, 0.35)' : 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              fontFamily: 'Plus Jakarta Sans, sans-serif'
            }}
            onClick={() => setLoginType('HOSPITAL')}
          >
            <Hospital size={18} /> Partner Hospital
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              padding: '0.85rem 1rem',
              border: loginType === 'ADMIN' ? '2px solid #0369A1' : '2px solid transparent',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.92rem',
              backgroundColor: loginType === 'ADMIN' ? '#0284C7' : 'transparent',
              color: loginType === 'ADMIN' ? '#FFFFFF' : '#475569',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: loginType === 'ADMIN' ? '0 8px 20px rgba(2, 132, 199, 0.35)' : 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              fontFamily: 'Plus Jakarta Sans, sans-serif'
            }}
            onClick={() => setLoginType('ADMIN')}
          >
            <ShieldCheck size={18} /> Admin Portal
          </button>
        </div>

        {error && (
          <div style={{ background: '#FEF2F2', color: '#DC2626', padding: '0.85rem 1rem', borderRadius: '12px', marginBottom: '1.25rem', fontSize: '0.88rem', fontWeight: 700, border: '1px solid #FECACA' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.15rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.45rem' }}>
              {language === 'HI' ? "लॉगिन ईमेल" : "Email Address"}
            </label>
            <input
              type="email"
              required
              placeholder={loginType === 'ADMIN' ? 'admin@cancerawarebharat.com' : 'nodal@chakrapanicancer.org'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC' }}
            />
          </div>

          <div style={{ marginBottom: '1.75rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.45rem' }}>
              {language === 'HI' ? "पासवर्ड" : "Password"}
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ width: '100%', padding: '1rem', borderRadius: '9999px', background: loginType === 'ADMIN' ? '#0284C7' : '#10B981', color: '#FFFFFF', fontWeight: 800, fontSize: '0.95rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: loginType === 'ADMIN' ? '0 10px 25px rgba(2, 132, 199, 0.25)' : '0 10px 25px rgba(16, 185, 129, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            {loading ? (language === 'HI' ? "प्रमाणीकरण हो रहा है..." : "Authenticating...") : (language === 'HI' ? "पोर्टल में प्रवेश करें →" : `Sign In to ${loginType === 'ADMIN' ? 'Admin Portal' : 'Hospital Desk'} →`)}
          </button>
        </form>

        {/* Evaluation Shortcuts */}
        <div style={{ marginTop: '2rem', borderTop: '1px solid #F1F5F9', paddingTop: '1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#64748B', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {language === 'HI' ? "तुरंत डेमो प्रवेश (Sandbox Demo Access)" : "Instant Evaluation Access (Demo Access)"}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => handleQuickDemo('HOSPITAL')}
              style={{ flex: 1, padding: '0.75rem', borderRadius: '12px', background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              onMouseOver={(e) => { e.currentTarget.style.background = '#D1FAE5'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = '#ECFDF5'; }}
            >
              <CheckCircle2 size={16} /> Demo Hospital Desk
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('ADMIN')}
              style={{ flex: 1, padding: '0.75rem', borderRadius: '12px', background: '#F0F9FF', color: '#0284C7', border: '1px solid #BAE6FD', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              onMouseOver={(e) => { e.currentTarget.style.background = '#E0F2FE'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = '#F0F9FF'; }}
            >
              <CheckCircle2 size={16} /> Demo Admin Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
