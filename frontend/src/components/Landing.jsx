import React, { useState, useEffect, useRef } from 'react';
import './styles/landing.css';
import logo from '../assets/LifeTrack_logo.png';
import landingImg from '../assets/landingImg.jpeg';
import whoAreWe from '../assets/whoAreWe.jpeg';

// ============================================================================
// TOP-LEVEL DATA CONSTANTS 
// ============================================================================

// --- SECTION 3 DATA: SERVICES & CORE CAPABILITIES ---
const SERVICES_DATA = [
    {
        id: 'lifelong',
        title: 'Lifelong Health Profile',
        badge: 'Birth to Senior',
        category: 'Core Profile',
        colorTheme: 'blue',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
            </svg>
        ),
        desc: "Bridges Sri Lanka's childhood baby card and growth records into a continuous adult health profile under one National Health ID.",
        pills: ['Baby Card Bridge', 'Unified Health ID', 'Lifelong History'],
        details: {
            subtitle: 'Continuous health timeline from birth to senior care',
            highlights: [
                'Automated transfer from Sri Lankan Child Health Development Record (Baby Card) at age 18.',
                'Single immutable National Health ID linking all lifelong clinical encounters.',
                'Encrypted timeline tracking blood pressure, blood glucose, surgical history, and vitals.',
                'Enables seamless transitions between government hospitals, private clinics, and dispensaries.'
            ]
        }
    },
    {
        id: 'vault',
        title: 'Secure Health Document Vault',
        badge: 'Encrypted Vault',
        category: 'Document Storage',
        colorTheme: 'teal',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        desc: 'Encrypted storage for prescriptions, diagnostic lab reports, discharge summaries, and high-resolution imaging (X-Ray, MRI, CT).',
        pills: ['DICOM / PDF Support', 'Lab Integrations', 'PDPA Compliant'],
        details: {
            subtitle: 'Encrypted cloud vault for all your medical records',
            highlights: [
                'Complies with Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022.',
                'Supports high-resolution radiology scans (DICOM format), MRI, CT, and UltraSound imaging.',
                'Instant upload integration from diagnostic labs across Sri Lanka with automated classification.',
                'Client-side zero-knowledge encryption ensures only authorized parties can decrypt records.'
            ]
        }
    },
    {
        id: 'consent',
        title: 'Doctor Access & Consent Portal',
        badge: '100% Patient Control',
        category: 'Consent & Security',
        colorTheme: 'rose',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
        desc: 'Zero default access. Patient explicitly approves doctor access requests via time-limited OTP tokens or secure QR scanning.',
        pills: ['Time-Limited OTP', 'Full Audit Log', 'Instant Revoke'],
        details: {
            subtitle: 'Complete patient ownership over medical data privacy',
            highlights: [
                'Zero automatic access for doctors, specialists, or private hospitals.',
                'Access granted exclusively via 6-digit SMS OTP or patient-presented QR authorization.',
                'Configurable access durations (e.g. 1 hour for OPD consultation, 24 hours for hospital stay).',
                'Comprehensive real-time access audit log detailing doctor name, SLMC registration, hospital, and timestamp.'
            ]
        }
    },
    {
        id: 'emergency',
        title: 'Emergency Access Card',
        badge: '24/7 Paramedic Access',
        category: 'Emergency Care',
        colorTheme: 'indigo',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        ),
        desc: 'Physical QR card or lockscreen code exposing vital triage data (blood type, severe allergies, chronic conditions) to first-responders without login.',
        pills: ['No-Login Triage', '1990 Hotline Link', 'Vital Rescue Info'],
        details: {
            subtitle: 'Life-saving emergency access when seconds count',
            highlights: [
                'First-responders and paramedics scan QR card without requiring patient login or password.',
                'Displays strictly triage-critical data: Blood Group, Severe Drug Allergies, Chronic Conditions, Current Medications, and Emergency Contacts.',
                'Prevents fatal drug interactions during unconscious emergency room admissions.',
                'Direct phone integration with Sri Lanka 1990 Suwa Seriya Emergency Ambulance Response.'
            ]
        }
    },
    {
        id: 'family',
        title: 'Family Medical Tree',
        badge: 'Hereditary Mapping',
        category: 'Family Care',
        colorTheme: 'emerald',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        desc: 'Map multi-generational family health histories to assist doctors in identifying hereditary disease risks and genetic patterns.',
        pills: ['Multi-Gen Mapping', 'Hereditary Risk Tree', 'Caregiver Links'],
        details: {
            subtitle: 'Preventive healthcare insights across generations',
            highlights: [
                'Interconnect health profiles of children, parents, and grandparents under consent-linked family nodes.',
                'Trace hereditary risk factors such as Diabetes, Hypertension, Cardiac conditions, and Thalassaemia.',
                'Enables doctors to tailor proactive screening schedules based on verified genetic predispositions.',
                'Caregiver mode permits authorized adults to manage records for dependents and elderly relatives.'
            ]
        }
    },
    {
        id: 'alerts',
        title: 'Smart Health Alerts & Reminders',
        badge: 'Automated Alerts',
        category: 'Smart Care',
        colorTheme: 'amber',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
        ),
        desc: 'Automated notification engine for childhood vaccination milestones, prescription refill reminders, and clinic follow-ups.',
        pills: ['Vaccine Tracking', 'Medication Refills', 'SMS & App Push'],
        details: {
            subtitle: 'Never miss a critical immunization or prescription schedule',
            highlights: [
                "Sri Lankan National Expanded Programme on Immunization (EPI) automated schedule reminders for infants.",
                'Prescription refill alerts triggered before chronic medications run out.',
                'Follow-up clinic appointment notifications sent via SMS and push notifications.',
                'Custom health screening prompts tailored to age group and clinical history.'
            ]
        }
    }
];

