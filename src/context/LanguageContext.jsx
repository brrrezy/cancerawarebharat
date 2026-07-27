import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  EN: {
    nav: {
      home: 'Home',
      about: 'About Mission',
      hospitals: 'Network Hospitals',
      gallery: 'Gallery & Camps',
      warningSigns: 'Warning Signs',
      bookScreening: 'Book Screening',
      admin: 'Admin Portal',
      login: 'Nodal Login'
    },
    hero: {
      badge: '24/7 Nodal Oncology Support & Referral Network',
      title: 'Timely Detection Saves Lives in Bharat',
      subtitle: 'Connecting patients from rural districts to empaneled specialist oncologists before it is too late. Spreading awareness, training volunteers, and facilitating free diagnostic screenings.',
      ctaScreening: 'Book Free Screening',
      ctaHospitals: 'Find Nodal Hospital',
      statsScreenings: 'Free Screenings Completed',
      statsHospitals: 'Empaneled Centers',
      statsCamps: 'Outreach Camps Held'
    },
    about: {
      title: 'Born from a Surgeon’s Pain',
      subtitle: 'In the operating theater, Dr. Ajay Kumar witnessed too many patients arriving at advanced stages of cancer. He resolved to take the fight directly to the villages and homes of Bharat.',
      founderBadge: 'Founder & Gold Medalist Surgical Oncologist',
      founderName: 'Dr. Ajay Kumar (MBBS, MS, MCh)',
      founderQuote: '“Why wait for the disease to become incurable when we can walk into our communities and save lives early?”'
    },
    back: '← Back to Home',
    languageName: 'English'
  },
  HI: {
    nav: {
      home: 'मुख्य पृष्ठ (Home)',
      about: 'हमारा संकल्प (About)',
      hospitals: 'सहयोगी अस्पताल (Hospitals)',
      gallery: 'शिविर व गैलरी (Gallery)',
      warningSigns: 'चेतावनी संकेत (Signs)',
      bookScreening: 'जांच बुक करें (Screening)',
      admin: 'एडमिन पोर्टल',
      login: 'नोडल लॉगिन'
    },
    hero: {
      badge: '24/7 मरीज सहायता एवं रेफरल समन्वय नेटवर्क',
      title: 'समय पर सही पहचान ही जीवन रक्षा का मूलमंत्र है',
      subtitle: 'ग्रामीण व दूरदराज के क्षेत्रों से मरीजों को सही समय पर योग्य कैंसर विशेषज्ञों व पंजीकृत अस्पतालों तक पहुँचाना। जागरूकता, प्राथमिक सहायता और निःशुल्क जांच शिविरों का राष्ट्रव्यापी अभियान।',
      ctaScreening: 'निःशुल्क जांच बुक करें',
      ctaHospitals: 'नजदीकी अस्पताल खोजें',
      statsScreenings: 'निःशुल्क जांचें संपन्न',
      statsHospitals: 'सहयोगी चिकित्सा केंद्र',
      statsCamps: 'जागरूकता शिविर आयोजित'
    },
    about: {
      title: 'एक डॉक्टर की पीड़ा से जन्मा राष्ट्रव्यापी संकल्प',
      subtitle: 'ऑपरेशन थिएटर में कैंसर के अंतिम चरणों में पहुँचने वाले अनेक मरीजों की पीड़ा देखकर कैंसर सर्जन डॉ. अजय कुमार ने इस लड़ाई को गाँवों और परिवारों तक ले जाने का प्रण लिया।',
      founderBadge: 'संस्थापक एवं गोल्ड मेडलिस्ट सर्जिकल ऑन्कोलॉजिस्ट',
      founderName: 'डॉ. अजय कुमार (MBBS, MS, MCh)',
      founderQuote: '“बीमारी के गंभीर होने का इंतजार करने के बजाय, क्यों न हम स्वयं लोगों के बीच जाकर समय रहते जीवन बचाएं?”'
    },
    back: '← मुख्य पृष्ठ पर लौटें',
    languageName: 'हिंदी (Hindi)'
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('cab_language_pref') || null; // null means welcome modal will show
  });
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return !localStorage.getItem('cab_language_pref');
  });

  const selectLanguage = (langCode) => {
    setLanguage(langCode);
    localStorage.setItem('cab_language_pref', langCode);
    setShowWelcomeModal(false);
  };

  const toggleLanguage = () => {
    const nextLang = language === 'HI' ? 'EN' : 'HI';
    selectLanguage(nextLang);
  };

  const currentLang = language || 'EN';
  const t = translations[currentLang] || translations.EN;

  return (
    <LanguageContext.Provider value={{
      language: currentLang,
      selectLanguage,
      toggleLanguage,
      showWelcomeModal,
      setShowWelcomeModal,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
