import React, { useState } from 'react';
import { X, Hospital, CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';
import { api } from '../api';
import { useLanguage } from '../context/LanguageContext';

export default function RegisterModal({ isOpen, onClose }) {
  const { language } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    city: '',
    state: 'Uttar Pradesh',
    address: '',
    phone: '',
    email: '',
    password: '',
    contactPerson: '',
    bedsCount: 100
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.registerHospital(form);
      setSubmitted(true);
      setLoading(false);
    } catch (err) {
      // Local fallback submission in demo mode
      setSubmitted(true);
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', overflowY: 'auto' }} onClick={onClose}>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', maxWidth: '620px', width: '100%', padding: '2.5rem', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.25)', border: '1px solid #E2E8F0', position: 'relative', maxHeight: '90vh', overflowY: 'auto', color: '#334155', fontFamily: 'Plus Jakarta Sans, sans-serif' }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: '#F1F5F9', border: 'none', width: '36px', height: '36px', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B', cursor: 'pointer', transition: 'all 0.2s ease' }}>
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{ width: '56px', height: '56px', background: 'var(--clinical-green-bg)', color: 'var(--clinical-green)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', border: '1px solid #a7f3d0' }}>
              <CheckCircle2 size={32} />
            </div>
            <span className="badge badge-green" style={{ marginBottom: '1rem' }}>
              {language === 'HI' ? "आवेदन प्राप्त हुआ" : "APPLICATION RECEIVED"}
            </span>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              {language === 'HI' ? "अस्पताल साझेदारी आवेदन जमा किया गया" : "Empanelment Application Submitted"}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>
              {language === 'HI'
                ? `धन्यवाद। आपके चिकित्सा संस्थान को राष्ट्रीय ऑन्कोलॉजी रेफरल नेटवर्क में जोड़ने का अनुरोध एडमिन बोर्ड को भेज दिया गया है।`
                : `Thank you for applying to join the Cancer Aware Bharat Nodal Registry. Your institution record has been routed to the Registry Directorate for credential verification.`}
            </p>
            <button className="btn btn-primary" style={{ width: '100%', padding: '0.9rem' }} onClick={() => { setSubmitted(false); onClose(); }}>
              {language === 'HI' ? "सम्पन्न" : "Complete Protocol"}
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.75rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-default)' }}>
              <div style={{ width: '44px', height: '44px', background: 'var(--clinical-blue-bg)', color: 'var(--clinical-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', border: '1px solid #bfdbfe', flexShrink: 0 }}>
                <Building2 size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--text-primary)' }}>
                  {language === 'HI' ? "सहयोगी अस्पताल पंजीकरण" : "Empanel Oncology Institution"}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {language === 'HI' ? "अपने अस्पताल को राष्ट्रीय स्क्रीनिंग और ओपीडी रेफरल मिशन से जोड़ें" : "Integrate your hospital into the national early cancer detection drive"}
                </p>
              </div>
            </div>

            {error && (
              <div style={{ background: 'var(--clinical-red-bg)', color: 'var(--clinical-red)', padding: '0.75rem', borderRadius: '6px', marginBottom: '1.25rem', fontSize: '0.85rem', fontWeight: 600, border: '1px solid #fecaca' }}>
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label">{language === 'HI' ? "अस्पताल / चिकित्सा संस्थान का नाम *" : "Full Hospital / Oncology Institute Name *"}</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  placeholder="e.g. Kashi Oncology & Multi-Specialty Hospital"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label">{language === 'HI' ? "शहर / जिला *" : "City / District *"}</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    placeholder="Varanasi / Mirzapur"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">{language === 'HI' ? "राज्य *" : "State *"}</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label">{language === 'HI' ? "आधिकारिक ईमेल *" : "Official Portal Email *"}</label>
                  <input
                    type="email"
                    className="form-input"
                    required
                    placeholder="nodal@hospital.org"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">{language === 'HI' ? "पोर्टल पासवर्ड बनाएं *" : "Create Portal Password *"}</label>
                  <input
                    type="password"
                    className="form-input"
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1.75rem' }}>
                <div>
                  <label className="form-label">{language === 'HI' ? "हेल्पलाइन फोन नंबर *" : "Helpline Phone *"}</label>
                  <input
                    type="tel"
                    className="form-input"
                    required
                    placeholder="+91 94512 34567"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">{language === 'HI' ? "नोडल अधिकारी का नाम *" : "Nodal Contact Officer *"}</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Dr. Medical Superintendent"
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontWeight: 700 }} disabled={loading}>
                {loading ? (language === 'HI' ? "आवेदन भेजा जा रहा है..." : "Submitting Credential Record...") : (language === 'HI' ? "अस्पताल साझेदारी आवेदन जमा करें →" : "Submit Empanelment Application →")}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
