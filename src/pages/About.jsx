import React from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, Users, CheckCircle2, MapPin, Phone, Mail, ArrowRight, BookOpen, HeartHandshake, Stethoscope, Sparkles, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About({ setActiveTab }) {
  const { t, language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65 } }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '6rem', color: '#334155' }}>
      {/* 1. Clean Editorial Hero Header */}
      <section style={{ padding: '6rem 0 5.5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("./hero-gallery/hero-1.jpeg")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.06, zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: '860px' }}
          >
            <span className="section-tag">
              <ShieldCheck size={16} color="#10B981" /> {language === 'HI' ? "राष्ट्रीय स्वास्थ्य जागरूकता एवं रेफरल मिशन" : "National Oncology Awareness & Referral Mission"}
            </span>
            <h1 style={{ fontSize: '3.6rem', fontWeight: 900, lineHeight: 1.15, marginBottom: '1.35rem', color: '#0F172A', letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? "“एक डॉक्टर की पीड़ा से जन्मा एक राष्ट्रीय संकल्प”" : "“Born from a Surgeon's Daily Clinical Reality”"}
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#475569', lineHeight: 1.75, margin: 0 }}>
              {language === 'HI'
                ? "कैंसर अवेयर भारत की शुरुआत कोई सामान्य संस्था बनाने के लिए नहीं हुई थी। यह एक सर्जन के उस दैनिक अनुभव का परिणाम है जब वह देखता है कि 70% से अधिक कैंसर रोगी केवल जानकारी के अभाव में बीमारी के अंतिम चरणों में अस्पताल पहुंचते हैं।"
                : "Cancer Aware Bharat was established to address a critical structural failure in public oncology care: over 70% of cancer diagnoses occur in late stages (III and IV) solely due to delayed symptom recognition and lack of structured primary referral pathways."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Founder Editorial Spotlight */}
      <section style={{ padding: '7rem 0', borderBottom: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '5rem', alignItems: 'center' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: -35 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
            >
              <div style={{ padding: '1rem', borderRadius: '32px', border: '1px solid #E2E8F0', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.08)', background: '#F8FAFC', position: 'relative' }}>
                <img 
                  src="./dr-ajay-kumar.jpg" 
                  alt="Dr. Ajay Kumar (Senior Surgical Oncologist)" 
                  style={{ width: '100%', height: '520px', objectFit: 'cover', borderRadius: '24px', display: 'block', objectPosition: 'top' }}
                  onError={(e) => { e.target.src = './hero-gallery/hero-4.jpeg'; }}
                />
                <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem', background: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(20px)', padding: '1.75rem', borderRadius: '20px', border: '1px solid #E2E8F0', boxShadow: '0 15px 35px rgba(15, 23, 42, 0.08)' }}>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0F172A' }}>Dr. Ajay Kumar</div>
                  <div style={{ fontSize: '0.9rem', color: '#059669', fontWeight: 700, marginTop: '4px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>MBBS, MS, MCh (Surgical Oncology) • Gold Medalist</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                    <Award size={16} color="#10B981" /> Recipient of 'UP Ratna' & 'Kashi Ratna' State Honors
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.2 }}
            >
              <span className="section-tag" style={{ marginBottom: '1rem' }}>
                {language === 'HI' ? "संस्थापक का संदेश" : "Founding Director's Address"}
              </span>
              <h2 style={{ fontSize: '2.8rem', marginBottom: '1.5rem', color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 900, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {language === 'HI' ? "हम देरी से होने वाली मौतों को क्यों नहीं रोक पा रहे?" : "Why Do We Continue to Lose Lives to Diagnostic Delay?"}
              </h2>

              <blockquote style={{ fontSize: '1.15rem', fontStyle: 'italic', color: '#1E293B', borderLeft: '4px solid #10B981', paddingLeft: '1.75rem', marginBottom: '2.5rem', lineHeight: 1.75, background: 'rgba(16, 185, 129, 0.05)', padding: '1.75rem', borderRadius: '0 20px 20px 0' }}>
                {language === 'HI'
                  ? "“अपने ऑन्कोलॉजी अभ्यास के दौरान जब मैं किसी युवा मरीज को यह बताता हूँ कि अब बीमारी पूरे शरीर में फैल चुकी है, तो सबसे दुखद बात यह होती है कि उनके मुंह में वह छाला या गांठ 6 महीने से थी। लोग डर, झिझक या गलत मार्गदर्शन के कारण डॉक्टर के पास नहीं जाते। कैंसर अवेयर भारत का एकमात्र लक्ष्य इसी झिझक को तोड़ना और प्रारंभिक जांच को हर नागरिक के लिए सुलभ बनाना है।”"
                  : "“In my daily oncological surgical practice, the hardest moment is informing a family that a tumor has metastasized beyond curative resection—when the primary lesion was visible as a minor oral ulcer or painless nodule 6 months prior. Fear, social stigma, and lack of triage direction cause this delay. Our mission is to dismantle these barriers through clinical education and zero-cost primary OPD triage.”"}
              </blockquote>

              <p style={{ color: '#475569', fontSize: '1.08rem', marginBottom: '2.75rem', lineHeight: 1.7 }}>
                {language === 'HI'
                  ? "डॉ. अजय कुमार ने अपने साथियों के साथ मिलकर इस मिशन की शुरुआत की। आज चक्रपाणि कैंसर अस्पताल (वाराणसी), सरस्वती अस्पताल (चुनार, मिर्जापुर) और चन्द्रावती देवी चिकित्सालय (कछवां, मिर्जापुर) जैसे प्रमुख संस्थान इस नेटवर्क के नोडल केंद्र के रूप में कार्य कर रहे हैं।"
                  : "Collaborating with senior academic faculty across eastern Uttar Pradesh, Dr. Kumar established standardized clinical referral links. Participating nodal centers commit dedicated beds and subsidized diagnostic slots daily for patients routed through this registry."}
              </p>

              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab('hospitals')}
                  style={{ padding: '1.1rem 2.5rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)', fontSize: '1rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {language === 'HI' ? "सत्यापित अस्पताल निर्देशिका देखें" : "Explore Empaneled Directory"} →
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Advisory Board Section */}
      <section style={{ padding: '7rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 4.5rem auto' }}
          >
            <span className="section-tag">{language === 'HI' ? "विशेषज्ञ बोर्ड" : "Oncology Advisory Leadership"}</span>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.25rem', color: '#0F172A', fontWeight: 900, letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{language === 'HI' ? "हमारे मार्गदर्शन एवं परामर्शदाता" : "Medical & Surgical Advisory Board"}</h2>
            <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: 1.7 }}>
              {language === 'HI'
                ? "हमारे अभियान का निर्देशन भारतीय चिकित्सा परिषद और प्रतिष्ठित ऑन्कोलॉजी संस्थानों के अनुभवी विशेषज्ञों द्वारा किया जाता है।"
                : "All clinical protocols, symptom checklists, and patient triage pathways are supervised by accredited oncologists and surgical directors."}
            </p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid-3" style={{ gap: '2.5rem' }}>
            {[
              {
                roleTitle: language === 'HI' ? "मुख्य ऑन्कोलॉजिस्ट व संस्थापक" : "Mission Director & Chief Surgeon",
                name: "Dr. Ajay Kumar",
                cred: "MBBS, MS, MCh Surgical Oncology • Gold Medalist",
                hosp: "Chakrapani Cancer Hospital & Research Center, Varanasi",
                desc: language === 'HI' ? "15+ वर्षों का अनुभव, हजारों सफल कैंसर सर्जरी एवं पूर्वी यूपी में व्यापक ग्रामीण स्वास्थ्य जागरूकता अभियानों का नेतृत्व।" : "Senior surgical oncologist specializing in head & neck, breast, and gastrointestinal oncology. Directs regional outreach programs.",
                color: "#10B981"
              },
              {
                roleTitle: language === 'HI' ? "वरिष्ठ चिकित्सा सलाहकार" : "Senior Medical Director & Co-Chair",
                name: "Dr. Saraswati",
                cred: "MD, Senior Medical Oncologist",
                hosp: "Saraswati Hospital & Oncology Center, Chunar",
                desc: language === 'HI' ? "महिला कैंसर (स्तन व गर्भाशय ग्रीवा) की प्रारंभिक पहचान और निवारक ऑन्कोलॉजी में विशेष योगदान।" : "Specializes in preventive gynecological oncology, community screening initiatives, and palliative care administration.",
                color: "#059669"
              },
              {
                roleTitle: language === 'HI' ? "निदेशक, प्राथमिक जांच नेटवर्क" : "Director, Diagnostic Triage Network",
                name: "Dr. Pradeep Vishwakarma",
                cred: "MS, Senior Diagnostic Surgeon",
                hosp: "Chandrawati Devi Hospital, Kachhawan, Mirzapur",
                desc: language === 'HI' ? "ग्रामीण और कस्बाई क्षेत्रों में प्राथमिक कैंसर बायोप्सी, ओरल स्क्रीनिंग और त्वरित रोगी रेफरल प्रणाली के विशेषज्ञ।" : "Leads district-level diagnostic triage protocols, oral cancer screening camps, and preliminary surgical evaluations.",
                color: "#0284C7"
              }
            ].map((doc, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: '0 25px 60px rgba(15, 23, 42, 0.08)' }}
                style={{ padding: '2.5rem', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF', borderRadius: '24px', transition: 'all 0.25s ease', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}
              >
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: doc.color, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.85rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {doc.roleTitle}
                  </div>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '0.45rem', color: '#0F172A', letterSpacing: '-0.02em', fontWeight: 900 }}>{doc.name}</h3>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#64748B', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid #F1F5F9', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {doc.cred}
                  </div>
                  <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.65, marginBottom: '2rem' }}>
                    {doc.desc}
                  </p>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.6rem', backgroundColor: '#F8FAFC', padding: '1rem 1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                  <Building2 size={18} color={doc.color} style={{ flexShrink: 0 }} />
                  <span>{doc.hosp}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section style={{ 
        position: 'relative', 
        padding: '7rem 0', 
        textAlign: 'center', 
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        color: '#FFFFFF'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.1, zIndex: 0 }}></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="container" 
          style={{ maxWidth: '840px', position: 'relative', zIndex: 2 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF', padding: '0.5rem 1.2rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 800, marginBottom: '1.5rem' }}>
            <Sparkles size={16} /> {language === 'HI' ? "सहयोग एवं परामर्श नेटवर्क" : "Collaboration & Intake Network"}
          </div>
          <h2 style={{ fontSize: '3.4rem', color: '#FFFFFF', marginBottom: '1.25rem', fontWeight: 900, letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {language === 'HI' ? "हमारे मिशन से जुड़ें या परामर्श लें" : "Connect With Our Medical Network"}
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#ECFDF5', marginBottom: '3rem', lineHeight: 1.7 }}>
            {language === 'HI'
              ? "यदि आप किसी अस्पताल के प्रतिनिधि हैं या एक जागरूक नागरिक के रूप में स्वास्थ्य शिविर आयोजित करवाना चाहते हैं, तो हमसे संपर्क करें।"
              : "Whether you are seeking subsidized diagnostic triage or representing a healthcare institution seeking empanelment, our registry coordinators are ready to assist."}
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button 
              whileHover={{ scale: 1.03, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab('book-screening')}
              style={{ backgroundColor: '#FFFFFF', color: '#059669', padding: '1.2rem 2.75rem', fontSize: '1rem', fontWeight: 900, borderRadius: '9999px', border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {language === 'HI' ? "निःशुल्क ओपीडी अपॉइंटमेंट बुक करें" : "Book Subsidized OPD Appointment"} →
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.25)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab('hospitals')}
              style={{ padding: '1.2rem 2.5rem', fontSize: '1rem', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.15)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)', fontWeight: 800, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {language === 'HI' ? "अस्पताल निर्देशिका देखें" : "View Nodal Centers"}
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
