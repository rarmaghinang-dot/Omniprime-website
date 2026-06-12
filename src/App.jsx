import React, { useState } from 'react';

// ==========================================
// NATIVE SVG ICONS (Completely self-contained)
// ==========================================

const IconSettings = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const IconCpu = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
  </svg>
);

const IconWrench = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const IconShieldCheck = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7s0 6 8 10z" />
    <path d="M9 11l2 2 4-4" />
  </svg>
);

const IconSearch = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconBarChart3 = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-4" />
  </svg>
);

const IconMail = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconPhone = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconMapPin = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconArrowRight = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconChevronRight = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const IconMenu = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const IconX = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Industry Icons
const IconBuilding = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </svg>
);

const IconFactory = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M17 18h1" />
    <path d="M12 18h1" />
    <path d="M7 18h1" />
  </svg>
);

const IconActivity = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const IconTruck = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const IconLandmark = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="22" x2="21" y2="22" />
    <line x1="6" y1="18" x2="6" y2="11" />
    <line x1="10" y1="18" x2="10" y2="11" />
    <line x1="14" y1="18" x2="14" y2="11" />
    <line x1="18" y1="18" x2="18" y2="11" />
    <polygon points="12 2 20 7 4 7" />
  </svg>
);

const IconHome = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const IconBookOpen = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const IconStore = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
    <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7" />
  </svg>
);

