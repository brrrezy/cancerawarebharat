const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { readDB, writeDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'cancer-aware-bharat-secret-key-2026';

app.use(cors());
app.use(express.json());

// Helper middleware to authenticate JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

// Helper middleware for Admin role
function requireAdmin(req, res, next) {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    res.status(403).json({ error: 'Admin access required' });
  }
}

// ----------------------------------------------------
// PUBLIC ROUTES
// ----------------------------------------------------

// GET overall stats & emergency info
app.get('/api/stats', (req, res) => {
  const db = readDB();
  const verifiedHospitals = db.hospitals.filter(h => h.verified).length;
  res.json({
    totalScreenings: db.stats.totalScreenings + db.leads.length,
    activeHospitals: verifiedHospitals,
    statesCovered: db.stats.statesCovered,
    campsOrganized: db.stats.campsOrganized,
    totalLeads: db.leads.length
  });
});

// GET list of partner hospitals (with search & filters)
app.get('/api/hospitals', (req, res) => {
  const db = readDB();
  const { city, specialty, search, verifiedOnly } = req.query;

  let list = db.hospitals;

  // By default for public API, show verified unless explicitly requested by admin
  if (verifiedOnly !== 'false') {
    list = list.filter(h => h.verified);
  }

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(h =>
      h.name.toLowerCase().includes(q) ||
      h.city.toLowerCase().includes(q) ||
      h.state.toLowerCase().includes(q) ||
      h.specialties.some(s => s.toLowerCase().includes(q))
    );
  }

  if (city && city !== 'All') {
    list = list.filter(h => h.city.toLowerCase() === city.toLowerCase());
  }

  if (specialty && specialty !== 'All') {
    list = list.filter(h => h.specialties.some(s => s.toLowerCase().includes(specialty.toLowerCase())));
  }

  res.json(list);
});

// GET single hospital detail
app.get('/api/hospitals/:id', (req, res) => {
  const db = readDB();
  const hospital = db.hospitals.find(h => h.id === req.params.id);
  if (!hospital) return res.status(404).json({ error: 'Hospital not found' });
  res.json(hospital);
});

// POST book screening / enquiry lead (Public)
app.post('/api/bookings', (req, res) => {
  const { patientName, age, gender, phone, email, city, cancerType, preferredHospitalId, notes } = req.body;

  if (!patientName || !phone || !preferredHospitalId) {
    return res.status(400).json({ error: 'Name, phone number, and hospital selection are required.' });
  }

  const db = readDB();
  const hospital = db.hospitals.find(h => h.id === preferredHospitalId);

  const newLead = {
    id: 'lead-' + Date.now(),
    patientName,
    age: Number(age) || 35,
    gender: gender || 'Not specified',
    phone,
    email: email || '',
    city: city || (hospital ? hospital.city : 'General'),
    cancerType: cancerType || 'General Cancer Screening',
    preferredHospitalId,
    preferredHospitalName: hospital ? hospital.name : 'Cancer Aware Bharat Nodal Center',
    bookingDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    timeSlot: '10:00 AM - 01:00 PM',
    status: 'New',
    notes: notes || 'Booked online via Cancer Aware Bharat Portal.',
    createdAt: new Date().toISOString()
  };

  db.leads.unshift(newLead);
  db.stats.totalScreenings += 1;
  writeDB(db);

  res.status(201).json({
    message: 'Screening booking request submitted successfully!',
    lead: newLead
  });
});

