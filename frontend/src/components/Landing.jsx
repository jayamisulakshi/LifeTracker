import React, { useState, useEffect, useRef } from 'react';
import './styles/landing.css';
import logo from '../assets/LifeTrack_logo.png';
import landingImg from '../assets/landingImg.jpeg';
import whoAreWe from '../assets/whoAreWe.jpeg';
import iconLifelong from '../assets/icons/insurance.png';
import iconDocument from '../assets/icons/correct.png';
import iconDoctor from '../assets/icons/medical-assistance.png';
import iconEmergency from '../assets/icons/emergency.png';

export default function Landing({ onOpenLogin, onOpenEmergency }) {
    const [faqOpen, setFaqOpen] = useState(null);
    const [newsEmail, setNewsEmail] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeNav, setActiveNav] = useState('home');
    const canvasRef = useRef(null);

    // Track page scroll position to apply floating glass navbar styling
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

    // Interactive Constellation Node Mesh Animation in Hero Background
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

        // Constellation Nodes setup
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

            // Update & draw particles
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Draw node dot
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color + p.alpha + ')';
                ctx.fill();

                // Connect nearby node lines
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

                // Connect with cursor proximity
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

    // Appointment Form State
    const [appointmentForm, setAppointmentForm] = useState({
        name: '',
        phone: '',
        email: '',
        department: 'Cardiology',
        doctor: 'Dr. James Anderson',
        date: '',
        message: ''
    });
    const [appointmentSuccess, setAppointmentSuccess] = useState(false);

    const toggleFaq = (index) => {
        setFaqOpen(faqOpen === index ? null : index);
    };

    const handleAppointmentSubmit = (e) => {
        e.preventDefault();
        setAppointmentSuccess(true);
        setTimeout(() => setAppointmentSuccess(false), 5000);
    };

    const handleNewsSubscribe = (e) => {
        e.preventDefault();
        if (newsEmail) {
            setNewsSubscribed(true);
            setTimeout(() => {
                setNewsSubscribed(false);
                setNewsEmail('');
            }, 4000);
        }
    };


    const services = [
        { title: 'Lifelong Health Profile', icon: iconLifelong, desc: 'One national health ID from birth, carrying your baby card, growth records and adult history forward for life.' },
        { title: 'Secure Document Vault', icon: iconDocument, desc: 'Safe storage for prescriptions, reports, and hospital records, secured and accessible only to you.' },
        { title: 'Doctor Access Portal', icon: iconDoctor, desc: 'Enable your doctor to view your history only with your permission, ensuring secure and controlled access.' },
        { title: 'Emergency Access Card', icon: iconEmergency, desc: 'A QR-based critical summary: blood type, allergies, medications readable without login or consciousness.' },
    ];

    const faqs = [
        { q: 'How do I create my LifeTrack profile?', a: 'Every citizen is issued a National Health ID at birth, which becomes their LifeTrack account. Adults without one yet can register with their NIC, and a guardian can create an account for a child.' },
        { q: 'Who can see my medical records?', a: 'Only you, until you approve a doctor\'s access request with an OTP or QR code. Access is time-limited and logged, so you always know who viewed your history and when.' },
        { q: 'What happens if I\'m unconscious and can\'t log in?', a: 'First responders can scan your Emergency Access Card without any login. It shows only critical details: blood type, allergies, chronic conditions and current medications nothing else.' },
        // { q: 'Is my data safe and private?', a: 'All documents are end-to-end encrypted, and LifeTrack is built in compliance with Sri Lanka\'s Personal Data Protection Act No. 9 of 2022 and GDPR principles.' },
        { q: 'How can I contact emergency services?', a: 'Click the "24/7 Emergency Access" button on the top navigation bar or dial +1 234 567 8900 for immediate priority response.' },
        { q: 'Can I share my medical records with other doctors or hospitals?', a: 'Yes, you can securely share specific records with your doctor\'s consent. The system tracks every access, giving you complete control and visibility.' },
        { q: 'What types of medical documents can I store on LifeTrack?', a: 'You can store prescriptions, lab reports, immunization records, doctor\'s notes, radiology images, and more. All documents are stored in a secure, encrypted format.' },
        { q: 'What happens to my childhood baby card?', a: 'It\'s digitized automatically. Vaccination and growth records from infancy carry forward into the same profile you\'ll use for the rest of your life, no separate system, no lost history.' },
        { q: 'How do I update my emergency contact information?', a: 'You can update your emergency contacts through your profile settings in the LifeTrack portal or mobile app. It\'s recommended to keep this information up to date to ensure prompt emergency response.' },

    ];

    return (
        <div className="landing-container">

            {/* 2. Main Navigation Header */}
            <header className={`med-header ${isScrolled ? 'scrolled' : ''}`}>
                <a href="#home" className="med-brand" onClick={(e) => handleNavClick(e, 'home')}>
                    <div className="med-logo-icon">
                        <img src={logo} alt="Logo" style={{ width: 30, height: 30, objectFit: 'contain' }} />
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
                    <li className={`med-nav-item ${activeNav === 'packages' ? 'active' : ''}`}>
                        <a href="#packages" onClick={(e) => handleNavClick(e, 'packages')}>FAQ</a>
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

            {/* 3. Hero Banner Section */}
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

                        {/* Lifelong Health Record Trust & Compliance Indicators */}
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

                            {/* Floating Badge Top Right */}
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

                            {/* Floating Badge Bottom Left */}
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

            {/* 4. Our Medical Services Section */}
            <section id="services" className="med-section">
                <div className="med-section-header">
                    <div>
                        <h2>Our Medical Services</h2>
                        <p>Comprehensive healthcare solutions tailored for your entire family.</p>
                    </div>
                    <a href="#services" className="med-link-more">View All Services →</a>
                </div>

                <div className="med-services-grid">
                    {services.map((svc, index) => (
                        <div key={index} className="med-service-card">
                            <div className="med-service-icon"><img src={svc.icon} alt={svc.title} style={{ width: 32, height: 32, objectFit: 'contain' }} /></div>
                            <h4>{svc.title}</h4>
                            <p>{svc.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. About Our Hospital Section */}
            <section id="about" className="med-section" style={{ borderRadius: '24px' }}>
                <div className="med-about-wrap">
                    <div>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F6292', textTransform: 'uppercase', letterSpacing: '0.08em' }}>WHO WE ARE</span>
                        <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '36px', margin: '8px 0 16px 0', color: '#0F172A' }}>About Our System</h2>
                        <p style={{ color: 'var(--med-text-soft)', fontSize: '15px' }}>
                            LifeTrack is Sri Lanka's first lifelong digital health record system — replacing the paper baby card and the folder of loose prescriptions with one secure profile that follows a patient from birth to their final years.
                        </p>

                        <ul className="med-checklist">
                            <li className="med-checklist-item"><span className="med-check-icon">✓</span> Lifelong Health Profile</li>
                            <li className="med-checklist-item"><span className="med-check-icon">✓</span> Secure Document Vault</li>
                            <li className="med-checklist-item"><span className="med-check-icon">✓</span> Consent-Based Doctor Access</li>
                            <li className="med-checklist-item"><span className="med-check-icon">✓</span> Emergency Access, No Login Needed</li>
                        </ul>

                        <button className="med-btn med-btn-accent" style={{ padding: '12px 24px' }}>
                            Learn More About Us →
                        </button>
                    </div>

                    <div>
                        <img src={whoAreWe} alt="Hospital Campus" className="med-about-img" />
                    </div>
                </div>
            </section>

            {/* 6. Meet Our Doctors Section */}
            {/* <section id="doctors" className="med-section">
                <div className="med-section-header">
                    <div>
                        <h2>Meet Our Doctors</h2>
                        <p>Our team of highly qualified medical specialists is here for you.</p>
                    </div>
                    <a href="#doctors" className="med-link-more">View All Doctors →</a>
                </div>

                <div className="med-doctors-grid">
                    {doctors.map((doc, idx) => (
                        <div key={idx} className="med-doctor-card">
                            <img src={doc.img} alt={doc.name} className="med-doctor-img" />
                            <div className="med-doctor-info">
                                <h4>{doc.name}</h4>
                                <p>{doc.specialty}</p>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', opacity: 0.7 }}>
                                    <span style={{ cursor: 'pointer' }}>f</span> • <span style={{ cursor: 'pointer' }}>t</span> • <span style={{ cursor: 'pointer' }}>in</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section> */}

            {/* 7. Action Banners Strip */}
            <section id="departments" className="med-section">
                <div className="med-banners-grid">
                    {/* <div className="med-banner-card">
                        <div>
                            <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>Departments & Specialties</h3>
                            <p style={{ fontSize: '13.5px', color: 'var(--med-text-soft)', margin: 0 }}>
                                Comprehensive medical departments for all your family healthcare needs.
                            </p>
                        </div>
                        <a href="#departments" className="med-link-more" style={{ marginTop: '20px' }}>Explore Departments →</a>
                    </div> */}

                    <div className="med-banner-card accent-teal">
                        <div>
                            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>PRIORITY LINE</span>
                            <h3 style={{ margin: '10px 0 8px 0', fontSize: '22px' }}>24/7 Emergency Care</h3>
                            <p style={{ fontSize: '13.5px', margin: 0 }}>
                                Our emergency medical team is always ready to assist you in critical moments.
                            </p>
                        </div>
                        <div style={{ marginTop: '20px', fontSize: '20px', fontWeight: 800 }}>
                            📞 +1 234 567 8900
                        </div>
                    </div>

                    {/* <div className="med-banner-card">
                        <div>
                            <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>Book Appointment</h3>
                            <p style={{ fontSize: '13.5px', color: 'var(--med-text-soft)', margin: 0 }}>
                                Schedule an instant consultation with your preferred medical doctor.
                            </p>
                        </div>
                        <button className="med-btn med-btn-primary" style={{ marginTop: '20px' }} onClick={() => document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' })}>
                            Book Now →
                        </button>
                    </div> */}
                </div>
            </section>

            {/* 8. Appointment & Health Packages Dual Section */}
            <section id="packages" className="med-section">
                <div className="med-dual-grid">
                    {/* Appointment Form */}
                    <div id="appointment-form" className="med-form-card">
                        <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', margin: '0 0 6px 0', color: '#0F172A' }}>
                            Get In Touch With Us
                        </h3>
                        <p style={{ fontSize: '13.5px', color: 'var(--med-text-soft)', margin: '0 0 20px 0' }}>
                            Questions about your health record, a partnership enquiry, or feedback on LifeTrack. We'd like to hear from you.
                        </p>

                        {appointmentSuccess ? (
                            <div style={{ padding: '16px', background: '#E6F4EA', color: '#137333', borderRadius: '10px', fontWeight: 600, textAlign: 'center' }}>
                                ✓ Appointment request submitted successfully! We will call you shortly.
                            </div>
                        ) : (
                            <form onSubmit={handleAppointmentSubmit}>
                                <div className="med-form-group">
                                    <label>YOUR NAME</label>
                                    <input type="text" required className="med-input" placeholder="e.g. Ayush Kumar" value={appointmentForm.name} onChange={e => setAppointmentForm({ ...appointmentForm, name: e.target.value })} />
                                </div>
                                <div className="med-form-group">
                                    <label>PHONE NUMBER</label>
                                    <input type="tel" required className="med-input" placeholder="+1 234 567 8900" value={appointmentForm.phone} onChange={e => setAppointmentForm({ ...appointmentForm, phone: e.target.value })} />
                                </div>
                                <div className="med-form-group">
                                    <label>EMAIL ADDRESS</label>
                                    <input type="email" required className="med-input" placeholder="ayush@example.com" value={appointmentForm.email} onChange={e => setAppointmentForm({ ...appointmentForm, email: e.target.value })} />
                                </div>

                                <div className="med-form-group">
                                    <label>YOUR MESSAGE</label>
                                    <textarea rows={3} className="med-input" placeholder="Tell us how we can help...." value={appointmentForm.message} onChange={e => setAppointmentForm({ ...appointmentForm, message: e.target.value })}></textarea>
                                </div>
                                <button type="submit" className="med-btn med-btn-accent" style={{ width: '50%', justifyContent: 'center', padding: '12px', marginTop: '10px', marginLeft: '50%' }}>
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Health Packages */}
                    <div>
                        <div style={{ marginBottom: '20px' }}>
                            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', margin: '0 0 6px 0', color: '#0F172A' }}>Frequently Asked Questions</h3>
                            {faqs.map((f, i) => (
                                <div key={i} className="med-faq-item">
                                    <div className="med-faq-q" onClick={() => toggleFaq(i)}>
                                        <span>{f.q}</span>
                                        <span>{faqOpen === i ? '−' : '+'}</span>
                                    </div>
                                    {faqOpen === i && <div className="med-faq-a">{f.a}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 13. Footer */}
            <footer className="med-footer">
                <div className="med-footer-grid">
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <div className="med-logo-icon" style={{ width: 32, height: 32, fontSize: 18 }}>
                                <img src={logo} alt="Logo" style={{ width: 30, height: 30, objectFit: 'contain', borderRadius: 8 }} />
                            </div>
                            <h3 style={{ margin: 0, color: '#fff', fontFamily: 'Fraunces, serif' }}>LifeTrack</h3>
                        </div>
                        <p style={{ fontSize: '12.5px', lineHeight: 1.6 }}>
                            Your personal health assistant. Tracking your medical history, appointments, and emergency contacts for a safer, healthier you.
                        </p>
                    </div>

                    <div className="med-footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#services">Our Services</a></li>
                            <li><a href="#contact">Emergency Contact</a></li>
                        </ul>
                    </div>

                    <div className="med-footer-col">
                        <h4>Our Services</h4>
                        <ul>
                            <li><a href="#services">Lifelong Health Profile</a></li>
                            <li><a href="#services">Secure Document Vault</a></li>
                            <li><a href="#services">Doctor Access Portal</a></li>
                            <li><a href="#services">Emergency Access Card</a></li>
                        </ul>
                    </div>

                    <div className="med-footer-col">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#faq">FAQ</a></li>
                            <li><a href="#privacy">Privacy Policy</a></li>
                            <li><a href="#terms">Terms & Conditions</a></li>
                            <li><a href="#insurance">Insurance</a></li>
                        </ul>
                    </div>

                    <div className="med-footer-col">
                        <h4>Contact Info</h4>
                        <ul>
                            <li>123 Healthcare Blvd, Medical City, NY</li>
                            <li>+1 234 567 8900</li>
                            <li>info@lifetrack.com</li>
                        </ul>
                    </div>
                </div>

                <div className="med-footer-bottom">
                    <div style={{ margin: 'auto' }}>© 2026 LifeTrack. All Rights Reserved.</div>
                </div>
            </footer>
        </div>
    );
}
