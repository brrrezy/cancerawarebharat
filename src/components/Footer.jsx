import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Phone, Mail, MapPin, Building2, HeartHandshake, Sparkles, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ setActiveTab }) {
  const { language } = useLanguage();

  return (
    <footer style={{ backgroundColor: '#F8FAFC', color: '#334155', paddingTop: '5.5rem', paddingBottom: '3.5rem', borderTop: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="grid-4" style={{ marginBottom: '4rem', paddingBottom: '3.5rem', borderBottom: '1px solid #E2E8F0', gap: '3rem' }}>
          {/* Col 1: Brand & Mission */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img 
                src="./brand-logo.jpeg" 
                alt="Cancer Aware Bharat Logo" 
                style={{ width: '46px', height: '46px', objectFit: 'contain', borderRadius: '8px', flexShrink: 0 }} 
                onError={(e) => { e.target.src = './camps-photos/WhatsApp Image 2026-07-26 at 12.34.26 PM.jpeg'; }} 
              />
              <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '1.3rem', fontWeight: 900, letterSpacing: '-0.03em', color: '#0F172A' }}>
                CANCER AWARE <span style={{ color: '#10B981' }}>BHARAT</span>
              </div>
            </div>
            <p style={{ color: '#64748B', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {language === 'HI'
                ? "कैंसर अवेयर भारत एक राष्ट्रीय स्वास्थ्य जागरूकता एवं रोगी रेफरल अभियान है, जिसका उद्देश्य समाज में समय पर पहचान और निःशुल्क प्राथमिक मार्गदर्शन उपलब्ध कराना है।"
                : "A national public health initiative dedicated to early cancer detection, preventive screening education, and direct patient routing to empaneled oncology specialists."}
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 0.95rem', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700 }}>
              <Award size={15} /> {language === 'HI' ? "सत्यापित स्वास्थ्य नेटवर्क" : "Empaneled Healthcare Network"}
            </div>
          </div>

          {/* Col 2: Hospital Centers */}
          <div>
            <h4 style={{ color: '#0F172A', fontSize: '0.92rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <Building2 size={16} color="#10B981" /> {language === 'HI' ? "सहयोगी केंद्र" : "Partner Centers"}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.15rem', fontSize: '0.95rem' }}>
              <li style={{ color: '#475569', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%', flexShrink: 0, marginTop: '8px' }}></div>
                <span><strong>Chakrapani Hospital</strong> • DLW Road, Varanasi</span>
              </li>
              <li style={{ color: '#475569', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', background: '#0284C7', borderRadius: '50%', flexShrink: 0, marginTop: '8px' }}></div>
                <span><strong>Saraswati Hospital</strong> • Chunar, Mirzapur</span>
              </li>
              <li style={{ color: '#475569', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', background: '#059669', borderRadius: '50%', flexShrink: 0, marginTop: '8px' }}></div>
                <span><strong>Chandrawati Devi Unit</strong> • Kachhawan, Mirzapur</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 style={{ color: '#0F172A', fontSize: '0.92rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <Sparkles size={16} color="#10B981" /> {language === 'HI' ? "महत्वपूर्ण कड़ियां" : "Quick Navigation"}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '0.95rem' }}>
              {[
                { tab: 'hospitals', labelHI: "सत्यापित अस्पताल निर्देशिका", labelEN: "Empaneled Centers" },
                { tab: 'book-screening', labelHI: "निःशुल्क जांच अपॉइंटमेंट बुक करें", labelEN: "Book Screening Appointment" },
                { tab: 'risk-calculator', labelHI: "कैंसर के प्रारंभिक लक्षण", labelEN: "Early Warning Signs Checklist" },
                { tab: 'gallery', labelHI: "स्वास्थ्य शिविर एवं गैलरी", labelEN: "Outreach Campaign Archives" },
                { tab: 'about', labelHI: "संस्थापक का संदेश व बोर्ड", labelEN: "Founder & Advisory Board" }
              ].map((link, idx) => (
                <li key={idx}>
                  <motion.button 
                    whileHover={{ x: 4, color: '#10B981' }}
                    onClick={() => setActiveTab(link.tab)} 
                    style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: 0, textAlign: 'left', fontSize: '0.95rem', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}
                  >
                    → {language === 'HI' ? link.labelHI : link.labelEN}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 style={{ color: '#0F172A', fontSize: '0.92rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <HeartHandshake size={16} color="#10B981" /> {language === 'HI' ? "संपर्क डेस्क" : "Central Support Desk"}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem', color: '#475569' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={16} color="#10B981" />
                <span>+91 94512 34567 / 98381 23456</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={16} color="#10B981" />
                <span>nodal@cancerawarebharat.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <MapPin size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '4px' }} />
                <span style={{ lineHeight: 1.5 }}>Central Coordination Desk, Varanasi & Mirzapur (UP)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', color: '#64748B' }}>
          <div>
            © {new Date().getFullYear()} CANCER AWARE BHARAT • {language === 'HI' ? "सर्वाधिकार सुरक्षित। स्वास्थ्य जागरूकता व रेफरल।" : "All Rights Reserved. Public Health & Referral Network."}
          </div>
          <div style={{ display: 'flex', gap: '1.75rem', fontWeight: 600 }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s ease', color: '#64748B' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s ease', color: '#64748B' }}>Terms of Use</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s ease', color: '#64748B' }}>Medical Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
