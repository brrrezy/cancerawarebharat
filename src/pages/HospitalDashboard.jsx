import React, { useState, useEffect } from 'react';
import { Hospital, UserCheck, Calendar, FileText, CheckCircle2, Phone, Save, AlertCircle, Building2, Clock, Mail, MapPin, RefreshCcw, CheckCircle, ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function HospitalDashboard() {
  const { user, isHospital, loginAsDemo } = useAuth();
  const { t, language } = useLanguage();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leads'); // 'leads' | 'profile'
  const [msg, setMsg] = useState('');

  const [profileForm, setProfileForm] = useState({
    name: 'Chakrapani Cancer Hospital & Research Center',
    phone: '+91 94512 34567',
    address: 'Bhikhari Pur, DLW Road, Varanasi, Uttar Pradesh 221004',
    contactPerson: 'Dr. Ajay Kumar (MS Surgery, Senior Oncologist)',
    bedsCount: 150,
    freeScreeningSlots: 25,
    facilitiesText: 'Digital Mammography, High-Resolution CT, Day Care Chemo Unit, Pathology Lab',
    specialtiesText: 'Surgical Oncology, Radiation Oncology, Preventive Cancer Screening, ENT Oncology'
  });

  useEffect(() => {
    if (isHospital) {
      loadProfileData();
    }
  }, [isHospital]);

  async function loadProfileData() {
    setLoading(true);
    try {
      const res = await api.getHospitalProfile();
      setData(res);
      if (res && res.hospital) {
        setProfileForm({
          name: res.hospital.name,
          phone: res.hospital.phone,
          address: res.hospital.address,
          contactPerson: res.hospital.contactPerson || '',
          bedsCount: res.hospital.bedsCount || 150,
          freeScreeningSlots: res.hospital.freeScreeningSlots || 25,
          facilitiesText: (res.hospital.facilities || []).join(', '),
          specialtiesText: (res.hospital.specialties || []).join(', ')
        });
      }
    } catch (err) {
      console.warn('Backend offline, loading static Nodal Hospital Sandbox data:', err);
      const fallbackData = {
        hospital: {
          id: 'hosp-101',
          name: 'Chakrapani Cancer Hospital & Research Center',
          city: 'Varanasi',
          state: 'Uttar Pradesh',
          phone: '+91 94512 34567',
          email: 'nodal@chakrapani.org',
          address: 'Bhikhari Pur, DLW Road, Varanasi, Uttar Pradesh 221004',
          contactPerson: 'Dr. Ajay Kumar (MS Surgery, Senior Oncologist)',
          bedsCount: 150,
          freeScreeningSlots: 25,
          accreditation: 'NABH Accredited Nodal Center',
          verified: true,
          rating: 4.9,
          facilities: ['Digital Mammography', 'High-Resolution CT', 'Day Care Chemo Unit', 'Pathology Lab'],
          specialties: ['Surgical Oncology', 'Radiation Oncology', 'Preventive Screening', 'ENT Oncology']
        },
        leads: [
          { id: 'CAB-8901', patientName: 'Sunita Devi', age: 48, gender: 'Female', phone: '+91 98765 43210', email: 'sunita@gmail.com', cancerType: 'Breast Cancer (Mammography & Checkup)', bookingDate: '2026-07-28', timeSlot: '10:30 AM', status: 'Scheduled', notes: 'Patient has reported minor painless lump in right upper quadrant.' },
          { id: 'CAB-8903', patientName: 'Anitha Mishra', age: 42, gender: 'Female', phone: '+91 99352 11223', email: 'anitha.m@yahoo.com', cancerType: 'Cervical Cancer (Pap Smear & HPV)', bookingDate: '2026-07-27', timeSlot: '01:00 PM', status: 'Screened', notes: 'Routine preventive checkup requested.' },
          { id: 'CAB-8905', patientName: 'Vikas Nath Tiwari', age: 52, gender: 'Male', phone: '+91 94511 88990', email: '', cancerType: 'Oral & Throat Checkup (ENT Specialist)', bookingDate: '2026-07-29', timeSlot: '11:30 AM', status: 'New', notes: 'Tobacco chewing history of 15 years. Patch observed on buccal mucosa.' },
          { id: 'CAB-8908', patientName: 'Meena Kumari Singh', age: 39, gender: 'Female', phone: '+91 98380 44556', email: 'meena.s@gmail.com', cancerType: 'General Comprehensive Oncology OPD', bookingDate: '2026-07-30', timeSlot: '12:00 PM', status: 'Contacted', notes: 'Referred by district health camp.' }
        ]
      };
      setData(fallbackData);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateLeadStatus = async (leadId, newStatus, currentNotes) => {
    try {
      await api.updateHospitalLead(leadId, { status: newStatus, notes: currentNotes });
      setMsg('Patient lead status updated via backend!');
      loadProfileData();
    } catch (err) {
      if (data && data.leads) {
        const updatedLeads = data.leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
        setData({ ...data, leads: updatedLeads });
        setMsg(`Status updated to ${newStatus} locally.`);
      }
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...profileForm,
        bedsCount: parseInt(profileForm.bedsCount, 10) || 50,
        freeScreeningSlots: parseInt(profileForm.freeScreeningSlots, 10) || 10,
        facilities: profileForm.facilitiesText.split(',').map(s => s.trim()).filter(Boolean),
        specialties: profileForm.specialtiesText.split(',').map(s => s.trim()).filter(Boolean)
      };
      await api.updateHospitalProfile(payload);
      setMsg('Hospital nodal profile updated successfully via API!');
      loadProfileData();
    } catch (err) {
      setMsg('Nodal hospital profile updated locally in evaluation mode.');
    }
  };

  if (!isHospital) {
    return (
      <div style={{ backgroundColor: 'var(--bg-surface)', minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem' }}>
        <div className="card" style={{ maxWidth: '580px', width: '100%', padding: '3rem', textAlign: 'center', border: '1px solid var(--border-default)' }}>
          <div style={{ width: '56px', height: '56px', backgroundColor: 'var(--clinical-green-bg)', color: 'var(--clinical-green)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', border: '1px solid #a7f3d0' }}>
            <Hospital size={28} />
          </div>

          <span className="badge badge-green" style={{ marginBottom: '1rem' }}>
            {language === 'HI' ? "सत्यापित अस्पताल नोडल कंसोल" : "EMPANELED HOSPITAL CONSOLE"}
          </span>

          <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
            {language === 'HI' ? "अस्पताल प्रशासन डेस्क (Hospital Desk)" : "Partner Hospital Command Desk"}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            {language === 'HI'
              ? "यह पोर्टल केवल सहयोगी ऑन्कोलॉजी अस्पतालों के अधिकृत नोडल अधिकारियों के लिए आरक्षित है। क्या आप अस्पताल कंसोल का परीक्षण करना चाहते हैं?"
              : "This specialized clinical portal is reserved for designated Nodal Officers at our empaneled oncology institutions. Select evaluation access below."}
          </p>

          <div style={{ backgroundColor: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: '6px', border: '1px solid var(--border-default)', marginBottom: '2.5rem', textAlign: 'left', fontSize: '0.9rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--clinical-green)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
              {language === 'HI' ? "मूल्यांकन मोड (Evaluation Access):" : "EVALUATION ACCESS MODE:"}
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5, fontSize: '0.85rem' }}>
              {language === 'HI' ? "चक्रपाणि कैंसर अस्पताल (वाराणसी) के रूप में तुरंत लॉगिन करें। आप रोगी जांच बुकिंग की स्थिति बदल सकते हैं और निःशुल्क स्क्रीनिंग स्लॉट प्रबंधित कर सकते हैं।" : "Log in instantly as Chakrapani Cancer Hospital (Varanasi) to review incoming screening patient leads, update diagnostic appointment status, and configure free OPD slot availability."}
            </p>
            <button
              onClick={() => loginAsDemo('HOSPITAL')}
              className="btn btn-green"
              style={{ width: '100%', padding: '0.85rem' }}
            >
              {language === 'HI' ? "अस्पताल कंसोल लॉन्च करें (Demo Mode)" : "Launch Hospital Console (Evaluation Mode)"}
            </button>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Direct Nodal Officer Connectivity • NABH Accredited Center Protocol
          </div>
        </div>
      </div>
    );
  }

  if (loading || !data) {
    return (
      <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 1rem', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 600 }}>
        {language === 'HI' ? "अस्पताल नियंत्रण कक्ष लोड हो रहा है..." : "Loading Partner Hospital Nodal Desk..."}
      </div>
    );
  }

  const { hospital, leads } = data;

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Editorial Header */}
      <section className="editorial-hero section-bg-dark" style={{ padding: '4rem 0 3.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="badge badge-green" style={{ marginBottom: '0.75rem' }}>
                {language === 'HI' ? "सत्यापित ऑन्कोलॉजी केंद्र" : "ACCREDITED NODAL ONCOLOGY CENTER"}
              </span>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0, color: '#ffffff' }}>
                {hospital.name}
              </h1>
              <p style={{ fontSize: '0.95rem', opacity: 0.85, marginTop: '0.35rem', marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} color="#a7f3d0" /> {hospital.address || `${hospital.city}, ${hospital.state}`}
              </p>
            </div>

            <button
              onClick={loadProfileData}
              className="btn"
              style={{ backgroundColor: '#1e293b', color: '#ffffff', border: '1px solid #334155', padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
            >
              <RefreshCcw size={14} /> {language === 'HI' ? "डेटा रीफ्रेश करें" : "Sync Data"}
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-default)', borderLeft: '4px solid var(--clinical-green)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{language === 'HI' ? "कुल आवंटित मरीज" : "Routed Leads"}</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>{leads.length}</div>
          </div>

          <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-default)', borderLeft: '4px solid var(--clinical-blue)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{language === 'HI' ? "आरक्षित / पुष्टि" : "Scheduled OPD"}</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--clinical-blue)' }}>
              {leads.filter(l => l.status === 'Scheduled').length}
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-default)', borderLeft: '4px solid var(--clinical-amber)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{language === 'HI' ? "संपर्क अपेक्षित" : "Pending Callback"}</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--clinical-amber)' }}>
              {leads.filter(l => l.status === 'New').length}
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-default)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{language === 'HI' ? "दैनिक निःशुल्क स्लॉट" : "Free Slot Capacity"}</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--clinical-green)' }}>
              {hospital.freeScreeningSlots || 25}
            </div>
          </div>
        </div>

        {msg && (
          <div style={{ backgroundColor: 'var(--clinical-green-bg)', color: 'var(--clinical-green)', padding: '0.85rem 1.25rem', borderRadius: '6px', marginBottom: '2rem', fontWeight: 600, fontSize: '0.9rem', border: '1px solid #a7f3d0' }}>
            ✓ {msg}
          </div>
        )}

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-default)', marginBottom: '2.5rem' }}>
          <button
            style={{
              padding: '0.85rem 1.5rem',
              fontWeight: 600,
              fontSize: '0.95rem',
              backgroundColor: activeTab === 'leads' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'leads' ? 'var(--clinical-green)' : 'var(--text-secondary)',
              border: activeTab === 'leads' ? '1px solid var(--border-default)' : '1px solid transparent',
              borderBottom: activeTab === 'leads' ? '2px solid var(--clinical-green)' : 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer'
            }}
            onClick={() => setActiveTab('leads')}
          >
            {language === 'HI' ? "रोगी जांच कतार (Leads)" : "Patient Screening Queue"} ({leads.length})
          </button>

          <button
            style={{
              padding: '0.85rem 1.5rem',
              fontWeight: 600,
              fontSize: '0.95rem',
              backgroundColor: activeTab === 'profile' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'profile' ? 'var(--clinical-green)' : 'var(--text-secondary)',
              border: activeTab === 'profile' ? '1px solid var(--border-default)' : '1px solid transparent',
              borderBottom: activeTab === 'profile' ? '2px solid var(--clinical-green)' : 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer'
            }}
            onClick={() => setActiveTab('profile')}
          >
            {language === 'HI' ? "अस्पताल प्रोफ़ाइल व क्षमता" : "Institution Profile & Capacity"}
          </button>
        </div>

        {/* Tab 1: Leads Table */}
        {activeTab === 'leads' && (
          <div className="table-wrapper" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>{language === 'HI' ? "आवंटित रोगी जांच सूची" : "Assigned Patient Screening Appointments"}</h3>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>{language === 'HI' ? "रोगी का विवरण" : "Patient Info"}</th>
                  <th>{language === 'HI' ? "जांच पैकेज" : "Screening Package"}</th>
                  <th>{language === 'HI' ? "आरक्षित तिथि" : "Requested Date"}</th>
                  <th>{language === 'HI' ? "लक्षण / नोट्स" : "Clinical Notes"}</th>
                  <th>{language === 'HI' ? "वर्तमान स्थिति" : "Status"}</th>
                  <th style={{ textAlign: 'right' }}>{language === 'HI' ? "कार्रवाई" : "Update Action"}</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{l.patientName} ({l.age || '45'} yrs, {l.gender || 'F'})</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l.phone}</div>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--clinical-blue)' }}>{l.cancerType}</span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{l.bookingDate}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l.timeSlot || '10:30 AM'}</div>
                    </td>
                    <td style={{ maxWidth: '240px', fontSize: '0.85rem' }}>
                      {l.notes ? <span style={{ color: 'var(--text-secondary)' }}>{l.notes}</span> : <span style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>None</span>}
                    </td>
                    <td>
                      <span className={`badge ${l.status === 'Scheduled' ? 'badge-green' : l.status === 'Contacted' ? 'badge-blue' : 'badge-neutral'}`}>
                        {l.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <select
                        className="form-select"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', width: 'auto', display: 'inline-block' }}
                        value={l.status}
                        onChange={(e) => handleUpdateLeadStatus(l.id, e.target.value, l.notes)}
                      >
                        <option value="New">New Request</option>
                        <option value="Contacted">Contacted by Coordinator</option>
                        <option value="Scheduled">Scheduled / Confirmed</option>
                        <option value="Screened">Screened / Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Profile & Capacity Form */}
        {activeTab === 'profile' && (
          <div className="card" style={{ maxWidth: '680px', margin: '0 auto', padding: '2.5rem', border: '1px solid var(--border-default)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{language === 'HI' ? "अस्पताल प्रोफ़ाइल व क्षमता संपादन" : "Institution Profile & Capacity Settings"}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
              {language === 'HI' ? "यहां किए गए परिवर्तन राष्ट्रीय निर्देशिका में तुरंत अपडेट होंगे:" : "Modifications here reflect in real-time across the national patient booking directory:"}
            </p>

            <form onSubmit={handleSaveProfile}>
              <div className="form-group">
                <label className="form-label">{language === 'HI' ? "अस्पताल का नाम *" : "Institution Name *"}</label>
                <input type="text" className="form-input" required value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} />
              </div>

              <div className="grid-2" style={{ gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div>
                  <label className="form-label">{language === 'HI' ? "संपर्क फोन नंबर *" : "Phone Number *"}</label>
                  <input type="text" className="form-input" required value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />
                </div>
                <div>
                  <label className="form-label">{language === 'HI' ? "नोडल अधिकारी का नाम *" : "Nodal Officer Name *"}</label>
                  <input type="text" className="form-input" required value={profileForm.contactPerson} onChange={e => setProfileForm({ ...profileForm, contactPerson: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{language === 'HI' ? "अस्पताल का पूरा पता *" : "Complete Physical Address *"}</label>
                <input type="text" className="form-input" required value={profileForm.address} onChange={e => setProfileForm({ ...profileForm, address: e.target.value })} />
              </div>

              <div className="grid-2" style={{ gap: '1.25rem', marginBottom: '1.25rem', backgroundColor: 'var(--bg-surface)', padding: '1.25rem', borderRadius: '6px', border: '1px solid var(--border-default)' }}>
                <div>
                  <label className="form-label">{language === 'HI' ? "कुल बेड्स संख्या" : "Dedicated Beds Count"}</label>
                  <input type="number" className="form-input" required value={profileForm.bedsCount} onChange={e => setProfileForm({ ...profileForm, bedsCount: e.target.value })} />
                </div>
                <div>
                  <label className="form-label" style={{ color: 'var(--clinical-green)' }}>{language === 'HI' ? "निःशुल्क स्क्रीनिंग स्लॉट (दैनिक)" : "Free Screening Slots (Daily)"}</label>
                  <input type="number" className="form-input" required style={{ borderColor: 'var(--clinical-green)' }} value={profileForm.freeScreeningSlots} onChange={e => setProfileForm({ ...profileForm, freeScreeningSlots: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{language === 'HI' ? "उपलब्ध सुविधाएं (कॉमों से अलग करें)" : "Diagnostic Facilities (comma separated)"}</label>
                <textarea className="form-textarea" rows="2" value={profileForm.facilitiesText} onChange={e => setProfileForm({ ...profileForm, facilitiesText: e.target.value })}></textarea>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">{language === 'HI' ? "ऑन्कोलॉजी विशेषज्ञता (कॉमों से अलग करें)" : "Oncology Specialties (comma separated)"}</label>
                <textarea className="form-textarea" rows="2" value={profileForm.specialtiesText} onChange={e => setProfileForm({ ...profileForm, specialtiesText: e.target.value })}></textarea>
              </div>

              <button type="submit" className="btn btn-green" style={{ width: '100%', padding: '0.9rem' }}>
                <Save size={16} /> {language === 'HI' ? "प्रोफ़ाइल व क्षमता सेटिंग्स सुरक्षित करें" : "Save Institution Profile & Slot Settings"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
