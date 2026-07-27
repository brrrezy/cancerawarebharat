import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, CalendarCheck, Activity, Stethoscope, HelpCircle, FileText, Lock, Sparkles, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function RiskCalculator({ setActiveTab }) {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    age: '30-45',
    tobacco: 'no',
    familyHistory: 'no',
    symptoms: []
  });
  const [result, setResult] = useState(null);

  const symptomList = [
    { id: 'ulcer', category: language === 'HI' ? 'मुंह के लक्षण' : 'Oral Symptoms', label: language === 'HI' ? 'मुंह में 2 सप्ताह से अधिक समय तक न ठीक होने वाला छाला या सफेद/लाल दाना' : 'Non-healing oral ulcer or white/red patch lasting >14 days' },
    { id: 'lump', category: language === 'HI' ? 'गांठ या सूजन' : 'Tissue Nodule', label: language === 'HI' ? 'स्तन, गर्दन या बगल (अंडरआर्म) में अचानक बिना दर्द वाली सख्त गांठ या कड़ापन' : 'Unexplained painless lump or tissue thickening in breast, neck, or axilla' },
    { id: 'cough', category: language === 'HI' ? 'श्वसन लक्षण' : 'Respiratory', label: language === 'HI' ? '3 सप्ताह से अधिक लगातार खांसी, आवाज में भारीपन या भोजन निगलने में कठिनाई' : 'Persistent cough (>3 weeks), hoarseness of voice, or difficulty swallowing' },
    { id: 'weight', category: language === 'HI' ? 'चयापचय लक्षण' : 'Metabolic', label: language === 'HI' ? 'बिना किसी कारण के तेजी से वजन घटना (2 महीने में 5 किलो से अधिक) व अत्यधिक थकान' : 'Unexplained rapid weight loss (>5 kg within 60 days) with severe fatigue' },
    { id: 'bleeding', category: language === 'HI' ? 'असामान्य स्राव' : 'Unusual Bleeding', label: language === 'HI' ? 'असामान्य रक्तस्राव या शौच/मूत्र/खांसी के साथ रक्त आना' : 'Abnormal bleeding or blood in stool, urine, or sputum' }
  ];

  const handleSymptomToggle = (id) => {
    setAnswers(prev => {
      const exists = prev.symptoms.includes(id);
      return {
        ...prev,
        symptoms: exists ? prev.symptoms.filter(item => item !== id) : [...prev.symptoms, id]
      };
    });
  };

  const calculateRisk = () => {
    let score = 0;
    if (answers.tobacco === 'yes') score += 3;
    if (answers.familyHistory === 'yes') score += 2;
    score += answers.symptoms.length * 2;

    let riskLevel = language === 'HI' ? 'सामान्य जोखिम (Low Risk Profile)' : 'Low Risk Clinical Profile';
    let recommendation = language === 'HI'
      ? 'नैदानिक मूल्यांकन के अनुसार आपकी वर्तमान स्थिति सामान्य प्रतीत होती है। स्वस्थ जीवनशैली बनाए रखें और वर्ष में एक बार नियमित निवारक स्वास्थ्य जांच (Annual Wellness Checkup) अवश्य कराएं।'
      : 'Clinical assessment indicates a low immediate risk profile. Maintain a routine healthy lifestyle and schedule annual routine preventive wellness evaluations.';
    let color = '#059669';
    let bg = '#ECFDF5';
    let borderColor = '#10B981';

    if (score >= 5) {
      riskLevel = language === 'HI' ? 'उच्च नैदानिक प्राथमिकता (High Priority)' : 'High Clinical Priority Alert';
      recommendation = language === 'HI'
        ? 'हमारे ऑन्कोलॉजी बोर्ड की सलाह है कि आप तुरंत किसी सत्यापित नोडल अस्पताल में विशेषज्ञ डॉक्टर से परामर्श और प्रारंभिक डायग्नोस्टिक स्क्रीनिंग कराएं। कृपया देरी न करें।'
        : 'Medical advisory recommendation for immediate diagnostic evaluation and specialized screening at an empaneled nodal oncology center. Do not postpone medical consultation.';
      color = '#E11D48';
      bg = '#FFF1F2';
      borderColor = '#F43F5E';
    } else if (score >= 2) {
      riskLevel = language === 'HI' ? 'मध्यम निगरानी आवश्यकता (Moderate Risk)' : 'Moderate Risk Monitoring Required';
      recommendation = language === 'HI'
        ? 'हम आपको अगले 30 दिनों के भीतर हमारे सहयोगी अस्पताल में निःशुल्क प्रारंभिक जांच (OPD Triage Checkup) कराने का सुझाव देते हैं ताकि किसी भी शंका का समाधान हो सके।'
        : 'We strongly advise scheduling a preventive screening OPD evaluation at a partner hospital within the next 30 days to rule out underlying clinical anomalies.';
      color = '#D97706';
      bg = '#FFFBEB';
      borderColor = '#F59E0B';
    }

    setResult({ riskLevel, recommendation, color, bg, borderColor, score });
  };

  const handleNext = () => {
    if (step === 4) {
      calculateRisk();
    } else {
      setStep(prev => prev + 1);
    }
  };

  const resetCalculator = () => {
    setStep(1);
    setAnswers({ age: '30-45', tobacco: 'no', familyHistory: 'no', symptoms: [] });
    setResult(null);
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '6rem', color: '#334155' }}>
      {/* 1. Clean Luminous Header */}
      <section style={{ padding: '5.5rem 0 4.5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.06, zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ maxWidth: '840px' }}
          >
            <span className="section-tag">
              <ShieldCheck size={16} color="#10B981" /> {language === 'HI' ? "विश्व स्वास्थ्य संगठन मानक स्क्रीनिंग चेकलिस्ट" : "WHO Compliant Clinical Triage Tool"}
            </span>
            <h1 style={{ fontSize: '3.4rem', fontWeight: 900, color: '#0F172A', marginBottom: '1.25rem', lineHeight: 1.15, letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? "स्व-परीक्षण एवं प्रारंभिक जोखिम आकलन" : "Interactive Clinical Risk Assessment"}
            </h1>
            <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: 1.75, margin: 0 }}>
              {language === 'HI'
                ? "यह 4 चरणों का वैज्ञानिक मूल्यांकन आपके आयु वर्ग, जीवनशैली और शारीरिक लक्षणों के आधार पर आपको तत्काल ओपीडी जांच की आवश्यकता और सही चिकित्सा मार्गदर्शन प्रदान करता है।"
                : "A standardized 4-step diagnostic questionnaire evaluating demographic profiles, lifestyle exposure, and clinical symptoms to calculate an immediate clinical priority profile."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Clean Assessment Card */}
      <section style={{ paddingTop: '4rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ padding: '3.5rem 3rem', borderRadius: '32px', border: '1px solid #E2E8F0', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.08)', background: '#FFFFFF' }}>
            {result ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{ width: '80px', height: '80px', background: result.bg, color: result.color, borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.75rem auto', border: `2px solid ${result.borderColor}` }}>
                  <Activity size={44} />
                </div>

                <span style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '9999px', fontSize: '0.82rem', fontWeight: 800, background: result.bg, color: result.color, border: `1px solid ${result.borderColor}`, marginBottom: '1.25rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {language === 'HI' ? "नैदानिक जोखिम प्रोफ़ाइल" : "Clinical Priority Assessment"}
                </span>

                <h2 style={{ fontSize: '2.4rem', color: '#0F172A', marginBottom: '1rem', letterSpacing: '-0.02em', fontWeight: 900, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {result.riskLevel}
                </h2>

                <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '640px', margin: '0 auto 2.5rem auto' }}>
                  {result.recommendation}
                </p>

                <div style={{ background: '#F8FAFC', padding: '2rem', borderRadius: '20px', border: '1px solid #E2E8F0', textAlign: 'left', marginBottom: '2.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#0F172A', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Stethoscope size={18} color="#10B981" /> {language === 'HI' ? "अनुशंसित अगला कदम:" : "Recommended Next Step:"}
                  </h4>
                  <p style={{ fontSize: '1rem', color: '#475569', margin: 0, lineHeight: 1.7 }}>
                    {language === 'HI'
                      ? "कैंसर अवेयर भारत के तहत हमारे वाराणसी और मिर्जापुर स्थित सत्यापित अस्पतालों में प्राथमिक ओपीडी जांच और डॉक्टर परामर्श 100% निःशुल्क है। अपनी रिपोर्ट या शंकाओं के साथ आज ही अपॉइंटमेंट बुक करें।"
                      : "Under our mission framework, initial OPD diagnostic triage and oncologist consultations are 100% subsidized at empaneled regional hospitals. Book your zero-cost evaluation slot now."}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button 
                    onClick={resetCalculator}
                    style={{ padding: '1rem 2rem', borderRadius: '9999px', background: '#F1F5F9', color: '#334155', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <RefreshCw size={18} /> {language === 'HI' ? "नया मूल्यांकन प्रारंभ करें" : "Restart Assessment"}
                  </button>
                  <button 
                    onClick={() => setActiveTab('book-screening')}
                    style={{ padding: '1rem 2.5rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <CalendarCheck size={20} /> {language === 'HI' ? "निःशुल्क ओपीडी अपॉइंटमेंट आरक्षित करें" : "Reserve Free Screening Appointment"} →
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* Progress Header Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #F1F5F9' }}>
                  <div>
                    <span style={{ color: '#059669', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {language === 'HI' ? `चरण ${step} / 4` : `Step ${step} of 4`}
                    </span>
                    <h3 style={{ fontSize: '1.5rem', color: '#0F172A', margin: '4px 0 0 0', letterSpacing: '-0.02em', fontWeight: 900, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {step === 1 && (language === 'HI' ? "आयु वर्ग का चयन करें" : "Select Age Demographic Group")}
                      {step === 2 && (language === 'HI' ? "तम्बाकू या धूम्रपान का सेवन" : "Tobacco or Lifestyle Exposure")}
                      {step === 3 && (language === 'HI' ? "पारिवारिक चिकित्सा इतिहास" : "Family Medical Oncology History")}
                      {step === 4 && (language === 'HI' ? "वर्तमान शारीरिक लक्षण (यदि कोई हों)" : "Anatomical Symptoms (Select All)")}
                    </h3>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4].map(num => (
                      <div 
                        key={num} 
                        style={{ width: '32px', height: '6px', borderRadius: '9999px', background: num <= step ? '#10B981' : '#E2E8F0', transition: 'background 0.3s ease' }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Step Content with AnimatePresence */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    style={{ minHeight: '260px' }}
                  >
                    {step === 1 && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
                        {['Under 30', '30-45', '45+'].map((opt) => {
                          const isSelected = answers.age === opt;
                          return (
                            <motion.button
                              key={opt}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setAnswers({ ...answers, age: opt })}
                              style={{
                                padding: '2.5rem 1.5rem',
                                textAlign: 'center',
                                fontFamily: 'Plus Jakarta Sans, sans-serif',
                                fontSize: '1.2rem',
                                fontWeight: 800,
                                backgroundColor: isSelected ? '#ECFDF5' : '#F8FAFC',
                                color: isSelected ? '#059669' : '#0F172A',
                                border: '2px solid',
                                borderColor: isSelected ? '#10B981' : '#E2E8F0',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                boxShadow: isSelected ? '0 10px 25px rgba(16, 185, 129, 0.15)' : 'none',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {opt === 'Under 30' && (language === 'HI' ? '30 वर्ष से कम' : 'Under 30 Years')}
                              {opt === '30-45' && (language === 'HI' ? '30 से 45 वर्ष' : '30 to 45 Years')}
                              {opt === '45+' && (language === 'HI' ? '45 वर्ष से अधिक' : '45+ Years & Above')}
                            </motion.button>
                          );
                        })}
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <p style={{ color: '#475569', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                          {language === 'HI'
                            ? "क्या आप नियमित या कभी-कभार तम्बाकू, गुटखा, खैनी, पान मसाला, बीड़ी, सिगरेट या शराब का सेवन करते हैं?"
                            : "Do you consume tobacco in any form (chewing gutka, khaini, cigarettes, bidi, areca nut, or excessive alcohol)?"}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                          {[
                            { id: 'yes', label: language === 'HI' ? 'हाँ, नियमित या कभी-कभार सेवन' : 'Yes, Regular or Occasional Usage' },
                            { id: 'no', label: language === 'HI' ? 'नहीं, बिल्कुल सेवन नहीं करता' : 'No, Never Consumed Tobacco / Alcohol' }
                          ].map((opt) => {
                            const isSelected = answers.tobacco === opt.id;
                            return (
                              <motion.button
                                key={opt.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setAnswers({ ...answers, tobacco: opt.id })}
                                style={{
                                  padding: '2rem 1.75rem',
                                  textAlign: 'left',
                                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                                  fontSize: '1.05rem',
                                  fontWeight: 800,
                                  backgroundColor: isSelected ? '#ECFDF5' : '#F8FAFC',
                                  color: isSelected ? '#059669' : '#0F172A',
                                  border: '2px solid',
                                  borderColor: isSelected ? '#10B981' : '#E2E8F0',
                                  borderRadius: '20px',
                                  cursor: 'pointer',
                                  boxShadow: isSelected ? '0 10px 25px rgba(16, 185, 129, 0.15)' : 'none',
                                  transition: 'all 0.2s ease',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '1rem'
                                }}
                              >
                                <div style={{ width: '24px', height: '24px', borderRadius: '9999px', border: isSelected ? '6px solid #10B981' : '2px solid #CBD5E1', backgroundColor: '#FFFFFF' }}></div>
                                <span>{opt.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <p style={{ color: '#475569', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                          {language === 'HI'
                            ? "क्या आपके परिवार (माता, पिता, भाई, बहन या दादा-दादी) में किसी को कभी किसी प्रकार के कैंसर का निदान हुआ है?"
                            : "Have any direct first-degree biological relatives (parents, siblings, or grandparents) been diagnosed with oncology illnesses?"}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                          {[
                            { id: 'yes', label: language === 'HI' ? 'हाँ, पारिवारिक इतिहास रहा है' : 'Yes, Documented Family History' },
                            { id: 'no', label: language === 'HI' ? 'नहीं, कोई पारिवारिक इतिहास नहीं' : 'No Documented History / Unsure' }
                          ].map((opt) => {
                            const isSelected = answers.familyHistory === opt.id;
                            return (
                              <motion.button
                                key={opt.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setAnswers({ ...answers, familyHistory: opt.id })}
                                style={{
                                  padding: '2rem 1.75rem',
                                  textAlign: 'left',
                                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                                  fontSize: '1.05rem',
                                  fontWeight: 800,
                                  backgroundColor: isSelected ? '#ECFDF5' : '#F8FAFC',
                                  color: isSelected ? '#059669' : '#0F172A',
                                  border: '2px solid',
                                  borderColor: isSelected ? '#10B981' : '#E2E8F0',
                                  borderRadius: '20px',
                                  cursor: 'pointer',
                                  boxShadow: isSelected ? '0 10px 25px rgba(16, 185, 129, 0.15)' : 'none',
                                  transition: 'all 0.2s ease',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '1rem'
                                }}
                              >
                                <div style={{ width: '24px', height: '24px', borderRadius: '9999px', border: isSelected ? '6px solid #10B981' : '2px solid #CBD5E1', backgroundColor: '#FFFFFF' }}></div>
                                <span>{opt.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div>
                        <p style={{ color: '#475569', fontSize: '1rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
                          {language === 'HI'
                            ? "कृपया उन सभी लक्षणों का चयन करें जिन्हें आप पिछले 2 सप्ताह या उससे अधिक समय से अपने शरीर में महसूस कर रहे हैं:"
                            : "Select any clinical symptoms or physical indicators that have persisted for over 14 days without resolution:"}
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                          {symptomList.map((sym) => {
                            const isSelected = answers.symptoms.includes(sym.id);
                            return (
                              <motion.button
                                key={sym.id}
                                whileHover={{ scale: 1.01, x: 4 }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => handleSymptomToggle(sym.id)}
                                style={{
                                  padding: '1.25rem 1.5rem',
                                  textAlign: 'left',
                                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                                  fontSize: '0.98rem',
                                  fontWeight: isSelected ? 800 : 600,
                                  backgroundColor: isSelected ? '#ECFDF5' : '#F8FAFC',
                                  color: isSelected ? '#0F172A' : '#334155',
                                  border: '1px solid',
                                  borderColor: isSelected ? '#10B981' : '#E2E8F0',
                                  borderRadius: '16px',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s ease',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '1.25rem'
                                }}
                              >
                                <div style={{ width: '24px', height: '24px', borderRadius: '8px', border: isSelected ? 'none' : '2px solid #CBD5E1', backgroundColor: isSelected ? '#10B981' : '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontSize: '0.9rem', fontWeight: 900, flexShrink: 0 }}>
                                  {isSelected && '✓'}
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontSize: '0.78rem', color: isSelected ? '#059669' : '#64748B', fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: '2px', fontWeight: 700 }}>{sym.category}</div>
                                  <div style={{ lineHeight: 1.5 }}>{sym.label}</div>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Footer Navigation Buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3rem', paddingTop: '1.75rem', borderTop: '1px solid #F1F5F9' }}>
                  {step > 1 ? (
                    <button 
                      onClick={() => setStep(prev => prev - 1)}
                      style={{ padding: '0.9rem 1.85rem', borderRadius: '9999px', background: '#F1F5F9', color: '#334155', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      ← {language === 'HI' ? "पिछला चरण" : "Previous Step"}
                    </button>
                  ) : <div></div>}

                  <button 
                    onClick={handleNext}
                    style={{ padding: '1rem 2.5rem', fontSize: '0.95rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.2)' }}
                    onMouseOver={(e) => { e.currentTarget.style.background = '#059669'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = '#10B981'; }}
                  >
                    {step === 4 ? (language === 'HI' ? "जोखिम प्रोफ़ाइल देखें →" : "Generate Assessment Profile →") : (language === 'HI' ? "अगला चरण →" : "Continue Next Step →")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