// --- SECTION 4 DATA: ABOUT OUR SYSTEM PILLARS ---
const ABOUT_PILLARS_DATA = [
    {
        id: 'id',
        title: 'One Person → One Lifelong ID',
        desc: "Digitizes and connects Sri Lanka's Child Health Development Record (Baby Card) to your continuous adult health profile.",
        colorTheme: 'blue',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
            </svg>
        )
    },
    {
        id: 'consent',
        title: '100% Patient Consent Control',
        desc: 'Healthcare providers get zero default access. Patient authorizes temporary access via time-limited OTP or QR verification.',
        colorTheme: 'teal',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
            </svg>
        )
    },
    {
        id: 'emergency',
        title: 'First-Responder Emergency QR',
        desc: 'Instantly exposes vital triage data (blood type, severe allergies, chronic conditions) to paramedics without login.',
        colorTheme: 'rose',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        )
    },
    {
        id: 'vault',
        title: 'Encrypted Vault & Scans',
        desc: 'Encrypted cloud storage for MRI scans, X-Rays, lab reports, and prescriptions complying with Sri Lanka PDPA Act No. 9.',
        colorTheme: 'emerald',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        )
    }
];

// --- SECTION 6 DATA: SUPPORT & FAQ ACCORDION ---
const FAQS_DATA = [
    {
        category: 'Identity & ID',
        q: 'How do I create my LifeTrack profile?',
        a: 'Every citizen is issued a National Health ID at birth, which becomes their LifeTrack account. Adults without one yet can register with their NIC, and a guardian can create an account for a child.'
    },
    {
        category: 'Consent & Privacy',
        q: 'Who can see my medical records?',
        a: "Only you, until you approve a doctor's access request with an OTP or QR code. Access is time-limited and logged, so you always know who viewed your history and when."
    },
    {
        category: 'Emergency QR',
        q: "What happens if I'm unconscious and can't log in?",
        a: 'First responders can scan your Emergency Access Card without any login. It shows only critical details: blood type, severe allergies, chronic conditions and current medications — nothing else.'
    },
    {
        category: 'Emergency Response',
        q: 'How can I contact emergency services?',
        a: 'Click the "Emergency Access" button on the top navigation bar or dial Sri Lanka Emergency Ambulance Service (1990 Suwa Seriya / +94 11 234 5678) for immediate priority response.'
    },
    {
        category: 'Record Sharing',
        q: 'Can I share my medical records with other doctors or hospitals?',
        a: "Yes, you can securely share specific records with your doctor's consent. The system tracks every access, giving you complete control and visibility."
    },
    {
        category: 'Document Storage',
        q: 'What types of medical documents can I store on LifeTrack?',
        a: "You can store prescriptions, lab reports, immunization records, doctor's notes, radiology images (X-Ray, MRI, CT), and discharge summaries in an encrypted format complying with Sri Lanka PDPA Act No. 9."
    },
    {
        category: 'Baby Card',
        q: 'What happens to my childhood baby card?',
        a: "It's digitized automatically. Vaccination and growth records from Sri Lanka's Child Health Development Record (Baby Card) carry forward seamlessly into your adult profile."
    },
    {
        category: 'Emergency Contacts',
        q: 'How do I update my emergency contact information?',
        a: "You can update your emergency contacts through your profile settings in the LifeTrack portal. Ensure this information is kept current for prompt first-responder notifications."
    }
];