// POST Register Hospital Application (Public)
app.post('/api/hospitals/register', (req, res) => {
  const { name, city, state, address, phone, email, password, contactPerson, specialties, facilities, bedsCount } = req.body;

  if (!name || !email || !password || !phone) {
    return res.status(400).json({ error: 'Hospital Name, Email, Password, and Phone are required.' });
  }

  const db = readDB();
  const existing = db.hospitals.find(h => h.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'A hospital account with this email already exists.' });
  }

  const newHospital = {
    id: 'hosp-' + Date.now(),
    name,
    city: city || 'City',
    state: state || 'State',
    address: address || '',
    phone,
    email: email.toLowerCase(),
    password, // in real app bcrypt.hashSync(password, 10)
    verified: false, // Requires Admin Approval!
    featured: false,
    accreditation: 'Verification Pending',
    specialties: Array.isArray(specialties) ? specialties : ['General Oncology', 'Screening'],
    facilities: Array.isArray(facilities) ? facilities : ['Screening Unit'],
    bedsCount: Number(bedsCount) || 50,
    freeScreeningSlots: 20,
    rating: 4.5,
    contactPerson: contactPerson || 'Nodal Officer',
    registrationDate: new Date().toISOString().split('T')[0]
  };

  db.hospitals.push(newHospital);
  writeDB(db);

  res.status(201).json({
    message: 'Hospital partnership application submitted! Super Admin review pending.',
    hospital: newHospital
  });
});

// ----------------------------------------------------
// AUTHENTICATION ROUTE (Admin & Hospital Logins)
// ----------------------------------------------------
app.post('/api/auth/login', (req, res) => {
  const { email, password, loginType } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const db = readDB();

  // Admin check
  if (loginType === 'ADMIN' || email.toLowerCase() === db.admin.email.toLowerCase()) {
    if (email.toLowerCase() === db.admin.email.toLowerCase() && password === db.admin.password) {
      const token = jwt.sign({ id: 'admin', email: db.admin.email, role: 'ADMIN', name: db.admin.name }, JWT_SECRET, { expiresIn: '24h' });
      return res.json({
        token,
        user: { id: 'admin', email: db.admin.email, name: db.admin.name, role: 'ADMIN' }
      });
    } else {
      return res.status(401).json({ error: 'Invalid Super Admin credentials' });
    }
  }

  // Hospital check
  const hospital = db.hospitals.find(h => h.email.toLowerCase() === email.toLowerCase());
  if (hospital && hospital.password === password) {
    const token = jwt.sign({ id: hospital.id, email: hospital.email, role: 'HOSPITAL', name: hospital.name }, JWT_SECRET, { expiresIn: '24h' });
    return res.json({
      token,
      user: {
        id: hospital.id,
        email: hospital.email,
        name: hospital.name,
        role: 'HOSPITAL',
        verified: hospital.verified
      }
    });
  }

  return res.status(401).json({ error: 'Invalid email or password.' });
});

// ----------------------------------------------------
// SUPER ADMIN DASHBOARD ROUTES
// ----------------------------------------------------

// GET all hospitals (admin view, includes unverified)
app.get('/api/admin/hospitals', authenticateToken, requireAdmin, (req, res) => {
  const db = readDB();
  res.json(db.hospitals);
});

// PUT Approve/Verify or Reject/Delete Hospital
app.put('/api/admin/hospitals/:id/verify', authenticateToken, requireAdmin, (req, res) => {
  const { verified, featured } = req.body;
  const db = readDB();
  const hospital = db.hospitals.find(h => h.id === req.params.id);

  if (!hospital) return res.status(404).json({ error: 'Hospital not found' });

  if (typeof verified === 'boolean') {
    hospital.verified = verified;
    if (verified && hospital.accreditation.includes('Pending')) {
      hospital.accreditation = 'Verified Partner Hospital';
    }
  }
  if (typeof featured === 'boolean') {
    hospital.featured = featured;
  }

  writeDB(db);
  res.json({ message: 'Hospital verification updated successfully', hospital });
});

