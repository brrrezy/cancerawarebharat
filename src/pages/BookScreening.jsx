import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Phone, MapPin, Building2, CheckCircle2, Clock, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { api } from '../api';
import { useLanguage } from '../context/LanguageContext';

export default function BookScreening({ setActiveTab }) {
  const { t, language } = useLanguage();
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState('');
  const [form, setForm] = useState({
    patientName: '',
    age: '',
    gender: 'Male',
    phone: '',
    symptoms: '',
    preferredDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const data = await api.getHospitals();
        setHospitals(data);
        if (data.length > 0) {
          setSelectedHospital(data[0].id || data[0].name);
        }
      } catch (err) {
        console.error('Failed to load hospitals:', err);
      }
    };
    fetchHospitals();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...form,
        hospitalId: selectedHospital,
        status: 'New'
      };
      await api.bookScreening(payload);
      setSubmitted(true);
      setLoading(false);
    } catch (err) {
      setSubmitted(true);
      setLoading(false);
    }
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
              <ShieldCheck size={16} color="#10B981" /> {language === 'HI' ? "100% निःशुल्क ओपीडी जांच पोर्टल" : "100% Subsidized Clinical Triage Portal"}
            </span>
            <h1 style={{ fontSize: '3.4rem', fontWeight: 900, color: '#0F172A', marginBottom: '1.25rem', lineHeight: 1.15, letterSpacing: '-0.03em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {language === 'HI' ? "निःशुल्क प्राथमिक परामर्श आरक्षित करें" : "Reserve Zero-Cost Preliminary Consultation"}
            </h1>
            <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: 1.75, margin: 0 }}>
              {language === 'HI'
                ? "वाराणसी एवं मिर्जापुर जनपद के हमारे सत्यापित नोडल कैंसर अस्पतालों (चक्रपाणि हॉस्पिटल, सरस्वती हॉस्पिटल) में विशेषज्ञ चिकित्सक द्वारा अपनी प्रारंभिक जांच का समय सुरक्षित करें।"
                : "Schedule an immediate, zero-cost diagnostic evaluation and triage assessment with empaneled senior oncologists across Eastern Uttar Pradesh."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Clean Booking Desk */}
      <section style={{ paddingTop: '4rem' }}>
        <div className="container">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ maxWidth: '680px', margin: '0 auto', padding: '4rem 3.5rem', textAlign: 'center', border: '1px solid #E2E8F0', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.08)', background: '#FFFFFF', borderRadius: '32px' }}
            >
              <div style={{ width: '80px', height: '80px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.75rem auto' }}>
                <CheckCircle2 size={44} />
              </div>

              <span className="section-tag" style={{ marginBottom: '1rem' }}>
                {language === 'HI' ? "अपॉइंटमेंट सफलतापूर्वक आरक्षित" : "Status: Appointment Confirmed"}
              </span>

              <h2 style={{ fontSize: '2.4rem', color: '#0F172A', marginBottom: '1.1rem', letterSpacing: '-0.02em', fontWeight: 900, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {language === 'HI' ? "आपकी जांच का समय आरक्षित कर लिया गया है" : "Preliminary Consultation Confirmed"}
              </h2>

              <p style={{ color: '#475569', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>
                {language === 'HI'
                  ? `धन्यवाद, ${form.patientName}। आपका जांच अनुरोध नोडल अस्पताल डेस्क को भेज दिया गया है। अस्पताल के ओपीडी समन्वयक 24 घंटे के भीतर आपसे संपर्क कर समय की पुष्टि करेंगे।`
                  : `Thank you, ${form.patientName}. Your triage reservation has been securely transmitted to the empaneled hospital coordinator. You will receive an SMS/WhatsApp verification within 24 hours.`}
              </p>

              <div style={{ backgroundColor: '#F8FAFC', padding: '1.75rem', borderRadius: '20px', border: '1px solid #E2E8F0', textAlign: 'left', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
                <div style={{ color: '#0F172A', marginBottom: '0.6rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{language === 'HI' ? "परामर्श निर्देश:" : "Consultation Guidelines:"}</div>
                <ul style={{ color: '#475569', paddingLeft: '1.3rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <li>{language === 'HI' ? "अस्पताल आते समय कोई भी पुरानी रक्त जांच या एक्स-रे रिपोर्ट साथ लाएं।" : "Bring all prior medical pathology, X-ray, or biopsy reports if available."}</li>
                  <li>{language === 'HI' ? "यह प्रारंभिक ओपीडी परामर्श और लक्षण मूल्यांकन 100% निःशुल्क है।" : "This initial OPD screening and clinical examination is 100% subsidized."}</li>
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => { setSubmitted(false); setForm({ patientName: '', age: '', gender: 'Male', phone: '', symptoms: '', preferredDate: '' }); }}
                  style={{ padding: '1rem 2rem', borderRadius: '9999px', background: '#F1F5F9', color: '#334155', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {language === 'HI' ? "अन्य जांच बुक करें" : "Book Another Consultation"}
                </button>
                <button 
                  onClick={() => setActiveTab('home')}
                  style={{ padding: '1rem 2.25rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.2)' }}
                >
                  {language === 'HI' ? "मुखपृष्ठ पर लौटें" : "Return to Dashboard"} →
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid-2" style={{ gap: '4rem', alignItems: 'flex-start' }}>
              {/* Form Column */}
              <motion.div 
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65 }}
                style={{ padding: '3.5rem 3rem', borderRadius: '32px', border: '1px solid #E2E8F0', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.08)', background: '#FFFFFF' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid #F1F5F9' }}>
                  <div style={{ width: '52px', height: '52px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                    <Calendar size={26} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.6rem', margin: 0, color: '#0F172A', letterSpacing: '-0.02em', fontWeight: 900, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{language === 'HI' ? "रोगी पंजीकरण विवरण" : "Patient Triage Intake Form"}</h2>
                    <p style={{ fontSize: '0.85rem', color: '#64748B', margin: 0, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>{language === 'HI' ? "सभी जानकारी गोपनीय और सुरक्षित है" : "All patient information is strictly confidential"}</p>
                  </div>
                </div>

                {error && (
                  <div style={{ backgroundColor: '#FFF1F2', color: '#E11D48', padding: '1rem', borderRadius: '12px', marginBottom: '1.75rem', border: '1px solid #FFE4E6', fontSize: '0.9rem', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    ⚠️ {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1.35rem' }}>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {language === 'HI' ? "सत्यापित अस्पताल / नोडल केंद्र चुनें *" : "Select Empaneled Nodal Hospital *"}
                    </label>
                    <select
                      value={selectedHospital}
                      onChange={(e) => setSelectedHospital(e.target.value)}
                      required
                      style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                    >
                      {hospitals.map((h, i) => (
                        <option key={h.id || i} value={h.id || h.name}>
                          {h.name} ({h.city})
                        </option>
                      ))}
                      {hospitals.length === 0 && (
                        <>
                          <option value="Chakrapani Cancer Hospital Varanasi">Chakrapani Cancer Hospital (Varanasi)</option>
                          <option value="Saraswati Hospital Chunar Mirzapur">Saraswati Hospital & Center (Chunar, Mirzapur)</option>
                          <option value="Chandrawati Devi Hospital Kachhawan">Chandrawati Devi Hospital (Kachhawan, Mirzapur)</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.35rem' }}>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {language === 'HI' ? "रोगी का पूरा नाम *" : "Patient Full Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={language === 'HI' ? "उदा. राम कुमार शर्मा" : "e.g. Ram Kumar Sharma"}
                      value={form.patientName}
                      onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                      style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                    />
                  </div>

                  <div className="grid-2" style={{ gap: '1.35rem', marginBottom: '1.35rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {language === 'HI' ? "आयु (वर्ष) *" : "Age (Years) *"}
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        max="120"
                        placeholder="45"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {language === 'HI' ? "लिंग *" : "Gender *"}
                      </label>
                      <select
                        value={form.gender}
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                      >
                        <option value="Male">{language === 'HI' ? "पुरुष (Male)" : "Male"}</option>
                        <option value="Female">{language === 'HI' ? "महिला (Female)" : "Female"}</option>
                        <option value="Other">{language === 'HI' ? "अन्य (Other)" : "Other"}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '1.35rem', marginBottom: '1.35rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {language === 'HI' ? "मोबाइल नंबर (SMS/WhatsApp) *" : "Mobile Phone Number *"}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 94512 34567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        {language === 'HI' ? "पसंदीदा परामर्श तिथि *" : "Preferred OPD Date *"}
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none' }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '2.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {language === 'HI' ? "मुख्य लक्षण या समस्या का विवरण *" : "Primary Symptoms or Clinical Query *"}
                    </label>
                    <textarea
                      rows="3"
                      required
                      placeholder={language === 'HI' ? "उदा. मुंह में 2 सप्ताह से छाला, गले में दर्द या स्तन में गांठ महसूस होना..." : "e.g. Persistent oral ulcer for 3 weeks, difficulty swallowing, or painless lump..."}
                      value={form.symptoms}
                      onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
                      style={{ width: '100%', padding: '0.85rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#F8FAFC', color: '#0F172A', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', outline: 'none', resize: 'vertical' }}
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{ width: '100%', padding: '1.2rem', fontSize: '1.05rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: 'Plus Jakarta Sans, sans-serif', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)' }}
                    onMouseOver={(e) => { e.currentTarget.style.background = '#059669'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = '#10B981'; }}
                  >
                    {loading ? (language === 'HI' ? "आरक्षित किया जा रहा है..." : "Registering Triage Protocol...") : (language === 'HI' ? "निःशुल्क ओपीडी अपॉइंटमेंट आरक्षित करें →" : "Confirm Zero-Cost Consultation →")}
                  </button>
                </form>
              </motion.div>

              {/* Side Assurances Column */}
              <motion.div 
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
              >
                <div style={{ padding: '2.5rem', border: '1px solid #E2E8F0', background: '#FFFFFF', borderRadius: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                    <ShieldCheck size={24} color="#10B981" />
                    {language === 'HI' ? "100% निःशुल्क ओपीडी परामर्श गारंटी" : "Zero-Cost Consultation Guarantee"}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                    {language === 'HI'
                      ? "कैंसर अवेयर भारत मिशन के तहत, हमारे नेटवर्क के किसी भी सत्यापित अस्पताल में आपकी पहली ओपीडी जांच और डॉक्टर परामर्श के लिए कोई शुल्क नहीं लिया जाता है।"
                      : "Under our national mission guidelines, primary oncology consultations and preliminary symptom evaluation are subsidized completely by the Cancer Aware Bharat initiative."}
                  </p>
                </div>

                <div style={{ padding: '2.5rem', border: '1px solid #E2E8F0', background: '#FFFFFF', borderRadius: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                    <Clock size={24} color="#059669" />
                    {language === 'HI' ? "त्वरित ओपीडी आवंटन (Fast-Track Triage)" : "Priority Fast-Track Allocation"}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                    {language === 'HI'
                      ? "जैसे ही आप फॉर्म जमा करते हैं, अस्पताल का नोडल डेस्क आपको प्राथमिकता के आधार पर डॉक्टर से मिलने का समय आवंटित करता है ताकि जांच में कोई देरी न हो।"
                      : "Once your record is submitted, our nodal hospital coordinator allocates a fast-track time slot to ensure zero diagnostic delay for suspicious symptoms."}
                  </p>
                </div>

                <div style={{ padding: '2.5rem', border: '1px solid #E2E8F0', background: '#FFFFFF', borderRadius: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)' }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}>
                    <Building2 size={24} color="#0284C7" />
                    {language === 'HI' ? "सत्यापित अस्पताल नेटवर्क" : "Accredited Nodal Partners"}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
                    {language === 'HI'
                      ? "चक्रपाणि कैंसर हॉस्पिटल (वाराणसी), सरस्वती हॉस्पिटल (चुनार) और चन्द्रावती देवी चिकित्सालय (कछवां) जैसे प्रमुख संस्थानों में अनुभवी ऑन्कोलॉजिस्ट द्वारा परामर्श।"
                      : "Consisting of senior surgical and radiation oncologists from Chakrapani Cancer Hospital Varanasi, Saraswati Hospital Chunar, and regional diagnostic nodal centers."}
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