// ============================================================================
// MAIN LANDING COMPONENT
// ============================================================================

export default function Landing({ onOpenLogin, onOpenEmergency }) {
    // ------------------------------------------------------------------------
    // SECTION 1 & 2 STATE: HEADER & HERO CONSTELLATION
    // ------------------------------------------------------------------------
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeNav, setActiveNav] = useState('home');
    const canvasRef = useRef(null);

    // ------------------------------------------------------------------------
    // SECTION 3 STATE: SERVICES MODAL
    // ------------------------------------------------------------------------
    const [selectedServiceModal, setSelectedServiceModal] = useState(null);

    // ------------------------------------------------------------------------
    // SECTION 6 STATE: FAQ ACCORDION & CONTACT FORM
    // ------------------------------------------------------------------------
    const [faqOpen, setFaqOpen] = useState(null);
    const [contactForm, setContactForm] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });
    const [contactSuccess, setContactSuccess] = useState(false);

    // ------------------------------------------------------------------------
    // SECTION 1 EFFECT & HANDLERS: NAVBAR SCROLL & SMOOTH CLICK
    // ------------------------------------------------------------------------
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, sectionId) => {
        e.preventDefault();
        setActiveNav(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // ------------------------------------------------------------------------
    // SECTION 2 EFFECT: HERO BACKGROUND CONSTELLATION MESH
    // ------------------------------------------------------------------------
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let width = (canvas.width = canvas.parentElement.offsetWidth);
        let height = (canvas.height = canvas.parentElement.offsetHeight);

        const handleResize = () => {
            if (!canvas || !canvas.parentElement) return;
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
        };
        window.addEventListener('resize', handleResize);

        const particleCount = Math.min(Math.floor(width / 20), 55);
        const particles = [];
        const colors = ['rgba(15, 98, 146, ', 'rgba(0, 168, 150, ', 'rgba(2, 132, 199, '];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.7,
                vy: (Math.random() - 0.5) * 0.7,
                radius: Math.random() * 2.5 + 1.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: Math.random() * 0.5 + 0.3
            });
        }

        let mouse = { x: null, y: null, maxDist: 140 };
        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };
        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        const heroEl = canvas.parentElement;
        heroEl.addEventListener('mousemove', handleMouseMove);
        heroEl.addEventListener('mouseleave', handleMouseLeave);

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color + p.alpha + ')';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 115) {
                        const lineAlpha = (1 - dist / 115) * 0.35;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(15, 98, 146, ${lineAlpha})`;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }

                if (mouse.x !== null && mouse.y !== null) {
                    const mdx = p.x - mouse.x;
                    const mdy = p.y - mouse.y;
                    const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                    if (mdist < mouse.maxDist) {
                        const mAlpha = (1 - mdist / mouse.maxDist) * 0.45;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(0, 168, 150, ${mAlpha})`;
                        ctx.lineWidth = 1.1;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', handleResize);
            heroEl.removeEventListener('mousemove', handleMouseMove);
            heroEl.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // ------------------------------------------------------------------------
    // SECTION 6 HANDLERS: FAQ ACCORDION TOGGLE & CONTACT FORM SUBMIT
    // ------------------------------------------------------------------------
    const toggleFaq = (index) => {
        setFaqOpen(faqOpen === index ? null : index);
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        setContactSuccess(true);
        setTimeout(() => setContactSuccess(false), 5000);
    };

    // ========================================================================
    // RENDER JSX (STRICT CHRONOLOGICAL SECTION ORDER)
    // ========================================================================
    return (
        <div className="landing-container">
            {/* 1. NAVIGATION HEADER */}
            <header className={`med-header ${isScrolled ? 'scrolled' : ''}`}>
                <a href="#home" className="med-brand" onClick={(e) => handleNavClick(e, 'home')}>
                    <div className="med-logo-icon">
                        <img src={logo} alt="LifeTrack Logo" style={{ width: 30, height: 30, objectFit: 'contain' }} />
                    </div>
                    <div className="med-brand-text">
                        <h2>LifeTrack</h2>
                        <span>Healthcare & Medical</span>
                    </div>
                </a>

                <ul className="med-nav-menu">
                    <li className={`med-nav-item ${activeNav === 'home' ? 'active' : ''}`}>
                        <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>HOME</a>
                    </li>
                    <li className={`med-nav-item ${activeNav === 'services' ? 'active' : ''}`}>
                        <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>SERVICES</a>
                    </li>
                    <li className={`med-nav-item ${activeNav === 'about' ? 'active' : ''}`}>
                        <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>ABOUT US</a>
                    </li>
                    <li className={`med-nav-item ${activeNav === 'faq' ? 'active' : ''}`}>
                        <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ & CONTACT</a>
                    </li>
                </ul>

                <div className="med-header-actions">
                    <button className="med-btn-emergency-nav" onClick={onOpenEmergency}>
                        <span className="emergency-red-dot"></span>
                        <span>Emergency Access</span>
                    </button>

                    <button className="med-btn-portal-nav" onClick={onOpenLogin}>
                        <span>Register</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </header>

            {/* 2. HERO BANNER SECTION (#home) */}
            <section id="home" className="med-hero">
                <canvas ref={canvasRef} className="hero-constellation-canvas" />
                <div className="med-hero-backdrop-glow"></div>

                <div className="med-hero-wrap">
                    <div className="med-hero-content-left">
                        <div className="med-eyebrow">
                            TRUSTED HEALTHCARE FOR YOUR FAMILY
                        </div>

                        <h1 className="med-hero-title">
                            Your Health for a <br />
                            <span className="highlight-blue">Our Priority</span>
                        </h1>

                        <p className="lede">
                            Sri Lanka’s centralized digital health record system that unifies all your healthcare records and emergency information in one secure, patient-controlled, lifelong health profile.
                        </p>

                        <div className="med-hero-ctas">
                            <button className="med-btn-pill-primary" onClick={onOpenLogin}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                                <span>REGISTER</span>
                            </button>

                            <button
                                className="med-btn-pill-outline"
                                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <span className="play-icon-circle">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                    </svg>
                                </span>
                                <span>LEARN MORE</span>
                            </button>
                        </div>

                        <div className="lifetrack-hero-trust-bar">
                            <div className="trust-pill-card">
                                <div className="trust-pill-icon shield-blue">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F6292" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </div>
                                <div className="trust-pill-text">
                                    <strong>PDPA Act No. 9 Compliant</strong>
                                    <span>Sri Lanka Personal Data Protection</span>
                                </div>
                            </div>

                            <div className="trust-pill-card">
                                <div className="trust-pill-icon key-teal">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00A896" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                </div>
                                <div className="trust-pill-text">
                                    <strong>100% Patient Consent</strong>
                                    <span>Time-Limited OTP & QR Doctor Access</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="med-hero-image-wrap">
                        <div className="med-hero-img-card">
                            <img src={landingImg} alt="Healthcare & Medical" />

                            <div className="med-floating-badge badge-top-right">
                                <div className="badge-icon-box badge-icon-blue">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F6292" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </div>
                                <div className="badge-text-meta">
                                    <strong>Encrypted Vault</strong>
                                    <span>100% Private & Consent-Driven</span>
                                </div>
                            </div>

                            <div className="med-floating-badge badge-bottom-left">
                                <div className="badge-icon-box badge-icon-teal">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A896" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="7" height="7" rx="1" />
                                        <rect x="14" y="3" width="7" height="7" rx="1" />
                                        <rect x="3" y="14" width="7" height="7" rx="1" />
                                        <path d="M14 14h3v3h-3z" />
                                        <path d="M18 18h3v3h-3z" />
                                    </svg>
                                </div>
                                <div className="badge-text-meta">
                                    <strong>Emergency QR Card</strong>
                                    <span>Scan-Ready for First Responders</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="med-hero-bottom-fade"></div>
            </section>

            {/* 3. CORE SYSTEM CAPABILITIES / SERVICES SECTION (#services) */}
            <section id="services" className="med-section med-services-section">
                <div className="med-services-header">
                    <div className="med-services-header-content">
                        <div className="med-services-eyebrow">
                            <span className="eyebrow-pulse"></span>
                            <span>CORE SYSTEM CAPABILITIES</span>
                        </div>
                        <h2 className="med-services-title">Lifelong Health Services</h2>
                        <p className="med-services-subtitle">
                            From birth registration to senior care — patient-controlled, consent-first, and unified across Sri Lanka's healthcare ecosystem.
                        </p>
                    </div>
                </div>

                <div className="med-services-bento">
                    {SERVICES_DATA.map((svc) => (
                        <div
                            key={svc.id}
                            className={`bento-card bento-card-${svc.colorTheme}`}
                            onClick={() => setSelectedServiceModal(svc)}
                        >
                            <div className="bento-card-glass-glow"></div>

                            <div className="bento-card-top">
                                <div className={`bento-icon-box icon-${svc.colorTheme}`}>
                                    {svc.icon}
                                </div>
                                <span className={`bento-badge badge-${svc.colorTheme}`}>{svc.badge}</span>
                            </div>

                            <div className="bento-card-body">
                                <h3 className="bento-card-title">{svc.title}</h3>
                                <p className="bento-card-desc">{svc.desc}</p>
                            </div>

                            <div className="bento-card-footer">
                                <div className="bento-pills-list">
                                    {svc.pills.map((pill, idx) => (
                                        <span key={idx} className="bento-pill-tag">
                                            <span className="pill-dot"></span>
                                            {pill}
                                        </span>
                                    ))}
                                </div>
                                <button className="bento-detail-btn" aria-label={`View details for ${svc.title}`}>
                                    <span>Details</span>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Service Detail Modal */}
                {selectedServiceModal && (
                    <div className="med-modal-overlay" onClick={() => setSelectedServiceModal(null)}>
                        <div className="med-modal-content" onClick={(e) => e.stopPropagation()}>
                            <button className="med-modal-close" onClick={() => setSelectedServiceModal(null)}>
                                &times;
                            </button>

                            <div className="med-modal-header">
                                <div className={`bento-icon-box icon-${selectedServiceModal.colorTheme}`} style={{ width: 46, height: 46 }}>
                                    {selectedServiceModal.icon}
                                </div>
                                <div>
                                    <span className={`bento-badge badge-${selectedServiceModal.colorTheme}`} style={{ marginBottom: 6, display: 'inline-block' }}>
                                        {selectedServiceModal.badge}
                                    </span>
                                    <h3>{selectedServiceModal.title}</h3>
                                    <p className="med-modal-subtitle">{selectedServiceModal.details.subtitle}</p>
                                </div>
                            </div>

                            <div className="med-modal-body">
                                <p className="med-modal-desc">{selectedServiceModal.desc}</p>

                                <h4>Key Workflow Features:</h4>
                                <ul className="med-modal-highlights">
                                    {selectedServiceModal.details.highlights.map((item, idx) => (
                                        <li key={idx}>
                                            <span className="highlight-check">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="med-modal-footer">
                                <button className="med-btn med-btn-pill-primary" onClick={() => setSelectedServiceModal(null)}>
                                    Close Details
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* 4. ABOUT OUR SYSTEM SECTION (#about) */}
            <section id="about" className="med-section med-about-section">
                <div className="med-about-container">
                    <div className="med-about-header">
                        <div className="med-services-eyebrow">
                            <span className="eyebrow-pulse"></span>
                            <span>WHO WE ARE · LIFETRACK DIGITAL HEALTH</span>
                        </div>
                        <h2 className="med-about-title">Pioneering Lifelong Digital Health for Sri Lanka</h2>
                        <p className="med-about-subtitle">
                            LifeTrack unifies Sri Lanka's healthcare journey into a single, patient-controlled digital profile that bridging childhood growth records directly into lifelong adult health history.
                        </p>
                    </div>

                    <div className="med-about-grid">
                        {/* Left Column: 4 Key Pillar Glass Cards */}
                        <div className="med-about-pillars">
                            {ABOUT_PILLARS_DATA.map((pillar) => (
                                <div key={pillar.id} className={`about-pillar-card pillar-${pillar.colorTheme}`}>
                                    <div className={`pillar-icon-box icon-${pillar.colorTheme}`}>
                                        {pillar.icon}
                                    </div>
                                    <div className="pillar-content">
                                        <h4>{pillar.title}</h4>
                                        <p>{pillar.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Column: Hero Visual Image Frame & Levitating Badges */}
                        <div className="med-about-visual">
                            <div className="med-about-img-frame">
                                <img src={whoAreWe} alt="LifeTrack Lifelong Health System" className="med-about-img-styled" />

                                <div className="about-glass-badge badge-top">
                                    <span className="badge-dot pulse-teal"></span>
                                    <div>
                                        <strong>PDPA Act No. 9 Compliant</strong>
                                        <span>Sri Lanka Data Protection Standard</span>
                                    </div>
                                </div>

                                <div className="about-glass-badge badge-bottom">
                                    <span className="badge-dot pulse-blue"></span>
                                    <div>
                                        <strong>Baby Card Integration</strong>
                                        <span>Continuous Birth-to-Senior Record</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. EMERGENCY PRIORITY STRIP (#emergency-banner) */}
            <section id="emergency-banner" className="med-section med-emergency-section">
                <div className="med-emergency-card-modern">
                    <div className="med-emergency-card-glow"></div>
                    <div className="med-emergency-card-content">
                        <div className="med-emergency-badge">
                            <span className="emergency-live-pulse"></span>
                            <span>24/7 PRIORITY ACCESSIBLE</span>
                        </div>
                        <h3 className="med-emergency-title">Instant Emergency Health Summary</h3>
                        <p className="med-emergency-desc">
                            First responders and paramedics can scan your physical QR card or lockscreen code without login to access essential life-saving data: blood type, severe allergies, chronic conditions, and emergency contacts.
                        </p>
                        <div className="med-emergency-actions">
                            <button className="med-btn-emergency-action" onClick={onOpenEmergency}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                                </svg>
                                <span>Launch Emergency QR Card</span>
                            </button>
                            <a href="tel:1990" className="med-btn-phone-action">
                                <span className="phone-icon-box">📞</span>
                                <span>1990 - Sri Lanka Emergency Hotline (Suwa Seriya)</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. FAQ & CONTACT FORM DUAL SECTION (#faq) */}
            <section id="faq" className="med-section med-support-section">
                <div className="med-services-header" style={{ marginBottom: '32px' }}>
                    <div className="med-services-header-content">
                        <div className="med-services-eyebrow">
                            <span className="eyebrow-pulse"></span>
                            <span>SUPPORT & FREQUENTLY ASKED QUESTIONS</span>
                        </div>
                        <h2 className="med-services-title">How Can We Help You Today?</h2>
                        <p className="med-services-subtitle">
                            Get answers to common questions about National Health ID registration, OTP doctor consent, emergency access, and baby card digitization.
                        </p>
                    </div>
                </div>

                <div className="med-dual-grid-modern">
                    {/* Contact / Enquiry Form */}
                    <div id="contact-form" className="med-contact-card-glass">
                        <div className="contact-card-header">
                            <div className="contact-icon-bubble">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F6292" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            </div>
                            <div>
                                <h3>Get In Touch With Us</h3>
                                <p>Questions, partnership enquiries, or feedback? Send us a message.</p>
                            </div>
                        </div>

                        {contactSuccess ? (
                            <div className="med-contact-success">
                                <span className="success-icon">✓</span>
                                <div>
                                    <strong>Message Submitted Successfully!</strong>
                                    <p>Our LifeTrack support team will respond to your query shortly.</p>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleContactSubmit} className="med-contact-form">
                                <div className="med-form-group">
                                    <label>FULL NAME</label>
                                    <input
                                        type="text"
                                        required
                                        className="med-input-modern"
                                        placeholder="e.g. Nimal Perera"
                                        value={contactForm.name}
                                        onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                                    />
                                </div>

                                <div className="med-form-row">
                                    <div className="med-form-group">
                                        <label>PHONE NUMBER</label>
                                        <input
                                            type="tel"
                                            required
                                            className="med-input-modern"
                                            placeholder="+94 77 123 4567"
                                            value={contactForm.phone}
                                            onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="med-form-group">
                                        <label>EMAIL ADDRESS</label>
                                        <input
                                            type="email"
                                            required
                                            className="med-input-modern"
                                            placeholder="nimal@example.com"
                                            value={contactForm.email}
                                            onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="med-form-group">
                                    <label>YOUR MESSAGE</label>
                                    <textarea
                                        rows={3}
                                        required
                                        className="med-input-modern"
                                        placeholder="Tell us how we can help with your LifeTrack health record..."
                                        value={contactForm.message}
                                        onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button type="submit" className="med-btn-contact-submit">
                                    <span>Send Message</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                </button>
                            </form>
                        )}
                    </div>

                    {/* FAQ Accordion List */}
                    <div className="med-faq-wrap-modern">
                        <div className="med-faq-accordion-list">
                            {FAQS_DATA.map((f, i) => (
                                <div key={i} className={`med-faq-item-modern ${faqOpen === i ? 'open' : ''}`}>
                                    <div className="med-faq-header" onClick={() => toggleFaq(i)}>
                                        <div className="faq-question-text">
                                            <span className="faq-category-badge">{f.category}</span>
                                            <h4>{f.q}</h4>
                                        </div>
                                        <div className="faq-toggle-icon">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </div>
                                    </div>
                                    {faqOpen === i && (
                                        <div className="med-faq-body">
                                            <p>{f.a}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. FOOTER SECTION */}
            <footer className="med-footer-modern">
                <div className="med-footer-glow"></div>
                <div className="med-footer-container">
                    <div className="med-footer-grid-modern">
                        {/* Brand Column */}
                        <div className="footer-brand-col">
                            <div className="footer-brand-header">
                                <div className="med-logo-icon">
                                    <img src={logo} alt="LifeTrack Logo" style={{ width: 28, height: 28, objectFit: 'contain' }} />
                                </div>
                                <h3 className="footer-brand-name">LifeTrack</h3>
                            </div>
                            <p className="footer-brand-desc">
                                Sri Lanka's lifelong digital health record system. Unifying health records from birth to senior care under patient consent.
                            </p>
                            <div className="footer-compliance-pill">
                                <span className="pill-dot"></span>
                                <span>PDPA Act No. 9 of 2022 Compliant</span>
                            </div>
                        </div>

                        {/* Quick Links Column */}
                        <div className="footer-links-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home Overview</a></li>
                                <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>System Services</a></li>
                                <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About Our System</a></li>
                                <li><a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ & Contact</a></li>
                            </ul>
                        </div>

                        {/* Core Services Column */}
                        <div className="footer-links-col">
                            <h4>Core Capabilities</h4>
                            <ul>
                                <li><a href="#services">Lifelong Health Profile</a></li>
                                <li><a href="#services">Secure Document Vault</a></li>
                                <li><a href="#services">Doctor OTP Access Portal</a></li>
                                <li><a href="#services">Emergency QR Card</a></li>
                                <li><a href="#services">Family Medical Tree</a></li>
                            </ul>
                        </div>

                        {/* Contact Info Column */}
                        <div className="footer-contact-col">
                            <h4>Contact & Emergency</h4>
                            <ul className="footer-contact-list">
                                <li>
                                    <span className="contact-icon">📍</span>
                                    <span>Colombo, Sri Lanka</span>
                                </li>
                                <li>
                                    <span className="contact-icon">📞</span>
                                    <span>+94 11 234 5678</span>
                                </li>
                                <li>
                                    <span className="contact-icon">🚑</span>
                                    <span>1990 Suwa Seriya Emergency</span>
                                </li>
                                <li>
                                    <span className="contact-icon">✉️</span>
                                    <span>info@lifetrack.lk</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="med-footer-bottom-modern">
                        <div>© 2026 LifeTrack Sri Lanka. All Rights Reserved.</div>
                        <div className="footer-legal-links">
                            <span>Patient Privacy</span> • <span>Terms of Consent</span> • <span>Security Model</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