// DELETE Hospital (Admin)
app.delete('/api/admin/hospitals/:id', authenticateToken, requireAdmin, (req, res) => {
  const db = readDB();
  const idx = db.hospitals.findIndex(h => h.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Hospital not found' });

  db.hospitals.splice(idx, 1);
  writeDB(db);
  res.json({ message: 'Hospital removed successfully' });
});

// GET all leads (Admin view)
app.get('/api/admin/leads', authenticateToken, requireAdmin, (req, res) => {
  const db = readDB();
  res.json(db.leads);
});

// PUT update lead status (Admin)
app.put('/api/admin/leads/:id', authenticateToken, requireAdmin, (req, res) => {
  const { status, notes, preferredHospitalId } = req.body;
  const db = readDB();
  const lead = db.leads.find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  if (status) lead.status = status;
  if (notes) lead.notes = notes;
  if (preferredHospitalId) {
    const hosp = db.hospitals.find(h => h.id === preferredHospitalId);
    if (hosp) {
      lead.preferredHospitalId = hosp.id;
      lead.preferredHospitalName = hosp.name;
    }
  }

  writeDB(db);
  res.json({ message: 'Lead updated', lead });
});

// ----------------------------------------------------
// PARTNER HOSPITAL DASHBOARD ROUTES
// ----------------------------------------------------

// GET logged-in hospital profile & stats
app.get('/api/hospital/profile', authenticateToken, (req, res) => {
  if (req.user.role !== 'HOSPITAL') return res.status(403).json({ error: 'Partner Hospital access required' });
  const db = readDB();
  const hospital = db.hospitals.find(h => h.id === req.user.id);
  if (!hospital) return res.status(404).json({ error: 'Hospital record not found' });

  // Get hospital leads
  const leads = db.leads.filter(l => l.preferredHospitalId === hospital.id);

  res.json({
    hospital,
    leads,
    metrics: {
      totalLeads: leads.length,
      newLeads: leads.filter(l => l.status === 'New').length,
      scheduled: leads.filter(l => l.status === 'Scheduled').length,
      completed: leads.filter(l => l.status === 'Screened' || l.status === 'Completed').length,
      freeSlotsAvailable: hospital.freeScreeningSlots
    }
  });
});

// PUT update hospital profile (Hospital User)
app.put('/api/hospital/profile', authenticateToken, (req, res) => {
  if (req.user.role !== 'HOSPITAL') return res.status(403).json({ error: 'Partner Hospital access required' });

  const db = readDB();
  const hospital = db.hospitals.find(h => h.id === req.user.id);
  if (!hospital) return res.status(404).json({ error: 'Hospital profile not found' });

  const { name, phone, address, contactPerson, specialties, facilities, bedsCount, freeScreeningSlots } = req.body;

  if (name) hospital.name = name;
  if (phone) hospital.phone = phone;
  if (address) hospital.address = address;
  if (contactPerson) hospital.contactPerson = contactPerson;
  if (Array.isArray(specialties)) hospital.specialties = specialties;
  if (Array.isArray(facilities)) hospital.facilities = facilities;
  if (bedsCount !== undefined) hospital.bedsCount = Number(bedsCount);
  if (freeScreeningSlots !== undefined) hospital.freeScreeningSlots = Number(freeScreeningSlots);

  writeDB(db);
  res.json({ message: 'Hospital profile updated successfully!', hospital });
});

// PUT update lead status by hospital
app.put('/api/hospital/leads/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'HOSPITAL') return res.status(403).json({ error: 'Partner Hospital access required' });

  const { status, notes } = req.body;
  const db = readDB();
  const lead = db.leads.find(l => l.id === req.params.id && l.preferredHospitalId === req.user.id);

  if (!lead) return res.status(404).json({ error: 'Lead request not found or not assigned to your hospital.' });

  if (status) lead.status = status;
  if (notes) lead.notes = notes;

  writeDB(db);
  res.json({ message: 'Patient appointment lead updated', lead });
});

// Fallback for production serving static Vite frontend build if needed
app.use(express.static(path.join(__dirname, '../dist')));

app.use((req, res) => {
  if (fs.existsSync(path.join(__dirname, '../dist/index.html'))) {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  } else {
    res.send('Cancer Aware Bharat Backend API Server Running. Build frontend with `npm run build`.');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
