const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'data.json');

// Initial seed data from Cancer Aware Bharat Website Content Master Document
const initialData = {
  hospitals: [
    {
      id: "hosp-1",
      name: "चक्रपाणी कैंसर एवं मल्टीस्पेशियलिटी हॉस्पिटल (Chakrapani Cancer Hospital)",
      city: "Varanasi",
      state: "Uttar Pradesh",
      address: "Varanasi Apex Cancer Wing, Varanasi, Uttar Pradesh 221005",
      phone: "+91 542 236 8000",
      email: "partner@tmc.gov.in", // retained demo login email for seamless testing
      password: "password123",
      verified: true,
      featured: true,
      accreditation: "Associated Nodal Referral Hospital",
      specialties: ["Surgical Oncology", "Radiation Therapy", "Chemotherapy", "Gynecologic Cancer", "Preventive OPD"],
      facilities: ["PET-CT & 3D Mammography", "Advanced OT Complex", "Dedicated Onco Ward", "Free Screening Camp Support"],
      bedsCount: 200,
      freeScreeningSlots: 50,
      rating: 4.9,
      contactPerson: "Dr. Ajay Kumar (MCh Surgical Oncology)",
      registrationDate: "2024-01-15"
    },
    {
      id: "hosp-2",
      name: "SARASWATI हॉस्पिटल एवं कैंसर सेंटर (Saraswati Hospital & Cancer Centre)",
      city: "Chunar, Mirzapur",
      state: "Uttar Pradesh",
      address: "Chunar Highway, Mirzapur District, Uttar Pradesh 231304",
      phone: "+91 5443 222 100",
      email: "cancer.care@aiims.edu", // retained demo login email for seamless testing
      password: "password123",
      verified: true,
      featured: true,
      accreditation: "Associated Regional Health Center",
      specialties: ["Obstetrics & Gynecologic Oncology", "Breast Cancer Screening", "General Surgery", "First Aid Protocol"],
      facilities: ["Pap Smear & Cytopathology", "Maternal Health Wing", "Emergency First Aid Unit", "Village Camp Desk"],
      bedsCount: 120,
      freeScreeningSlots: 40,
      rating: 4.8,
      contactPerson: "Dr. Saraswati (MBBS, MS, FMAS)",
      registrationDate: "2024-02-01"
    },
    {
      id: "hosp-3",
      name: "चन्द्रावती देवी चिकित्सालय एवं डायग्नोस्टिक सेंटर (Chandrawati Devi Hospital)",
      city: "Kachhwa, Mirzapur",
      state: "Uttar Pradesh",
      address: "Kachhwa Road, Mirzapur District, Uttar Pradesh 231501",
      phone: "+91 5443 255 300",
      email: "care@apollocancer.com", // retained demo login email for seamless testing
      password: "password123",
      verified: true,
      featured: true,
      accreditation: "Associated Rural Diagnostic Nodal Center",
      specialties: ["General Physician & OPD", "Oral Cancer Screening", "Community First Aid", "Diagnostic Imaging"],
      facilities: ["Diagnostic Pathology Lab", "X-Ray & Ultrasound", "Village Mobile Outreach", "Referral Helpdesk"],
      bedsCount: 80,
      freeScreeningSlots: 60,
      rating: 4.7,
      contactPerson: "Dr. Pradeep Vishwakarma (BAMS, CYP BHU)",
      registrationDate: "2024-03-10"
    }
  ],
  leads: [
    {
      id: "lead-101",
      patientName: "Sunita Devi (सुनीता देवी)",
      age: 48,
      gender: "Female",
      phone: "+91 98765 43210",
      email: "sunita.d@gmail.com",
      city: "Varanasi",
      cancerType: "Breast Cancer Screening (स्तन कैंसर जांच)",
      preferredHospitalId: "hosp-1",
      preferredHospitalName: "चक्रपाणी कैंसर एवं मल्टीस्पेशियलिटी हॉस्पिटल, वाराणसी",
      bookingDate: "2026-07-28",
      timeSlot: "10:00 AM - 12:00 PM",
      status: "Scheduled",
      notes: "First time mammography request under free screening drive.",
      createdAt: "2026-07-25T10:30:00Z"
    },
    {
      id: "lead-102",
      patientName: "Ramesh Patel (रमेश पटेल)",
      age: 56,
      gender: "Male",
      phone: "+91 99887 76655",
      email: "ramesh.patel@yahoo.com",
      city: "Mirzapur",
      cancerType: "Oral & Head Neck Checkup (मुंह एवं गले की जांच)",
      preferredHospitalId: "hosp-2",
      preferredHospitalName: "SARASWATI हॉस्पिटल एवं कैंसर सेंटर, चुनार",
      bookingDate: "2026-07-29",
      timeSlot: "02:00 PM - 04:00 PM",
      status: "New",
      notes: "Non-healing mouth ulcer for 3 weeks. History of tobacco use.",
      createdAt: "2026-07-26T08:15:00Z"
    }
  ],
  doctors: [
    {
      name: "Dr. Ajay Kumar (डॉ. अजय कुमार)",
      qualification: "MBBS, MS (General Surgery), MCh (Surgical Oncology), Gold Medalist",
      awards: "‘यूपी रत्न’ एवं ‘काशी रत्न’ से सम्मानित",
      specialty: "Inspiration & Surgical Oncologist (प्रेरणास्रोत एवं कैंसर सर्जन)",
      bio: "कैंसर रोगियों के उपचार और सर्जरी में निरंतर कार्य करते हुए डॉ. अजय कुमार ने महसूस किया कि कैंसर के विरुद्ध लड़ाई केवल ऑपरेशन थिएटर के भीतर नहीं जीती जा सकती। इस लड़ाई को गाँवों, परिवारों और समाज के बीच ले जाना होगा।",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Dr. Saraswati (डॉ. सरस्वती)",
      qualification: "MBBS, MS, FMAS",
      specialty: "Obstetrician & Gynecologic Oncologist (स्त्री एवं प्रसूति रोग विशेषज्ञ)",
      bio: "महिलाओं में सर्वाइकल एवं ब्रेस्ट कैंसर के प्रति जागरूकता और प्राथमिक स्वास्थ्य सहायता में अग्रणी भूमिका निभा रही हैं।",
      image: "https://images.unsplash.com/photo-1594824813566-78a9c400fa7a?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Dr. Pradeep Vishwakarma (डॉ. प्रदीप विश्वकर्मा)",
      qualification: "BAMS, CYP, IMS (BHU)",
      specialty: "General Physician & Community Health Advisor (जनरल फिजिशियन)",
      bio: "ग्रामीण क्षेत्रों में स्वास्थ्य जागरूकता, फर्स्ट एड ट्रेनिंग एवं मरीजों के प्राथमिक रेफरल मार्गदर्शन में निरंतर सेवारत।",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80"
    }
  ],
  admin: {
    email: "admin@cancerawarebharat.com",
    password: "adminpassword123",
    name: "Super Admin Desk",
    role: "ADMIN"
  },
  stats: {
    totalScreenings: 45200,
    activeHospitalsCount: 3,
    statesCovered: 1,
    campsOrganized: 340,
    livesImpacted: 62000
  }
};

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
      return initialData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading DB, using initial data:', err);
    return initialData;
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing DB:', err);
  }
}

module.exports = {
  readDB,
  writeDB
};