// ==========================================
// MAIN APPLICATION COMPONENT
// ==========================================

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const colors = {
    primary: '#10525A', // Deep teal
    dark: '#1C1C1E',    // Dark charcoal
    light: '#F8F9FA',   // Off-white
    white: '#FFFFFF',
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Digitalization', href: '#framework' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    {
      title: 'Mechanical Services',
      description: 'Supply, Installation, and Maintenance of critical infrastructure. Our multi-discipline engineering expertise ensures your facilities operate safely and efficiently.',
      icon: <IconWrench className="w-10 h-10" color={colors.primary} />,
      features: [
        'HVAC Systems', 
        'Fire Protection Systems', 
        'Industrial & Commercial Piping', 
        'Plumbing & Sanitary Systems',
        'Fire Detection & Alarm Systems',
        'Closed-Circuit Television (CCTV)'
      ],
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Process Digitalization',
      description: 'We replace slow, manual, and paper-based processes with custom-built digital workflows. Get real-time dashboards and lightweight digital tools designed specifically for your unique operations.',
      icon: <IconCpu className="w-10 h-10" color={colors.primary} />,
      features: [
        'Custom Real-Time Dashboards', 
        'Digitization of Manual Workflows', 
        'Cost-Effective System Integration', 
        'Hardware-to-Cloud Connection'
      ],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // ==========================================
  // SILENT NETLIFY FORM TRANSMISSION LOGIC
  // ==========================================
  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Safely format data for the server
    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      params.append(key, value);
    }
    
    // Silently stream data packet up to the Netlify endpoint
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    })
      .then(() => {
        setFormSubmitted(true);
        setTimeout(() => setFormSubmitted(false), 5000);
        form.reset(); 
      })
      .catch((error) => console.error("Submission Error: ", error));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 scroll-smooth">
      
      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-11 h-11 rounded-lg shadow-md" style={{ backgroundColor: colors.primary }}>
                <IconSettings className="w-7 h-7" color={colors.white} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight leading-none" style={{ color: colors.dark }}>OmniPrime</span>
                <span className="text-[0.6rem] font-bold tracking-[0.18em] uppercase mt-1 text-slate-500">Engineering Services</span>
              </div>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm font-semibold hover:opacity-80 transition-opacity" style={{ color: colors.dark }}>
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="px-6 py-2.5 rounded-md text-white font-semibold transition-transform hover:scale-[1.02] shadow-sm hover:shadow" style={{ backgroundColor: colors.primary }}>
                Get a Quote
              </a>
            </div>
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-800 hover:opacity-80 focus:outline-none">
                {isMobileMenuOpen ? <IconX className="w-7 h-7" /> : <IconMenu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-4 pt-3 pb-6 space-y-2 shadow-lg">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="block px-3 py-2.5 rounded-md text-base font-semibold text-slate-800 hover:bg-slate-50" onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
              <div className="pt-2">
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center py-3 rounded-md text-white font-bold" style={{ backgroundColor: colors.primary }}>
                  Get a Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24" style={{ backgroundColor: colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <p className="text-sm font-bold tracking-[0.25em] uppercase mb-4" style={{ color: colors.primary }}>
              Supply, Installation & Maintenance
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6" style={{ color: colors.dark }}>
              PRECISION.<br />POWER.<br />PROGRESS.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
              OmniPrime bridges the gap between physical mechanical operations and next-generation digitalization. From HVAC and piping to intelligent workflow systems, we deliver multi-discipline engineering for every industry—scaled and priced to fit businesses of any size.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a href="#services" className="px-8 py-4 rounded-md text-white font-bold flex items-center justify-center transition-transform hover:scale-[1.02] shadow-md" style={{ backgroundColor: colors.primary }}>
                View Services <IconArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a href="#contact" className="px-8 py-4 rounded-md font-bold flex items-center justify-center border-2 transition-all hover:bg-slate-100" style={{ color: colors.dark, borderColor: colors.dark }}>
                Contact Our Engineers
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 w-full relative">
            <div className="aspect-video md:aspect-[4/3] bg-slate-200 rounded-2xl overflow-hidden shadow-2xl relative border-4 border-white">
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80" alt="OmniPrime Industrial Engineering Workspace" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-xl flex items-center space-x-4 border-l-4" style={{ borderColor: colors.primary }}>
              <IconShieldCheck className="w-9 h-9" color={colors.primary} />
              <div>
                <p className="font-bold text-sm text-slate-800">Proven Track Record</p>
                <p className="text-xs text-slate-500 font-medium">Timely Project Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US & OUR TEAM SECTION */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-extrabold tracking-[0.3em] uppercase mb-3" style={{ color: colors.primary }}>About Us</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6" style={{ color: colors.dark }}>Dedicated to Safety, Quality, and Timely Delivery</h2>
          <div className="w-20 h-1.5 mx-auto rounded mb-8" style={{ backgroundColor: colors.primary }}></div>
          <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
            Our team is composed of licensed engineers, certified safety officers, trained technicians, and experienced project managers. Each member is dedicated to upholding OmniPrime's highest standards of mechanical excellence and process optimization. We take pride in offering affordable, Philippine-based solutions that make complicated processes efficient for businesses of all scales.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-left grid md:grid-cols-2 gap-6">
             <div>
                <h4 className="font-extrabold text-lg mb-4" style={{ color: colors.dark }}>Why Choose OmniPrime</h4>
                <ul className="space-y-3">
                  {[
                    'Multi-discipline engineering expertise',
                    'Dedicated project management team',
                    'Strong commitment to safety and standards',
                    'Flexible and responsive to client needs',
                    'Proven track record in timely project delivery'
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start text-sm font-semibold text-slate-700">
                      <IconShieldCheck className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" color={colors.primary} />
                      {point}
                    </li>
                  ))}
                </ul>
             </div>
             <div className="flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80" alt="Team of Engineers" className="rounded-xl shadow-md" />
             </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24" style={{ backgroundColor: colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-extrabold tracking-[0.3em] uppercase mb-3" style={{ color: colors.primary }}>Our Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: colors.dark }}>Our Services</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-shadow flex flex-col">
                <div className="h-60 overflow-hidden relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-md">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-extrabold mb-4" style={{ color: colors.dark }}>{service.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed text-sm font-medium">
                      {service.description}
                    </p>
                  </div>
                  <ul className="space-y-3.5 pt-4 border-t border-slate-100">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm font-semibold text-slate-700">
                        <IconChevronRight className="w-5 h-5 mr-3 flex-shrink-0" color={colors.primary} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE DIGITALIZATION FRAMEWORK SECTION */}
      <section id="framework" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-xs font-extrabold tracking-[0.3em] uppercase mb-3" style={{ color: colors.primary }}>Digitalization Methodology</p>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6" style={{ color: colors.dark }}>How We Digitize Your Manual Processes</h2>
            <p className="text-lg text-slate-600 font-medium">
              We know that large-scale software solutions are bloated and expensive. At OmniPrime, we build custom, cost-effective digital dashboards and tools specifically designed to fit your unique day-to-day operations—making complicated processes efficient for businesses of any size.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20 relative">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center relative z-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md text-white" style={{ backgroundColor: colors.primary }}>
                <IconSearch className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: colors.dark }}>Step 1: Assess & Align</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We don't sell cookie-cutter software. Our engineers study your manual processes, paper logs, and specific bottlenecks to see how you actually work.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center relative z-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md text-white" style={{ backgroundColor: colors.primary }}>
                <IconCpu className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: colors.dark }}>Step 2: Build & Digitize</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We convert your slow, manual workflows into lightweight digital tools. We replace clipboards and manual entry with custom-built solutions tailored to your team's reality.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center relative z-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md text-white" style={{ backgroundColor: colors.primary }}>
                <IconBarChart3 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: colors.dark }}>Step 3: Visualize & Control</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                All data is connected to a single, easy-to-read live dashboard. You get real-time visibility into performance, inventory, and schedules from any device.
              </p>
            </div>
          </div>

          {/* INDUSTRIES WE SERVE GRID */}
          <div className="border-t border-slate-200 pt-16 text-center">
            <h3 className="text-3xl font-extrabold mb-6" style={{ color: colors.dark }}>Industries We Serve</h3>
            <p className="text-slate-600 max-w-2xl mx-auto mb-10 text-sm font-medium">
              We provide mechanical installations and custom process digitalization across a wide array of sectors. Whether you need heavy plant infrastructure or an affordable, custom inventory tracker for a small business, we build the solution.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconBuilding className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Commercial Buildings</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconFactory className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Manufacturing & Industrial</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconActivity className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Hospitals & Healthcare</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconTruck className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Warehouses & Logistics</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconLandmark className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Government & Infrastructure</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group">
                <IconHome className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Residential & Mixed-use</h4>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group bg-teal-50/30">
                <IconBookOpen className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Academe & Education</h4>
                <p className="text-xs text-slate-500">Student records & facilities</p>
              </div>
              <div className="p-6 rounded-xl border border-slate-100 hover:border-teal-600 hover:shadow-lg transition-all flex flex-col items-center group bg-teal-50/30">
                <IconStore className="w-10 h-10 mb-3 text-slate-400 group-hover:text-[#10525A] transition-colors" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Small & Medium Enterprises</h4>
                <p className="text-xs text-slate-500">Inventory & workflow tracking</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24" style={{ backgroundColor: colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: colors.dark }}>Connect With Our Desk</h2>
            <p className="text-slate-600 max-w-2xl mx-auto font-medium">
              Discuss custom digital dashboards, process modernization, or mechanical installations with our engineers today.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
            <div className="lg:w-1/3 space-y-8">
              <div className="flex items-start">
                <div className="bg-white p-3.5 rounded-xl shadow-md mr-4">
                  <IconMapPin className="w-6 h-6" color={colors.primary} />
                </div>
                <div>
                  <h4 className="font-extrabold mb-1 text-base" style={{ color: colors.dark }}>Location</h4>
                  <p className="text-slate-600 text-sm font-semibold">Sipat Plaridel, Bulacan<br />Philippines</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-white p-3.5 rounded-xl shadow-md mr-4">
                  <IconPhone className="w-6 h-6" color={colors.primary} />
                </div>
                <div>
                  <h4 className="font-extrabold mb-1 text-base" style={{ color: colors.dark }}>Phone</h4>
                  <p className="text-slate-600 text-sm font-semibold">0998-926-276<br />0952-450-2137</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-white p-3.5 rounded-xl shadow-md mr-4">
                  <IconMail className="w-6 h-6" color={colors.primary} />
                </div>
                <div>
                  <h4 className="font-extrabold mb-1 text-base" style={{ color: colors.dark }}>Email Addresses</h4>
                  <p className="text-slate-600 text-xs font-semibold overflow-hidden text-ellipsis">rrmaghinang.omniprime@gmail.com<br/>mvmaghinang.omniprime@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-100">
              {formSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-4 border border-teal-100">
                    <IconShieldCheck className="w-9 h-9" color={colors.primary} />
                  </div>
                  <h3 className="text-2xl font-extrabold mb-2 text-slate-800">Inquiry Received!</h3>
                  <p className="text-slate-600 max-w-sm text-sm font-semibold">Thank you. Your project details have been successfully transmitted. Our engineering supervisors will contact you shortly.</p>
                </div>
              ) : (
                <form name="omniprime-inquiries" method="POST" onSubmit={handleContactSubmit} className="space-y-6" data-netlify="true">
                  <input type="hidden" name="form-name" value="omniprime-inquiries" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Name</label>
                      <input name="name" required type="text" className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#10525A] outline-none bg-slate-50/50" placeholder="Your Name" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Company / Institution</label>
                      <input name="company" required type="text" className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#10525A] outline-none bg-slate-50/50" placeholder="e.g. Acme SME or XYZ School" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email</label>
                      <input name="email" required type="email" className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#10525A] outline-none bg-slate-50/50" placeholder="Email Address" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Service Required</label>
                      <select name="service" className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#10525A] outline-none bg-white text-slate-600 font-semibold text-sm">
                        <option>Mechanical Installation & Maintenance</option>
                        <option>Process Digitalization & Custom Dashboards</option>
                        <option>Both Services</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Project Details</label>
                    <textarea name="details" required rows={4} className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#10525A] outline-none resize-none bg-slate-50/50 font-medium" placeholder="Describe your mechanical service needs or the manual processes (like inventory) you want to digitize..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 px-4 rounded-lg text-white font-bold text-base transition-transform hover:scale-[1.01] shadow-md" style={{ backgroundColor: colors.primary }}>
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1C1C1E] pt-16 pb-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2.5 mb-6">
                <div className="flex items-center justify-center w-8 h-8 rounded" style={{ backgroundColor: colors.primary }}>
                  <IconSettings className="w-5 h-5" color={colors.white} />
                </div>
                <span className="text-2xl font-bold tracking-tight">OmniPrime</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md text-sm leading-relaxed font-medium">
                Precision. Power. Progress. Delivering multi-discipline engineering expertise, mechanical installations, and affordable custom process digitalization for businesses of all sizes across the Philippines.
              </p>
            </div>
            <div>
              <h4 className="text-base font-bold mb-4 text-white">Contact Info</h4>
              <ul className="space-y-2 text-sm text-gray-400 font-medium">
                <li>Sipat Plaridel, Bulacan</li>
                <li>0998-926-276 / 0952-450-2137</li>
                <li>rrmaghinang.omniprime@gmail.com</li>
                <li>mvmaghinang.omniprime@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium">
            <p>&copy; {new Date().getFullYear()} OmniPrime Engineering Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;