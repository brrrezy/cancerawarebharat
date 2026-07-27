import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Phone, Building2, ExternalLink, ShieldCheck, CheckCircle2, Award, Filter, Activity, Sparkles } from 'lucide-react';
import { api } from '../api';
import { useLanguage } from '../context/LanguageContext';

export default function HospitalsDirectory({ setActiveTab }) {
  const { t, language } = useLanguage();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('ALL');

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const data = await api.getHospitals();
        setHospitals(data);
      } catch (err) {
        console.error('Error fetching hospitals:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHospitals();
  }, []);

  const districts = ['ALL', 'Varanasi', 'Mirzapur', 'Chunar', 'Kachhawan'];

  const filteredHospitals = hospitals.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          h.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (h.address && h.address.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDistrict = filterDistrict === 'ALL' || h.city.toLowerCase().includes(filterDistrict.toLowerCase()) || (h.address && h.address.toLowerCase().includes(filterDistrict.toLowerCase()));
    return matchesSearch && matchesDistrict;
  });

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '6rem', color: '#334155' }}>
      {/* 1. Clean Luminous Header */}
      <section style={{ padding: '5.5rem 0 4.5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.06, zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: '860px' }}
          >
            <span className="section-tag">
              <Building2 size={16} color="#10B981" /> {language === 'HI' ? "राष्ट्रीय ऑन्कोलॉजी नेटवर्क निर्देशिका" : "Empaneled Oncology Network"}
            </span>
            <h1 style={{ fontSize: '3.4rem', fontWeight: 900, color: '#0F172A', marginBottom: '1.25rem', lineHeight: 1.15, letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? "सत्यापित एवं सहयोगी अस्पताल निर्देशिका" : "Accredited Nodal Hospital Network"}
            </h1>
            <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: 1.75, margin: 0 }}>
              {language === 'HI'
                ? "पूर्वी उत्तर प्रदेश के वाराणसी, मिर्जापुर, चुनार व कछवां के उन प्रमुख चिकित्सा संस्थानों की सूची जहां हमारे अभियान के तहत निःशुल्क प्राथमिक ऑन्कोलॉजी परामर्श और स्क्रीनिंग सेवाएं उपलब्ध हैं।"
                : "Explore our verified institutional network of NABH-accredited oncology institutes and specialized nodal centers offering subsidized preliminary triage and expert diagnostic guidance."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Clean Light Search & Filter Toolbar */}
      <section style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E2E8F0', padding: '1.5rem 0', position: 'sticky', top: '70px', zIndex: 50, backdropFilter: 'blur(16px)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {/* Search Input Box */}
            <div style={{ flex: '1 1 340px', position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
              <input 
                type="text"
                placeholder={language === 'HI' ? "अस्पताल का नाम, शहर या पता खोजें..." : "Search hospital name, city, or locality..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '0.75rem 1.25rem 0.75rem 3.25rem', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '9999px', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem', color: '#0F172A', outline: 'none', transition: 'all 0.2s ease' }}
                onFocus={(e) => { e.target.style.borderColor = '#10B981'; e.target.style.backgroundColor = '#FFFFFF'; e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.15)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#E2E8F0'; e.target.style.backgroundColor = '#F8FAFC'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            {/* District Filter Pills */}
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                <Filter size={15} /> {language === 'HI' ? "जिला अनुसार:" : "Filter District:"}
              </span>
              {districts.map((dist) => {
                const isSelected = filterDistrict === dist;
                return (
                  <button
                    key={dist}
                    onClick={() => setFilterDistrict(dist)}
                    style={{
                      padding: '0.5rem 1.25rem',
                      borderRadius: '9999px',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '0.88rem',
                      fontWeight: isSelected ? 800 : 600,
                      border: '1px solid',
                      borderColor: isSelected ? '#10B981' : '#E2E8F0',
                      backgroundColor: isSelected ? '#10B981' : '#F8FAFC',
                      color: isSelected ? '#FFFFFF' : '#475569',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isSelected ? '0 4px 12px rgba(16, 185, 129, 0.25)' : 'none'
                    }}
                  >
                    {dist === 'ALL' ? (language === 'HI' ? "सभी केंद्र (All)" : "All Centers") : dist}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clean Light Cards Grid */}
      <section style={{ paddingTop: '4rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <span style={{ fontSize: '0.95rem', color: '#64748B', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? `प्रदर्शित केंद्र: ${filteredHospitals.length}` : `Showing ${filteredHospitals.length} Verified Institutions`}
            </span>
            <span style={{ fontSize: '0.9rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <ShieldCheck size={16} color="#10B981" /> Verified NABH Institutional Standards
            </span>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '6rem 0', color: '#64748B', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
              <Activity size={36} color="#10B981" className="animate-pulse-glow" style={{ margin: '0 auto 1.25rem auto' }} />
              {language === 'HI' ? "अस्पताल निर्देशिका लोड हो रही है..." : "Loading Hospital Database..."}
            </div>
          ) : filteredHospitals.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '6rem 2rem', color: '#64748B', background: '#F8FAFC', borderRadius: '24px', border: '1px solid #E2E8F0' }}>
              <Building2 size={54} style={{ margin: '0 auto 1.25rem auto', color: '#94A3B8' }} />
              <h3 style={{ fontSize: '1.6rem', color: '#0F172A', marginBottom: '0.6rem', fontWeight: 800 }}>
                {language === 'HI' ? "कोई अस्पताल नहीं मिला" : "No Nodal Centers Found"}
              </h3>
              <p>{language === 'HI' ? "कृपया खोज शब्द बदलें या 'सभी केंद्र' फ़िल्टर चुनें।" : "Try adjusting your search filters or select 'All Centers'."}</p>
            </div>
          ) : (
            <div className="grid-3" style={{ gap: '2.5rem' }}>
              {filteredHospitals.map((h, index) => {
                let cardImg = "./gallery/gallery-6.jpeg";
                if (h.name.includes("Tata Memorial")) cardImg = "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1200&q=80";
                else if (h.name.includes("AIIMS")) cardImg = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80";
                else if (h.name.includes("Apollo")) cardImg = "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80";
                else if (h.name.includes("Max")) cardImg = "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80";
                else if (h.name.includes("Regional")) cardImg = "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80";
                else if (h.name.includes("Chakrapani")) cardImg = "./gallery/gallery-9.jpeg";
                else if (h.name.includes("Saraswati")) cardImg = "./gallery/gallery-2.jpeg";

                return (
                  <div 
                    key={h.id || index}
                    style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', transition: 'all 0.25s ease', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 25px 60px rgba(15, 23, 42, 0.08)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.04)'; }}
                  >
                    {/* Visual Card Header */}
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <img 
                        src={cardImg} 
                        alt={h.name} 
                        style={{ width: '100%', height: '230px', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }} 
                        onError={(e) => { e.target.src = './gallery/gallery-5.jpeg'; }}
                      />
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem', backgroundColor: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(12px)', color: '#0F172A', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #E2E8F0', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {h.city} • Verified Unit
                      </div>
                      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', backgroundColor: '#10B981', color: '#FFFFFF', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        <CheckCircle2 size={14} /> {language === 'HI' ? "सत्यापित स्क्रीनिंग केंद्र" : "Empaneled Screening Unit"}
                      </div>
                    </div>

                    {/* Content Box */}
                    <div style={{ padding: '2rem 1.75rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <h3 style={{ fontSize: '1.35rem', color: '#0F172A', marginBottom: '0.85rem', lineHeight: 1.35, letterSpacing: '-0.02em', fontWeight: 800 }}>{h.name}</h3>
                        <p style={{ fontSize: '0.95rem', color: '#475569', marginBottom: '1.35rem', lineHeight: 1.65, display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                          <MapPin size={18} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{h.address || `${h.city}, ${h.state}`}</span>
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#334155', marginBottom: '1.75rem', background: '#F8FAFC', padding: '0.75rem 1rem', borderRadius: '16px', border: '1px solid #F1F5F9', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
                          <Phone size={16} color="#059669" />
                          <span>Helpline: <strong style={{ color: '#0F172A' }}>{h.phone || '+91 94512 34567'}</strong></span>
                        </div>
                      </div>

                      <div style={{ paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9', display: 'flex', gap: '0.75rem' }}>
                        <button 
                          onClick={() => setActiveTab('book-screening')}
                          style={{ flex: 1, padding: '0.95rem', fontSize: '0.95rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.2)' }}
                          onMouseOver={(e) => { e.currentTarget.style.background = '#059669'; }}
                          onMouseOut={(e) => { e.currentTarget.style.background = '#10B981'; }}
                        >
                          {language === 'HI' ? "निःशुल्क जांच बुक करें" : "Book Free Triage"} →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
