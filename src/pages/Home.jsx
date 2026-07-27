import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Calendar, MapPin, CheckCircle2, ChevronRight, Stethoscope, Award, ArrowRight, Building2, HeartPulse, Activity, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Home({ setActiveTab }) {
  const { language } = useLanguage();
  const [selectedSignTab, setSelectedSignTab] = useState('oral');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }
  };

  const warningSigns = {
    oral: {
      title: language === 'HI' ? "मुख एवं गले के लक्षण (Oral Cavity & Throat)" : "Oral Cavity & Throat Indicators",
      symptoms: language === 'HI' ? [
        "मुंह में कोई भी ऐसा छाला या घाव जो 2 सप्ताह (14 दिन) के उपचार के बाद भी न भरे।",
        "मसूड़ों, जीभ या गाल के अंदर सफेद (Leukoplakia) या लाल (Ethroplakia) धब्बे या चकत्ते।",
        "निगलने में लगातार कठिनाई होना या गले में कुछ अटके रहने का अहसास (Dysphagia)।",
        "आवाज में अचानक भारीपन या बदलाव जो बिना सर्दी-जुकाम के 3 सप्ताह से अधिक बना रहे।",
        "मुंह खोलने में परेशानी (Trismus) या जबड़े में लगातार दर्द व सूजन।"
      ] : [
        "Any oral ulceration or non-healing sore persisting beyond 14 days of routine antiseptic care.",
        "Persistent white (Leukoplakia) or red (Erythroplakia) mucosal patches on gums, tongue, or buccal lining.",
        "Progressive difficulty or painful swallowing (Dysphagia) with sensation of obstruction.",
        "Unexplained chronic hoarseness or vocal changes lasting longer than three weeks.",
        "Restricted jaw mobility (Trismus) or chronic unexplained swelling in the submandibular region."
      ],
      action: language === 'HI'
        ? "यदि इनमें से कोई भी लक्षण 2 सप्ताह से अधिक बना रहे, तो इसे सामान्य छाला मानकर अनदेखा न करें। तुरंत किसी योग्य ऑन्कोलॉजिस्ट से प्राथमिक जांच (Clinical screening) कराएं।"
        : "Clinical guidelines strictly recommend an immediate head-and-neck oncology evaluation if symptoms remain refractory to standard 14-day conservative treatment."
    },
    breast: {
      title: language === 'HI' ? "स्तन एवं बगल क्षेत्र के लक्षण (Breast & Axilla)" : "Breast & Axillary Examination",
      symptoms: language === 'HI' ? [
        "स्तन या बगल (Axilla) में कोई नई, सख्त और बिना दर्द वाली गांठ महसूस होना।",
        "स्तन के आकार, बनावट या त्वचा में अचानक बदलाव (जैसे त्वचा का संकुचित होना या संतरे के छिलके जैसी बनावट)।",
        "निप्पल का अंदर की ओर धंसना (Inversion) या उसकी स्थिति में बदलाव आना।",
        "निप्पल से बिना स्तनपान के किसी भी प्रकार का स्राव (विशेषकर रक्तयुक्त या पारदर्शी स्राव)।",
        "स्तन या उसके आसपास की त्वचा पर लगातार लाली, सूजन या खुजली का बने रहना।"
      ] : [
        "Palpable, firm, generally painless nodule or mass in breast tissue or axillary lymph nodes.",
        "Unexplained asymmetry, skin dimpling, or 'peau d'orange' (orange peel-like) cutaneous changes.",
        "Recent nipple retraction, inversion, or deviation not previously observed.",
        "Spontaneous, unilateral nipple discharge (especially serosanguinous or clear fluid).",
        "Persistent localized erythema, warmth, or eczema-like scaling around the areola."
      ],
      action: language === 'HI'
        ? "स्तन में गांठ या त्वचा में बदलाव दिखने पर तुरंत मैमोग्राफी या क्लिनिकल परीक्षण के लिए नोडल केंद्र पर संपर्क करें। प्रारंभिक अवस्था में 95% से अधिक मामलों में सफल उपचार संभव है।"
        : "Direct clinical breast examination followed by mammography/ultrasonography is essential for immediate staging and diagnostic clarity."
    },
    general: {
      title: language === 'HI' ? "सामान्य एवं पाचन संबंधी लक्षण (Systemic Indicators)" : "Systemic & Gastrointestinal Indicators",
      symptoms: language === 'HI' ? [
        "बिना किसी डाइटिंग या प्रयास के शरीर के वजन में अचानक और तेजी से गिरावट (10% से अधिक)।",
        "लगातार अत्यधिक थकान या कमजोरी जो पर्याप्त आराम के बाद भी ठीक न हो।",
        "मल या मूत्र में रक्त आना (हाइपरप्लासिया या जठरांत्र संबंधी संकेत) या आंतों की आदतों में स्थायी बदलाव।",
        "शरीर पर किसी पुराने तिल (Mole) के रंग, आकार या सीमाओं में अचानक परिवर्तन या रक्तस्राव।",
        "लगातार हल्का बुखार या रात में अत्यधिक पसीना आना जिसका कोई स्पष्ट संक्रमण कारण न हो।"
      ] : [
        "Unexplained, rapid weight loss exceeding 10% of total body baseline within a 6-month window.",
        "Profound, persistent constitutional fatigue unresponsive to adequate physical rest.",
        "Hematochezia, melena, or hematuria, alongside persistent shifts in bowel or urinary habits.",
        "Asymmetrical enlargement, border irregularity, or bleeding in an existing cutaneous nevus (mole).",
        "Low-grade evening pyrexia or nocturnal diaphoresis without evident microbial etiology."
      ],
      action: language === 'HI'
        ? "शरीर के वजन में बिना कारण गिरावट या लगातार कमजोरी आंतरिक ऑन्कोलॉजी लक्षणों के शुरुआती संकेत हो सकते हैं। एक संपूर्ण सामान्य स्वास्थ्य और रक्त परीक्षण तुरंत कराएं।"
        : "Unexplained weight loss and systemic fatigue mandate comprehensive systemic screening, including comprehensive metabolic panels and imaging."
    }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#334155' }}>
      {/* 1. Luminous One-Flow Hero Section */}
      <section style={{ 
        position: 'relative',
        padding: '6.5rem 0 6rem 0',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden'
      }}>
        {/* Soft Background Texture with Light White/Grey Overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08, zIndex: 0 }}></div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(248, 250, 252, 0.98) 100%)', zIndex: 1 }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants} className="section-tag">
                <ShieldCheck size={16} color="#10B981" />
                {language === 'HI' ? "विश्व स्वास्थ्य संगठन (WHO) निवारक दिशा-निर्देश अनुरूप" : "WHO Aligned Preventive Oncology Guidelines"}
              </motion.div>

              <motion.h1 variants={itemVariants} style={{ fontSize: '3.8rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem', color: '#0F172A', letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {language === 'HI' ? (
                  <>समय पर पहचान ही <br /><span style={{ color: '#10B981' }}>जीवन रक्षा का आधार है।</span></>
                ) : (
                  <>EARLY DETECTION IS THE <br /><span style={{ color: '#10B981' }}>FOUNDATION OF SURVIVAL.</span></>
                )}
              </motion.h1>

              <motion.p variants={itemVariants} style={{ fontSize: '1.15rem', lineHeight: 1.75, color: '#475569', marginBottom: '2.5rem', maxWidth: '580px' }}>
                {language === 'HI'
                  ? "कैंसर अवेयर भारत एक राष्ट्रीय स्वास्थ्य मिशन है जो ग्रामीण और शहरी समाज को प्रारंभिक लक्षणों के प्रति जागरूक करता है और उन्हें सीधे विशेषज्ञ अस्पतालों में समय पर जांच से जोड़ता है।"
                  : "A national public health initiative dedicated to early symptom recognition, preventive patient education, and direct clinical referral routing to empaneled oncology centers."}
              </motion.p>

              <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('book-screening')}
                  className="btn btn-primary"
                  style={{ padding: '1.1rem 2.4rem', fontSize: '1rem' }}
                >
                  <Calendar size={18} /> {language === 'HI' ? "निःशुल्क जांच अपॉइंटमेंट बुक करें" : "Book Free Screening Appointment"}
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('hospitals')}
                  className="btn btn-secondary"
                  style={{ padding: '1.1rem 2.2rem', fontSize: '1rem' }}
                >
                  {language === 'HI' ? "सत्यापित अस्पताल निर्देशिका" : "Explore Nodal Network"}
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Clean Medical Image Container without Popups or Banners */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              style={{ position: 'relative' }}
            >
              <div style={{ padding: '0.85rem', borderRadius: '32px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', boxShadow: '0 25px 60px rgba(15, 23, 42, 0.08)' }}>
                <img 
                  src="./hero-gallery/hero-3.jpeg" 
                  alt="Clinical Oncology Consultation at Nodal Hospital" 
                  style={{ width: '100%', height: '480px', objectFit: 'cover', borderRadius: '24px', display: 'block' }}
                  onError={(e) => { e.target.src = './gallery/gallery-9.jpeg'; }}
                />
              </div>
            </motion.div>
          </div>

          {/* Clean Light-Mode Key Numbers Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', marginTop: '5.5rem' }}
          >
            {[
              { num: "03+", label: language === 'HI' ? "सत्यापित नोडल अस्पताल" : "Empaneled Hospitals", sub: language === 'HI' ? "वाराणसी व मिर्जापुर" : "Varanasi & Mirzapur District" },
              { num: "Zero Cost", label: language === 'HI' ? "निःशुल्क प्राथमिक परामर्श" : "Primary OPD Consultation", sub: language === 'HI' ? "नोडल केंद्रों पर उपलब्ध" : "At Partner Institutions" },
              { num: "15+ Yrs", label: language === 'HI' ? "विशेषज्ञ चिकित्सा अनुभव" : "Surgical Oncology Expertise", sub: language === 'HI' ? "डॉ. अजय कुमार के नेतृत्व में" : "Led by Dr. Ajay Kumar" },
              { num: "WHO", label: language === 'HI' ? "मानक दिशा-निर्देश अनुरूप" : "Aligned Clinical Protocol", sub: language === 'HI' ? "मानकीकृत मूल्यांकन" : "Standardized Evaluation" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4, borderColor: '#10B981', boxShadow: '0 15px 35px rgba(15,23,42,0.06)' }}
                style={{ padding: '2rem 1.75rem', backgroundColor: '#F8FAFC', borderRadius: '24px', border: '1px solid #E2E8F0', transition: 'all 0.25s ease' }}
              >
                <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0F172A', lineHeight: 1.1, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{stat.num}</div>
                <div style={{ fontSize: '0.98rem', color: '#0F172A', fontWeight: 700, marginTop: '0.75rem' }}>{stat.label}</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500, marginTop: '0.25rem' }}>{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Institutional Methodology in Flow (Light & Breathable) */}
      <section className="section-flow" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #F1F5F9' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 4.5rem auto' }}
          >
            <span className="section-tag">
              {language === 'HI' ? "हमारा कार्यप्रणाली प्रोटोकॉल" : "Operational Methodology"}
            </span>
            <h2 className="section-title">
              {language === 'HI' ? "कैंसर नियंत्रण के 4 प्रमुख स्तंभ" : "The Four Pillars of Oncology Defense"}
            </h2>
            <p className="section-subtitle">
              {language === 'HI'
                ? "हम केवल जागरूकता तक सीमित नहीं हैं; हम प्रारंभिक जांच से लेकर विशेषज्ञ अस्पताल परामर्श और निरंतर फॉलो-अप तक एक संपूर्ण श्रृंखला का निर्माण करते हैं।"
                : "We bridge the critical gap between initial symptom awareness and institutional medical intervention through a streamlined, patient-first clinical pathway."}
            </p>
          </motion.div>

          <div className="grid-4" style={{ gap: '2rem' }}>
            {[
              { num: "01", title: language === 'HI' ? "जन जागरूकता" : "Public Awareness", desc: language === 'HI' ? "ग्रामीण एवं शहरी क्षेत्रों में कैंसर के प्रारंभिक लक्षणों की वैज्ञानिक जानकारी देना।" : "Educating communities on scientifically verified early warning indicators without panic." },
              { num: "02", title: language === 'HI' ? "प्रारंभिक पहचान" : "Diagnostic Triage", desc: language === 'HI' ? "4 आसान प्रश्नों के माध्यम से लक्षण मूल्यांकन और तत्काल ओपीडी जांच की सिफारिश।" : "Structured preliminary screening protocols to identify high-risk patients promptly." },
              { num: "03", title: language === 'HI' ? "नोडल रेफरल" : "Nodal Routing", desc: language === 'HI' ? "मरीज को सीधे चक्रपाणि या सरस्वती अस्पताल जैसे निकटतम विशेषज्ञ केंद्र से जोड़ना।" : "Direct referral linkage to accredited regional oncology centers." },
              { num: "04", title: language === 'HI' ? "निरंतर मार्गदर्शन" : "Continuous Guidance", desc: language === 'HI' ? "जांच रिपोर्ट के आधार पर रोगी के उपचार एवं फॉलो-अप में निरंतर सहायता प्रदान करना।" : "Ongoing assistance and coordination between patients and attending specialists." }
            ].map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -5, boxShadow: '0 20px 45px rgba(15,23,42,0.06)' }}
                style={{ padding: '2.5rem 2rem', backgroundColor: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', transition: 'all 0.25s ease' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.3rem 0.8rem', borderRadius: '9999px' }}>{p.num}</span>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></div>
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: 800 }}>{p.title}</h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Clinical Warning Signs in Flow */}
      <section className="section-flow" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'flex-start' }}>
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <span className="section-tag">
                {language === 'HI' ? "प्रारंभिक नैदानिक लक्षण" : "Clinical Warning Signs"}
              </span>
              <h2 className="section-title">
                {language === 'HI' ? "शरीर के 3 प्रमुख क्षेत्रों में बदलाव की पहचान करें" : "Recognizing Anatomical Warning Signs Early"}
              </h2>
              <p style={{ color: '#475569', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: 1.75 }}>
                {language === 'HI'
                  ? "कैंसर जब अपनी प्रारंभिक अवस्था में होता है, तो शरीर कुछ स्पष्ट संकेत देता है। यदि इनमें से कोई भी लक्षण 2 सप्ताह से अधिक बना रहे, तो बिना घबराए तुरंत चिकित्सकीय जांच कराएं।"
                  : "Oncology clinical guidelines emphasize that persistence of symptoms (>14 days) is the key differentiation factor. Select an anatomical area below to review specific medical indicators."}
              </p>

              {/* Clean Interactive Tab Selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
                {[
                  { id: 'oral', num: '01', label: language === 'HI' ? "मुख एवं गले का परीक्षण (Oral Cavity & Throat)" : "Oral Cavity & Throat Examination" },
                  { id: 'breast', num: '02', label: language === 'HI' ? "स्तन एवं बगल की जांच (Breast & Axilla)" : "Breast & Axillary Tissue Examination" },
                  { id: 'general', num: '03', label: language === 'HI' ? "सामान्य एवं पाचन लक्षण (Systemic Indicators)" : "Systemic & Gastrointestinal Symptoms" }
                ].map((t) => {
                  const isSelected = selectedSignTab === t.id;
                  return (
                    <motion.button
                      key={t.id}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setSelectedSignTab(t.id)}
                      style={{
                        width: '100%',
                        padding: '1.2rem 1.5rem',
                        textAlign: 'left',
                        fontFamily: 'Plus Jakarta Sans, sans-serif',
                        fontSize: '0.98rem',
                        fontWeight: isSelected ? 700 : 600,
                        backgroundColor: isSelected ? 'rgba(16, 185, 129, 0.1)' : '#F8FAFC',
                        color: isSelected ? '#059669' : '#334155',
                        border: '1px solid',
                        borderColor: isSelected ? '#10B981' : '#E2E8F0',
                        borderRadius: '16px',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: isSelected ? '#10B981' : '#64748B' }}>{t.num}.</span>
                        <span>{t.label}</span>
                      </div>
                      <ChevronRight size={18} color={isSelected ? "#10B981" : "#94A3B8"} />
                    </motion.button>
                  );
                })}
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('risk-calculator')}
                className="btn btn-secondary"
                style={{ width: '100%', padding: '1.1rem', fontSize: '0.95rem' }}
              >
                {language === 'HI' ? "→ स्व-परीक्षण टूल (Self-Check Tool) प्रारंभ करें" : "→ Launch Interactive Self-Check Tool"}
              </motion.button>
            </motion.div>

            {/* Selected Area Detail Card in Clean White */}
            <div style={{ position: 'relative' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSignTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  style={{ padding: '3rem 2.5rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 20px 50px rgba(15, 23, 42, 0.05)', background: '#F8FAFC' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.25rem', borderBottom: '1px solid #E2E8F0' }}>
                    <div style={{ width: '48px', height: '48px', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                      <Stethoscope size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', margin: 0, color: '#0F172A', fontWeight: 800 }}>{warningSigns[selectedSignTab].title}</h3>
                  </div>

                  <div style={{ marginBottom: '2.5rem' }}>
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.25rem' }}>
                      {language === 'HI' ? "प्रमुख नैदानिक लक्षण" : "Clinical Indicators"}
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      {warningSigns[selectedSignTab].symptoms.map((s, idx) => (
                        <motion.li 
                          key={idx} 
                          initial={{ opacity: 0, x: 15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.08 }}
                          style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '1.02rem', color: '#334155', lineHeight: 1.65 }}
                        >
                          <div style={{ width: '8px', height: '8px', backgroundColor: '#10B981', borderRadius: '50%', flexShrink: 0, marginTop: '8px' }}></div>
                          <span>{s}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1.5rem', borderRadius: '16px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <CheckCircle2 size={16} /> {language === 'HI' ? "चिकित्सकीय सिफारिश" : "Recommended Medical Action"}
                    </div>
                    <p style={{ fontSize: '0.96rem', color: '#334155', margin: 0, fontWeight: 500, lineHeight: 1.65 }}>
                      {warningSigns[selectedSignTab].action}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Founder Editorial Section in Flow */}
      <section className="section-flow" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #F1F5F9' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4.5rem', alignItems: 'center' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div style={{ padding: '0.85rem', borderRadius: '32px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: '0 25px 60px rgba(15, 23, 42, 0.06)', position: 'relative' }}>
                <img 
                  src="./dr-ajay-kumar.jpg" 
                  alt="Dr. Ajay Kumar (Senior Surgical Oncologist)" 
                  style={{ width: '100%', height: '520px', objectFit: 'cover', borderRadius: '24px', display: 'block', objectPosition: 'top' }}
                  onError={(e) => { e.target.src = './hero-gallery/hero-4.jpeg'; }}
                />
                <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem', background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(20px)', padding: '1.5rem', borderRadius: '20px', border: '1px solid #E2E8F0', boxShadow: '0 10px 25px rgba(15,23,42,0.08)' }}>
                  <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0F172A' }}>Dr. Ajay Kumar</div>
                  <div style={{ fontSize: '0.88rem', color: '#10B981', fontWeight: 700, marginTop: '2px' }}>MBBS, MS, MCh (Surgical Oncology) • Gold Medalist</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                    <Award size={15} color="#059669" /> Recipient of 'UP Ratna' & 'Kashi Ratna' State Honors
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="section-tag">
                {language === 'HI' ? "संस्थापक का संदेश एवं संकल्प" : "Mission Founder & Chief Advisor"}
              </span>
              <h2 className="section-title">
                {language === 'HI' ? "“एक डॉक्टर की पीड़ा से जन्मा एक संकल्प”" : "“Born From a Surgeon's Daily Clinical Reality”"}
              </h2>

              <blockquote style={{ fontSize: '1.12rem', fontStyle: 'italic', color: '#334155', borderLeft: '3px solid #10B981', paddingLeft: '1.5rem', marginBottom: '2.25rem', lineHeight: 1.75, background: '#FFFFFF', padding: '1.5rem', borderRadius: '0 16px 16px 0', border: '1px solid #E2E8F0', borderLeftWidth: '3px' }}>
                {language === 'HI'
                  ? "“अपने 15 वर्षों के ऑन्कोलॉजी अभ्यास में, मैंने हजारों मरीजों को केवल इसलिए खोते देखा क्योंकि वे बहुत देर से अस्पताल पहुंचे। कैंसर लाइलाज नहीं है, समस्या यह है कि जब तक मरीज हमारे पास आता है, तब तक बीमारी तीसरे या चौथे चरण में पहुंच चुकी होती है। हमारा लक्ष्य इसी देरी को समाप्त करना है।”"
                  : "“In my 15 years of oncology practice, the most heartbreaking reality is not the disease itself, but late arrival. Over 70% of patients reach us in stage III or IV simply due to lack of early symptom awareness. Cancer Aware Bharat was founded to eradicate this fatal diagnostic delay.”"}
              </blockquote>

              <p style={{ color: '#475569', fontSize: '1.02rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>
                {language === 'HI'
                  ? "डॉ. अजय कुमार वर्तमान में चक्रपाणि कैंसर अस्पताल (वाराणसी) के मुख्य ऑन्कोलॉजिस्ट हैं। उनके नेतृत्व में यह अभियान पूर्वी उत्तर प्रदेश के वाराणसी, मिर्जापुर और आस-पास के जिलों में 50 से अधिक स्वास्थ्य शिविरों का आयोजन कर चुका है।"
                  : "Under Dr. Kumar's academic direction, the mission integrates senior surgical and radiation oncologists from leading institutions to supervise free diagnostic camps across Varanasi, Mirzapur, and eastern Uttar Pradesh."}
              </p>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('about')}
                className="btn btn-primary"
                style={{ padding: '1.05rem 2.2rem', fontSize: '0.95rem' }}
              >
                {language === 'HI' ? "संपूर्ण मिशन विवरण व सलाहकार बोर्ड देखें" : "Read Full Mission Architecture & Advisory Board"} →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Empaneled Partner Hospitals in Clean Flow */}
      <section className="section-flow" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #F1F5F9' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div>
              <span className="section-tag">
                {language === 'HI' ? "सत्यापित अस्पताल नेटवर्क" : "Accredited Oncology Network"}
              </span>
              <h2 className="section-title" style={{ margin: 0 }}>
                {language === 'HI' ? "हमारे प्रमुख सहयोगी नोडल केंद्र" : "Empaneled Partner Medical Centers"}
              </h2>
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('hospitals')}
              className="btn btn-secondary"
              style={{ padding: '0.85rem 1.6rem', fontSize: '0.9rem' }}
            >
              {language === 'HI' ? "संपूर्ण निर्देशिका देखें (3 केंद्र) →" : "View Full Directory (3 Centers) →"}
            </motion.button>
          </div>

          <div className="grid-3" style={{ gap: '2rem' }}>
            {[
              {
                unit: "Varanasi Center",
                name: language === 'HI' ? "चक्रपाणि कैंसर एवं मल्टीस्पेशियलिटी हॉस्पिटल" : "Chakrapani Cancer Hospital & Research Center",
                city: "Varanasi",
                state: "Uttar Pradesh",
                address: "Bhikhari Pur, DLW Road, Varanasi 221004",
                head: "Dr. Ajay Kumar (Senior Oncologist)",
                status: "NABH Accredited Medical Center",
                img: "./gallery/gallery-9.jpeg"
              },
              {
                unit: "Chunar Center",
                name: language === 'HI' ? "सरस्वती हॉस्पिटल एवं कैंसर सेंटर" : "Saraswati Hospital & Oncology Center",
                city: "Chunar, Mirzapur",
                state: "Uttar Pradesh",
                address: "Kailashpur, Chunar Road, Mirzapur 231304",
                head: "Dr. Saraswati & Nodal Team",
                status: "Specialized Diagnostic Unit",
                img: "./gallery/gallery-2.jpeg"
              },
              {
                unit: "Kachhawan Center",
                name: language === 'HI' ? "चन्द्रावती देवी चिकित्सालय एवं डायग्नोस्टिक सेंटर" : "Chandrawati Devi Hospital & Diagnostic Center",
                city: "Kachhawan, Mirzapur",
                state: "Uttar Pradesh",
                address: "Kachhawan Market, Mirzapur 231501",
                head: "Dr. Pradeep Vishwakarma",
                status: "Primary Triage & Referral Center",
                img: "./gallery/gallery-6.jpeg"
              }
            ].map((h, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6, boxShadow: '0 20px 45px rgba(15,23,42,0.08)' }}
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', transition: 'all 0.25s ease' }}
              >
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={h.img} alt={h.name} style={{ width: '100%', height: '230px', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(12px)', color: '#0F172A', padding: '0.35rem 0.8rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, border: '1px solid #E2E8F0' }}>
                    {h.unit}
                  </div>
                </div>

                <div style={{ padding: '2rem 1.75rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#10B981', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{h.city}</div>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '0.85rem', lineHeight: 1.35, color: '#0F172A', fontWeight: 800 }}>{h.name}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748B', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                      <MapPin size={15} style={{ display: 'inline', marginRight: '6px', color: '#10B981' }} /> {h.address}
                    </p>
                  </div>

                  <div style={{ paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#059669' }}>{h.status}</span>
                    <motion.button 
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveTab('book-screening')}
                      className="btn btn-primary"
                      style={{ padding: '0.5rem 1.1rem', fontSize: '0.82rem' }}
                    >
                      {language === 'HI' ? "जांच बुक करें" : "Book OPD"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clean Luminous Call to Action in Flow */}
      <section style={{ 
        position: 'relative', 
        padding: '6.5rem 0', 
        textAlign: 'center', 
        overflow: 'hidden',
        backgroundColor: '#F8FAFC',
        borderTop: '1px solid #E2E8F0'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08, zIndex: 0 }}></div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(180deg, rgba(248, 250, 252, 0.92) 0%, rgba(241, 245, 249, 0.96) 100%)', zIndex: 1 }}></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="container" 
          style={{ maxWidth: '820px', position: 'relative', zIndex: 2 }}
        >
          <span className="section-tag">
            {language === 'HI' ? "ओपीडी परामर्श उपलब्ध" : "Primary Triage Appointment"}
          </span>
          <h2 style={{ fontSize: '3.2rem', color: '#0F172A', marginBottom: '1.25rem', fontWeight: 900, letterSpacing: '-0.03em' }}>
            {language === 'HI' ? "क्या आपके मन में कोई शंका या लक्षण है?" : "Do You Have Questions About a Symptom?"}
          </h2>
          <p style={{ fontSize: '1.15rem', color: '#475569', marginBottom: '3rem', lineHeight: 1.75 }}>
            {language === 'HI'
              ? "घबराएं नहीं। हमारे विशेषज्ञ अस्पतालों में प्राथमिक परामर्श और ओपीडी जांच उपलब्ध है। आज ही अपना समय आरक्षित करें।"
              : "Do not delay clinical evaluation out of anxiety. Schedule a preliminary consultation with our verified oncology partners today."}
          </p>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('book-screening')}
            className="btn btn-primary"
            style={{ padding: '1.2rem 2.8rem', fontSize: '1.05rem', boxShadow: '0 15px 35px rgba(16, 185, 129, 0.3)' }}
          >
            <Calendar size={20} /> {language === 'HI' ? "जांच अपॉइंटमेंट सुरक्षित करें" : "Reserve Your Screening Consultation"} →
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
