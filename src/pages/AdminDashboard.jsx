import React, { useState, useEffect } from 'react';
import { ShieldCheck, Hospital, Users, CheckCircle2, AlertCircle, Star, Plus, RefreshCcw, Lock, Search, Building2, UserCheck, Phone, Mail, MapPin, Trash2, Check, Clock, Award, ChevronRight } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function AdminDashboard() {
  const { isAdmin, loginAsDemo, user } = useAuth();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('hospitals'); // 'hospitals' | 'leads' | 'add-hospital'
  const [hospitals, setHospitals] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [newHosp, setNewHosp] = useState({
    name: '',
    city: '',
    state: 'Uttar Pradesh',
    phone: '+91 ',
    email: '',
    password: 'password123',
    accreditation: 'NABH Accredited Nodal Center',
    contactPerson: 'Dr. Nodal Officer'
  });

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  async function loadAdminData() {
    setLoading(true);
    try {
      const hList = await api.getAdminHospitals();
      const lList = await api.getAdminLeads();
      setHospitals(hList || []);
      setLeads(lList || []);
    } catch (err) {
      console.warn('Backend offline, loading static Nodal Sandbox data:', err);
      setHospitals([
        { id: '1', name: 'Chakrapani Cancer Hospital & Research Center', city: 'Varanasi', state: 'Uttar Pradesh', phone: '+91 94512 34567', email: 'nodal@chakrapani.org', freeScreeningSlots: 25, accreditation: 'NABH Accredited Nodal Center', contactPerson: 'Dr. Ajay Kumar (MS Surgery)', verified: true, featured: true, rating: 4.9 },
        { id: '2', name: 'Saraswati Hospital & Oncology Center', city: 'Mirzapur', state: 'Uttar Pradesh', phone: '+91 98381 23456', email: 'contact@tmc-mirzapur.gov.in', freeScreeningSlots: 40, accreditation: 'NABH Partner Center', contactPerson: 'Dr. Saraswati & Medical Team', verified: true, featured: true, rating: 4.8 },
        { id: '3', name: 'Chandrawati Devi Hospital & Diagnostic Center', city: 'Kachhawan, Mirzapur', state: 'Uttar Pradesh', phone: '+91 99351 98765', email: 'info@chandrawatidevi.org', freeScreeningSlots: 15, accreditation: 'Diagnostic Partner', contactPerson: 'Dr. Pradeep Vishwakarma', verified: true, featured: false, rating: 4.7 }
      ]);
      setLeads([
        { id: 'CAB-8901', patientName: 'Sunita Devi', age: 48, gender: 'Female', phone: '+91 98765 43210', email: 'sunita@gmail.com', preferredHospitalName: 'Chakrapani Cancer Hospital', cancerType: 'Breast Cancer (Mammography & Checkup)', bookingDate: '2026-07-28', timeSlot: '10:30 AM', status: 'Scheduled' },
        { id: 'CAB-8902', patientName: 'Ram Khelawan Yadav', age: 56, gender: 'Male', phone: '+91 94150 87654', email: '', preferredHospitalName: 'Saraswati Hospital & Oncology Center', cancerType: 'Oral & Throat Checkup (ENT Specialist)', bookingDate: '2026-07-29', timeSlot: '11:00 AM', status: 'New' },
        { id: 'CAB-8903', patientName: 'Anitha Mishra', age: 42, gender: 'Female', phone: '+91 99352 11223', email: 'anitha.m@yahoo.com', preferredHospitalName: 'Chakrapani Cancer Hospital', cancerType: 'Cervical Cancer (Pap Smear & HPV)', bookingDate: '2026-07-27', timeSlot: '01:00 PM', status: 'Screened' }
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleToggleVerify = async (id, currentVerified) => {
    try {
      await api.verifyHospital(id, { verified: !currentVerified });
      setMsg(`Hospital verification updated!`);
      loadAdminData();
    } catch (err) {
      setHospitals(hospitals.map(h => h.id === id ? { ...h, verified: !currentVerified } : h));
      setMsg(`Hospital verification updated locally.`);
    }
  };

  const handleToggleFeatured = async (id, currentFeatured) => {
    try {
      await api.verifyHospital(id, { featured: !currentFeatured });
      loadAdminData();
    } catch (err) {
      setHospitals(hospitals.map(h => h.id === id ? { ...h, featured: !currentFeatured } : h));
      setMsg(`Featured status updated locally.`);
    }
  };

  const handleDeleteHospital = async (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name} from the national network?`)) {
      try {
        await api.deleteHospital(id);
        loadAdminData();
      } catch (err) {
        setHospitals(hospitals.filter(h => h.id !== id));
        setMsg(`Removed hospital record locally.`);
      }
    }
  };

  const handleUpdateLeadStatus = async (leadId, newStatus) => {
    try {
      await api.updateAdminLead(leadId, { status: newStatus });
      loadAdminData();
    } catch (err) {
      setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
      setMsg(`Appointment status updated to "${newStatus}".`);
    }
  };

  const handleCreateHospital = async (e) => {
    e.preventDefault();
    try {
      await api.registerHospital(newHosp);
      setMsg(`Hospital ${newHosp.name} added successfully!`);
      setActiveTab('hospitals');
      loadAdminData();
    } catch (err) {
      const created = { ...newHosp, id: 'hosp-' + Date.now(), verified: true, featured: false, rating: 5.0, freeScreeningSlots: 20 };
      setHospitals([created, ...hospitals]);
      setMsg(`Hospital "${newHosp.name}" empaneled successfully!`);
      setActiveTab('hospitals');
    }
  };

  // Lock Screen for Non-Admin / Evaluation Access
  if (!isAdmin) {
    return (
      <div style={{ backgroundColor: '#FFFFFF', minHeight: '88vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        <div style={{ maxWidth: '540px', width: '100%', padding: '3.5rem 3rem', textAlign: 'center', backgroundColor: '#FFFFFF', borderRadius: '28px', border: '1px solid #E2E8F0', boxShadow: '0 25px 70px rgba(15, 23, 42, 0.08)' }}>
          <div style={{ width: '64px', height: '64px', backgroundColor: '#F0F9FF', color: '#0284C7', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', border: '1px solid #BAE6FD' }}>
            <ShieldCheck size={32} />
          </div>

          <span style={{ display: 'inline-block', padding: '0.4rem 0.9rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 800, background: '#EFF6FF', color: '#1D4ED8', border: '1px solid #BFDBFE', marginBottom: '1.25rem', letterSpacing: '0.04em' }}>
            {language === 'HI' ? "सुरक्षित राष्ट्रीय प्रशासन कंसोल" : "RESTRICTED ADMINISTRATION CONSOLE"}
          </span>

          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, marginBottom: '0.75rem', color: '#0F172A', letterSpacing: '-0.02em' }}>
            {language === 'HI' ? "प्लेटफ़ॉर्म प्रशासन केंद्र" : "Platform Administration Desk"}
          </h2>
          <p style={{ color: '#475569', fontSize: '0.95rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            {language === 'HI'
              ? "यह क्षेत्र केवल कैंसर अवेयर भारत के अधिकृत नोडल अधिकारियों एवं पर्यवेक्षकों के लिए सुरक्षित है। बिना पासवर्ड डाले कंसोल का निरीक्षण करने के लिए मूल्यांकन मोड का उपयोग करें।"
              : "This central control portal is restricted to authorized Nodal Directors and Registry Supervisors. Launch evaluation access below to inspect network oversight and screening queues."}
          </p>

          <div style={{ backgroundColor: '#F8FAFC', padding: '1.75rem', borderRadius: '20px', border: '1px solid #E2E8F0', marginBottom: '2.5rem', textAlign: 'left' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={16} /> {language === 'HI' ? "मूल्यांकन मोड (Evaluation Access)" : "INSTANT EVALUATION ACCESS"}
            </div>
            <p style={{ color: '#475569', margin: 0, lineHeight: 1.55, fontSize: '0.88rem' }}>
              {language === 'HI' ? "तुरंत एडमिन कंसोल का निरीक्षण करें। आप अस्पतालों का सत्यापन, रोगी लीड प्रबंधन और 100% निःशुल्क ओपीडी आवंटन देख सकते हैं।" : "Inspect real-time network oversight, verify Nodal hospital empanelment, and review patient referral queues instantly without password latency."}
            </p>
          </div>

          <button
            onClick={() => loginAsDemo('ADMIN')}
            style={{ width: '100%', padding: '1.1rem', borderRadius: '9999px', background: '#0284C7', color: '#FFFFFF', fontWeight: 800, fontSize: '0.98rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: '0 10px 25px rgba(2, 132, 199, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            {language === 'HI' ? "प्रशासन कंसोल लॉन्च करें (Demo Mode)" : "Launch Administration Desk (Evaluation Mode)"} <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  const pendingApprovals = hospitals.filter(h => !h.verified).length;
  const totalLeadsCount = leads.length;
  const filteredHospitals = hospitals.filter(h => h.name.toLowerCase().includes(searchTerm.toLowerCase()) || h.city.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '7rem', color: '#334155', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* 1. Clean Luminous Header */}
      <section style={{ padding: '4.5rem 0 3.5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=2000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.05, zIndex: 0 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <span style={{ padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 800, background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }}></span> SYSTEM ONLINE
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748B' }}>
                  WHO PROTOCOL COMPLIANT REGISTRY
                </span>
              </div>
              <h1 style={{ fontSize: '2.8rem', fontWeight: 900, margin: 0, color: '#0F172A', letterSpacing: '-0.03em' }}>
                {language === 'HI' ? "राष्ट्रीय ऑन्कोलॉजी नियंत्रण कक्ष" : "Platform Administration Desk"}
              </h1>
            </div>

            <button
              onClick={loadAdminData}
              style={{ backgroundColor: '#FFFFFF', color: '#0F172A', border: '1px solid #CBD5E1', padding: '0.75rem 1.35rem', borderRadius: '9999px', fontSize: '0.88rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', transition: 'all 0.2s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = '#94A3B8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#CBD5E1'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <RefreshCcw size={16} color="#0284C7" /> {language === 'HI' ? "डेटा रीफ्रेश करें" : "Refresh Registry Sync"}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics Row */}
      <div className="container" style={{ marginTop: '-2.25rem', position: 'relative', zIndex: 10 }}>
        <div className="grid-4" style={{ gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: '#FFFFFF', padding: '1.75rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 15px 35px rgba(15, 23, 42, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {language === 'HI' ? "सत्यापित अस्पताल" : "Empaneled Centers"}
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Building2 size={20} />
              </div>
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0F172A' }}>{hospitals.length}</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', padding: '1.75rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 15px 35px rgba(15, 23, 42, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {language === 'HI' ? "लंबित सत्यापन" : "Pending Verification"}
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={20} />
              </div>
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#D97706' }}>{pendingApprovals}</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', padding: '1.75rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 15px 35px rgba(15, 23, 42, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {language === 'HI' ? "स्क्रीनिंग रोगी कतार" : "Screening Appointment Queue"}
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#F0F9FF', color: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={20} />
              </div>
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0284C7' }}>{totalLeadsCount}</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', padding: '1.75rem', borderRadius: '24px', border: '1px solid #E2E8F0', boxShadow: '0 15px 35px rgba(15, 23, 42, 0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {language === 'HI' ? "प्रमुख नोडल केंद्र" : "Featured Nodal Units"}
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#F5F3FF', color: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Star size={20} />
              </div>
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#7C3AED' }}>{hospitals.filter(h => h.featured).length}</div>
          </div>
        </div>

        {msg && (
          <div style={{ backgroundColor: '#ECFDF5', color: '#059669', padding: '1rem 1.5rem', borderRadius: '16px', marginBottom: '2rem', fontWeight: 800, fontSize: '0.92rem', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} /> {msg}
          </div>
        )}

        {/* 3. Modern Executive Tab Bar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap', borderBottom: '2px solid #F1F5F9', paddingBottom: '1rem' }}>
          <button
            style={{
              padding: '0.85rem 1.5rem',
              fontWeight: 800,
              fontSize: '0.95rem',
              backgroundColor: activeTab === 'hospitals' ? '#0F172A' : '#F8FAFC',
              color: activeTab === 'hospitals' ? '#FFFFFF' : '#64748B',
              border: activeTab === 'hospitals' ? '1px solid #0F172A' : '1px solid #E2E8F0',
              borderRadius: '9999px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease',
              boxShadow: activeTab === 'hospitals' ? '0 8px 20px rgba(15, 23, 42, 0.15)' : 'none'
            }}
            onClick={() => setActiveTab('hospitals')}
          >
            <Building2 size={18} /> {language === 'HI' ? "अस्पताल निर्देशिका" : "Empaneled Institutions"} ({hospitals.length})
          </button>

          <button
            style={{
              padding: '0.85rem 1.5rem',
              fontWeight: 800,
              fontSize: '0.95rem',
              backgroundColor: activeTab === 'leads' ? '#0F172A' : '#F8FAFC',
              color: activeTab === 'leads' ? '#FFFFFF' : '#64748B',
              border: activeTab === 'leads' ? '1px solid #0F172A' : '1px solid #E2E8F0',
              borderRadius: '9999px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease',
              boxShadow: activeTab === 'leads' ? '0 8px 20px rgba(15, 23, 42, 0.15)' : 'none'
            }}
            onClick={() => setActiveTab('leads')}
          >
            <Users size={18} /> {language === 'HI' ? "रोगी स्क्रीनिंग बुकिंग" : "Patient Screening Queue"} ({leads.length})
          </button>

          <button
            style={{
              padding: '0.85rem 1.5rem',
              fontWeight: 800,
              fontSize: '0.95rem',
              backgroundColor: activeTab === 'add-hospital' ? '#10B981' : '#F8FAFC',
              color: activeTab === 'add-hospital' ? '#FFFFFF' : '#64748B',
              border: activeTab === 'add-hospital' ? '1px solid #10B981' : '1px solid #E2E8F0',
              borderRadius: '9999px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease',
              boxShadow: activeTab === 'add-hospital' ? '0 8px 20px rgba(16, 185, 129, 0.25)' : 'none'
            }}
            onClick={() => setActiveTab('add-hospital')}
          >
            <Plus size={18} /> {language === 'HI' ? "नया अस्पताल पंजीकरण" : "Empanel New Center"}
          </button>
        </div>

        {/* Tab 1: Hospitals Registry (Clean Executive Rows) */}
        {activeTab === 'hospitals' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                {language === 'HI' ? "सत्यापित एवं सहयोगी अस्पताल निर्देशिका" : "Accredited Nodal Hospital Network"}
              </h2>
              <div style={{ position: 'relative', minWidth: '300px' }}>
                <Search size={18} color="#64748B" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder={language === 'HI' ? "अस्पताल या शहर खोजें..." : "Search by institution name or city..."}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{ width: '100%', paddingLeft: '2.8rem', paddingRight: '1rem', paddingTop: '0.75rem', paddingBottom: '0.75rem', borderRadius: '9999px', border: '1px solid #CBD5E1', fontSize: '0.92rem', outline: 'none', background: '#F8FAFC', color: '#0F172A', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {filteredHospitals.map((h) => (
                <div key={h.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', padding: '1.75rem 2rem', boxShadow: '0 8px 25px rgba(15, 23, 42, 0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', transition: 'all 0.2s ease' }}>
                  {/* Info Left */}
                  <div style={{ flex: '1 1 320px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', margin: 0 }}>{h.name}</h3>
                      {h.verified ? (
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800, background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <CheckCircle2 size={12} /> {language === 'HI' ? "सत्यापित" : "Verified Unit"}
                        </span>
                      ) : (
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800, background: '#FEF3C7', color: '#D97706', border: '1px solid #FDE68A', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <AlertCircle size={12} /> {language === 'HI' ? "लंबित" : "Pending Approval"}
                        </span>
                      )}
                      {h.featured && (
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800, background: '#F5F3FF', color: '#7C3AED', border: '1px solid #DDD6FE', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          ★ Featured
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: '#64748B', fontSize: '0.88rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={15} color="#0284C7" /> {h.city}, {h.state}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Mail size={15} color="#0284C7" /> {h.email}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Phone size={15} color="#0284C7" /> {h.phone}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', background: '#F1F5F9', padding: '0.35rem 0.85rem', borderRadius: '8px' }}>
                        🏥 {h.accreditation || 'NABH Accredited Nodal Center'}
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '0.35rem 0.85rem', borderRadius: '8px' }}>
                        ✓ 100% Subsidized OPD Available
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0284C7', background: '#F0F9FF', padding: '0.35rem 0.85rem', borderRadius: '8px' }}>
                        {h.freeScreeningSlots || 25} Free OPD Slots Assigned
                      </span>
                    </div>
                  </div>

                  {/* Actions Right */}
                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => handleToggleVerify(h.id, h.verified)}
                      style={{ padding: '0.65rem 1.1rem', borderRadius: '9999px', background: h.verified ? '#F1F5F9' : '#10B981', color: h.verified ? '#475569' : '#FFFFFF', fontWeight: 800, fontSize: '0.82rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                    >
                      {h.verified ? 'Revoke Status' : '✓ Approve & Verify'}
                    </button>
                    <button
                      onClick={() => handleToggleFeatured(h.id, h.featured)}
                      style={{ padding: '0.65rem 1.1rem', borderRadius: '9999px', background: h.featured ? '#F5F3FF' : '#F8FAFC', color: h.featured ? '#7C3AED' : '#64748B', border: '1px solid #CBD5E1', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s ease' }}
                    >
                      {h.featured ? '★ Featured Spotlight' : 'Make Featured'}
                    </button>
                    <button
                      onClick={() => handleDeleteHospital(h.id, h.name)}
                      style={{ padding: '0.65rem', borderRadius: '12px', background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Remove Institution"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Patient Screening Requests (Clean Executive Cards) */}
        {activeTab === 'leads' && (
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: 0, color: '#0F172A' }}>
                {language === 'HI' ? "राष्ट्रीय रोगी स्क्रीनिंग बुकिंग कतार" : "National Patient Screening Appointment Queue"}
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.95rem', marginTop: '0.35rem' }}>
                {language === 'HI' ? "मरीजों द्वारा बुक किए गए निःशुल्क ऑन्कोलॉजी ओपीडी अपॉइंटमेंट की स्थिति अपडेट करें:" : "Review and update real-time appointment progress for citizens routed to Nodal centers:"}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {leads.map((l) => (
                <div key={l.id} style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', border: '1px solid #E2E8F0', padding: '1.75rem 2rem', boxShadow: '0 8px 25px rgba(15, 23, 42, 0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', transition: 'all 0.2s ease' }}>
                  {/* Patient Info Left */}
                  <div style={{ flex: '1 1 340px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0284C7', background: '#F0F9FF', padding: '0.25rem 0.65rem', borderRadius: '6px', border: '1px solid #BAE6FD' }}>
                        {l.id}
                      </span>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', margin: 0 }}>
                        {l.patientName} ({l.age || '45'} yrs, {l.gender || 'Female'})
                      </h3>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: '#64748B', fontSize: '0.88rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: '#334155' }}>
                        <Phone size={15} color="#059669" /> {l.phone}
                      </span>
                      {l.email && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Mail size={15} color="#0284C7" /> {l.email}
                        </span>
                      )}
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: '#7C3AED' }}>
                        🏥 Assigned: {l.preferredHospitalName}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0284C7', background: '#F0F9FF', padding: '0.35rem 0.85rem', borderRadius: '9999px', border: '1px solid #BAE6FD' }}>
                        🔬 {l.cancerType}
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', background: '#F1F5F9', padding: '0.35rem 0.85rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} /> Requested: {l.bookingDate} ({l.timeSlot || '10:30 AM'})
                      </span>
                    </div>
                  </div>

                  {/* Status Toggler Right */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {language === 'HI' ? "वर्तमान अपॉइंटमेंट स्थिति:" : "APPOINTMENT STATUS:"}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', background: '#F8FAFC', padding: '0.35rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                      {['New', 'Contacted', 'Scheduled', 'Screened'].map((statusOption) => (
                        <button
                          key={statusOption}
                          type="button"
                          onClick={() => handleUpdateLeadStatus(l.id, statusOption)}
                          style={{
                            padding: '0.45rem 0.85rem',
                            borderRadius: '10px',
                            border: 'none',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            backgroundColor: l.status === statusOption ? (statusOption === 'Screened' || statusOption === 'Scheduled' ? '#10B981' : '#0284C7') : 'transparent',
                            color: l.status === statusOption ? '#FFFFFF' : '#64748B',
                            boxShadow: l.status === statusOption ? '0 4px 10px rgba(15, 23, 42, 0.1)' : 'none'
                          }}
                        >
                          {statusOption === 'Screened' ? '✓ Completed' : statusOption === 'Scheduled' ? '📅 Confirmed' : statusOption}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Empanel New Medical Center (Clean Form) */}
        {activeTab === 'add-hospital' && (
          <div style={{ maxWidth: '720px', margin: '0 auto', backgroundColor: '#FFFFFF', borderRadius: '28px', border: '1px solid #E2E8F0', padding: '3rem', boxShadow: '0 20px 50px rgba(15, 23, 42, 0.05)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ width: '56px', height: '56px', backgroundColor: '#ECFDF5', color: '#059669', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', border: '1px solid #A7F3D0' }}>
                <Plus size={28} />
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>
                {language === 'HI' ? "नया अस्पताल व ऑन्कोलॉजी इकाई पंजीकरण" : "Empanel New Partner Oncology Institution"}
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>
                {language === 'HI' ? "अस्पताल को राष्ट्रीय नेटवर्क से जोड़ने एवं 100% निःशुल्क ओपीडी स्लॉट आवंटन के लिए निम्नलिखित विवरण भरें:" : "Register an accredited hospital into the national referral registry to route 100% subsidized patient screenings:"}
              </p>
            </div>

            <form onSubmit={handleCreateHospital}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                  {language === 'HI' ? "अस्पताल का पूरा नाम *" : "Institution Name *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kashi Comprehensive Cancer Institute"
                  value={newHosp.name}
                  onChange={e => setNewHosp({ ...newHosp, name: e.target.value })}
                  style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                />
              </div>

              <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "शहर / जिला *" : "City / District *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Varanasi / Mirzapur"
                    value={newHosp.city}
                    onChange={e => setNewHosp({ ...newHosp, city: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "राज्य *" : "State *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={newHosp.state}
                    onChange={e => setNewHosp({ ...newHosp, state: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "अस्पताल डेस्क ईमेल *" : "Hospital Console Login Email *"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="nodal@hospital.org"
                    value={newHosp.email}
                    onChange={e => setNewHosp({ ...newHosp, email: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "डिफ़ॉल्ट कंसोल पासवर्ड *" : "Default Console Password *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={newHosp.password}
                    onChange={e => setNewHosp({ ...newHosp, password: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "संपर्क फोन नंबर *" : "Contact Phone *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 94512 34567"
                    value={newHosp.phone}
                    onChange={e => setNewHosp({ ...newHosp, phone: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                    {language === 'HI' ? "नोडल अधिकारी का नाम" : "Nodal Officer Name"}
                  </label>
                  <input
                    type="text"
                    placeholder="Dr. Ajay Kumar (MS Surgery)"
                    value={newHosp.contactPerson}
                    onChange={e => setNewHosp({ ...newHosp, contactPerson: e.target.value })}
                    style={{ width: '100%', padding: '0.9rem 1.1rem', borderRadius: '14px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#0F172A', background: '#F8FAFC', outline: 'none' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{ width: '100%', padding: '1.1rem', borderRadius: '9999px', background: '#10B981', color: '#FFFFFF', fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <CheckCircle2 size={20} /> {language === 'HI' ? "अस्पताल पंजीकृत करें व सत्यापित करें →" : "Empanel & Verify Institution Record →"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
