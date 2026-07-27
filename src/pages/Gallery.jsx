import React, { useState } from 'react';
import { Camera, Filter, ExternalLink, Calendar, MapPin, X, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Gallery({ setActiveTab }) {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const categories = [
    { id: 'All', label: language === 'HI' ? "सभी फोटो" : "All Archives" },
    { id: 'Camps', label: language === 'HI' ? "स्वास्थ्य शिविर" : "Screening Camps" },
    { id: 'Medical', label: language === 'HI' ? "चिकित्सकीय जांच" : "Clinical Triage" },
    { id: 'Outreach', label: language === 'HI' ? "जन जागरूकता" : "Public Outreach" },
    { id: 'Volunteers', label: language === 'HI' ? "चिकित्सक व टीम" : "Medical Team" }
  ];

  const photos = [
    { src: './gallery/gallery-9.jpeg', title: 'Free Diagnostic Camp at Chakrapani Hospital', cat: 'Camps', date: '2026-07', location: 'Varanasi' },
    { src: './gallery/gallery-2.jpeg', title: 'Oral Cancer Preliminary Screening Queue', cat: 'Medical', date: '2026-06', location: 'Chunar, Mirzapur' },
    { src: './gallery/gallery-6.jpeg', title: 'Rural Awareness Session by Dr. Ajay Kumar', cat: 'Outreach', date: '2026-05', location: 'Kachhawan, Mirzapur' },
    { src: './hero-gallery/hero-3.jpeg', title: 'Senior Surgical Oncologist OPD Consultation', cat: 'Medical', date: '2026-07', location: 'Varanasi' },
    { src: './gallery/gallery-3.jpeg', title: 'Community Health Volunteers Orientation', cat: 'Volunteers', date: '2026-06', location: 'Mirzapur' },
    { src: './gallery/gallery-4.jpeg', title: 'Women Health & Mammography Referral Camp', cat: 'Camps', date: '2026-05', location: 'Varanasi' },
    { src: './gallery/gallery-5.jpeg', title: 'Tobacco Cessation & Early Warning Workshop', cat: 'Outreach', date: '2026-07', location: 'Chunar' },
    { src: './gallery/gallery-7.jpeg', title: 'Nodal Center Diagnostic Laboratory Tour', cat: 'Medical', date: '2026-04', location: 'Varanasi' },
    { src: './gallery/gallery-8.jpeg', title: 'Post-Operative Guidance & Follow-up Meet', cat: 'Volunteers', date: '2026-06', location: 'Mirzapur' },
    { src: './hero-gallery/hero-1.jpeg', title: 'WHO Aligned Oncology Advisory Panel Meet', cat: 'Outreach', date: '2026-07', location: 'Varanasi' },
    { src: './hero-gallery/hero-2.jpeg', title: 'Subsidized Primary Screening Consultation', cat: 'Camps', date: '2026-06', location: 'Kachhawan' },
    { src: './hero-gallery/hero-4.jpeg', title: 'Saraswati Oncology Center Medical Team', cat: 'Volunteers', date: '2026-05', location: 'Mirzapur' }
  ];

  const filteredPhotos = selectedCategory === 'All' 
    ? photos 
    : photos.filter(p => p.cat === selectedCategory);

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '6rem', color: '#334155' }}>
      {/* 1. Clean Luminous Header */}
      <section style={{ padding: '5.5rem 0 4.5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.06, zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '840px' }}>
            <span className="section-tag">
              <Camera size={14} color="#10B981" /> {language === 'HI' ? "नैदानिक शिविर अभिलेखागार" : "Clinical Outreach Archives"}
            </span>
            <h1 style={{ fontSize: '3.4rem', fontWeight: 900, lineHeight: 1.15, marginBottom: '1.25rem', color: '#0F172A', letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? "स्वास्थ्य शिविर एवं जन जागरूकता गैलरी" : "Outreach Campaign & Screening Archives"}
            </h1>
            <p style={{ fontSize: '1.15rem', color: '#475569', lineHeight: 1.75, margin: 0 }}>
              {language === 'HI'
                ? "वाराणसी, मिर्जापुर और आस-पास के जनपदों में आयोजित हमारे स्वास्थ्य शिविरों, चिकित्सक परामर्श सत्रों और जन जागरूकता कार्यक्रमों की प्रमाणिक तस्वीरें।"
                : "Photographic documentation of subsidized clinical triage camps, public health education seminars, and nodal oncology consultations across Eastern Uttar Pradesh."}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Clean Light Filter Toolbar */}
      <section style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E2E8F0', padding: '1.25rem 0', position: 'sticky', top: '70px', zIndex: 50, backdropFilter: 'blur(16px)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <Filter size={15} /> {language === 'HI' ? "श्रेणी अनुसार फ़िल्टर करें:" : "Filter Category:"}
            </span>
            {categories.map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{ 
                    borderRadius: '9999px', 
                    padding: '0.5rem 1.25rem', 
                    fontSize: '0.9rem',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontWeight: isSelected ? 700 : 600,
                    border: '1px solid',
                    borderColor: isSelected ? '#10B981' : '#E2E8F0',
                    backgroundColor: isSelected ? '#10B981' : '#F8FAFC',
                    color: isSelected ? '#FFFFFF' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 4px 12px rgba(16, 185, 129, 0.25)' : 'none'
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Clean Light Photo Grid */}
      <section style={{ paddingTop: '4rem' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <span style={{ fontSize: '0.95rem', color: '#64748B', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? `प्रदर्शित तस्वीरें: ${filteredPhotos.length}` : `Showing ${filteredPhotos.length} Verified Records`}
            </span>
            <span style={{ fontSize: '0.9rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <ShieldCheck size={16} color="#10B981" /> Verified Photographic Archive
            </span>
          </div>

          <div className="grid-3" style={{ gap: '2rem' }}>
            {filteredPhotos.map((p, idx) => (
              <div 
                key={idx} 
                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column', background: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', transition: 'all 0.25s ease', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 45px rgba(15, 23, 42, 0.08)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.04)'; }}
                onClick={() => setLightboxImg(p)}
              >
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img 
                    src={p.src} 
                    alt={p.title} 
                    style={{ width: '100%', height: '230px', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
                    onError={(e) => { e.target.src = './gallery/gallery-5.jpeg'; }}
                  />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', backgroundColor: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(12px)', color: '#0F172A', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 700, border: '1px solid #E2E8F0', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {p.cat}
                  </div>
                </div>
                <div style={{ padding: '1.75rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <h3 style={{ fontSize: '1.15rem', color: '#0F172A', marginBottom: '1rem', lineHeight: 1.4, fontWeight: 700, letterSpacing: '-0.02em' }}>{p.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: '#64748B', paddingTop: '1rem', borderTop: '1px solid #F1F5F9', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10B981' }}><MapPin size={14} /> {p.location}</span>
                    <span>{p.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal in Light Mode */}
      {lightboxImg && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(16px)', zIndex: 9999, display: 'flex', alignItems: 'center', justify: 'center', padding: '1.5rem' }} onClick={() => setLightboxImg(null)}>
          <div 
            style={{ maxWidth: '860px', width: '100%', padding: 0, overflow: 'hidden', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '24px', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.2)' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.75rem', borderBottom: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
              <div>
                <span style={{ color: '#10B981', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginRight: '0.75rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{lightboxImg.cat}</span>
                <span style={{ color: '#0F172A', fontSize: '1.1rem', fontWeight: 700 }}>{lightboxImg.title}</span>
              </div>
              <button onClick={() => setLightboxImg(null)} style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>
            <img 
              src={lightboxImg.src} 
              alt={lightboxImg.title} 
              style={{ width: '100%', maxHeight: '68vh', objectFit: 'contain', display: 'block', backgroundColor: '#F8FAFC' }}
            />
            <div style={{ padding: '1.25rem 1.75rem', backgroundColor: '#F8FAFC', color: '#64748B', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600, borderTop: '1px solid #E2E8F0' }}>
              <span>Location: {lightboxImg.location}</span>
              <span>Archive Date: {lightboxImg.date}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
