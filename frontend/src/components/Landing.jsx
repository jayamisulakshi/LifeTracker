import React, { useState } from 'react';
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
    const [newsSubscribed, setNewsSubscribed] = useState(false);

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
            <header className="med-header">
                <a href="#home" className="med-brand">
                    <div className="med-logo-icon">
                        <img src={logo} alt="Logo" style={{ width: 28, height: 28, objectFit: 'contain' }} />
                    </div>
                    <div className="med-brand-text">
                        <h2>LifeTrack</h2>
                        <span>Healthcare & Medical</span>
                    </div>
                </a>

                <ul className="med-nav-menu">
                    <li className="med-nav-item active"><a href="#home">Home ▾</a></li>
                    <li className="med-nav-item"><a href="#about">About Us</a></li>
                    <li className="med-nav-item"><a href="#services">Services ▾</a></li>
                    <li className="med-nav-item"><a href="#doctors">Doctors</a></li>
                    <li className="med-nav-item"><a href="#departments">Departments ▾</a></li>
                    <li className="med-nav-item"><a href="#packages">Health Packages</a></li>
                    <li className="med-nav-item"><a href="#blog">Blog</a></li>
                </ul>

                <div className="med-header-actions">
                    <button className="med-btn med-btn-accent" onClick={onOpenLogin}>
                        Register
                    </button>
                </div>
            </header>

            {/* 3. Hero Banner Section */}
            <section id="home" className="med-hero">
                <div className="med-hero-wrap">
                    <div>
                        <div className="med-eyebrow">
                            🛡 Trusted Healthcare For Your Family
                        </div>
                        <h1>Your Health <br /><span className="highlight">Our Priority</span></h1>
                        <p className="lede">
                            We provide exceptional healthcare services with compassion, cutting-edge medical technology, and world-class specialists dedicated to your lifelong well-being.
                        </p>

                        <div className="med-hero-ctas">
                            <button className="med-btn med-btn-primary" style={{ padding: '14px 28px', fontSize: '15px' }} onClick={() => document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' })}>
                                Register →
                            </button>
                            <button className="med-btn med-btn-outline" style={{ padding: '14px 28px', fontSize: '15px' }} onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                                Learn More →
                            </button>
                        </div>

                        <div className="med-stats-grid">
                            <div className="med-stat-item">
                                <h3>25+</h3>
                                <p>Years Experience</p>
                            </div>
                            <div className="med-stat-item">
                                <h3>15K+</h3>
                                <p>Happy Patients</p>
                            </div>
                            <div className="med-stat-item">
                                <h3>50+</h3>
                                <p>Expert Doctors</p>
                            </div>
                        </div>
                    </div>

                    <div className="med-hero-image-wrap">
                        <div className="med-hero-img-card">
                            <img src={landingImg} alt="Doctor Specialist" />
                            {/* <div className="med-floating-badge">
                                <div className="med-badge-icon">✓</div>
                                <div>
                                    <strong style={{ fontSize: '14px', display: 'block' }}>99.8% Satisfaction</strong>
                                    <span style={{ fontSize: '12px', color: 'var(--med-text-soft)' }}>Top Rated Hospital</span>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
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
            <section id="about" className="med-section" style={{ background: '#F8FCFD', borderRadius: '24px' }}>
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
                            Book An Appointment
                        </h3>
                        <p style={{ fontSize: '13.5px', color: 'var(--med-text-soft)', margin: '0 0 20px 0' }}>
                            Fill out the form below and our medical reception will confirm your slot.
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
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <div className="med-form-group">
                                        <label>DEPARTMENT</label>
                                        <select className="med-input" value={appointmentForm.department} onChange={e => setAppointmentForm({ ...appointmentForm, department: e.target.value })}>
                                            <option>Cardiology</option>
                                            <option>Neurology</option>
                                            <option>Orthopedics</option>
                                            <option>Pediatrics</option>
                                            <option>Dental Care</option>
                                        </select>
                                    </div>
                                    <div className="med-form-group">
                                        <label>DOCTOR</label>
                                        <select className="med-input" value={appointmentForm.doctor} onChange={e => setAppointmentForm({ ...appointmentForm, doctor: e.target.value })}>
                                            <option>Dr. James Anderson</option>
                                            <option>Dr. Sarah Mitchell</option>
                                            <option>Dr. Michael Brown</option>
                                            <option>Dr. Emily Johnson</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="med-form-group">
                                    <label>YOUR MESSAGE</label>
                                    <textarea rows={3} className="med-input" placeholder="Describe symptoms or reason for visit..." value={appointmentForm.message} onChange={e => setAppointmentForm({ ...appointmentForm, message: e.target.value })}></textarea>
                                </div>
                                <button type="submit" className="med-btn med-btn-accent" style={{ width: '100%', justifyContent: 'center', padding: '12px', marginTop: '10px' }}>
                                    Book Appointment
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

            {/* 9. Testimonials, Articles & FAQ Section */}
            {/* <section id="faq" className="med-section">
                <div className="med-triple-grid"> */}
            {/* Patient Testimonials */}
            {/* <div>
                        <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', margin: '0 0 16px 0' }}>Patient Testimonials</h3>
                        <div style={{ background: '#F8FCFD', border: '1px solid var(--med-border)', padding: '20px', borderRadius: '16px' }}>
                            <div style={{ fontSize: '24px', color: '#0F6292', marginBottom: '8px' }}>“</div>
                            <p style={{ fontSize: '13.5px', color: 'var(--med-text-soft)', fontStyle: 'italic', margin: '0 0 16px 0' }}>
                                Excellent care and professional medical staff. The doctors were very friendly and helped me recover smoothly.
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100" alt="Patient" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                                <div>
                                    <strong style={{ fontSize: '14px', display: 'block' }}>John William</strong>
                                    <span style={{ fontSize: '12px', color: '#00A896' }}>★★★★★ Happy Patient</span>
                                </div>
                            </div>
                        </div>
                    </div> */}

            {/* Latest Health Articles */}
            {/* <div id="blog">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', margin: 0 }}>Latest Articles</h3>
                            <a href="#blog" className="med-link-more" style={{ fontSize: '12.5px' }}>View All →</a>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#FFFFFF', border: '1px solid var(--med-border)', padding: '10px', borderRadius: '12px' }}>
                                <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=150&q=80" alt="Article 1" style={{ width: 60, height: 60, borderRadius: '8px', objectFit: 'cover' }} />
                                <div>
                                    <strong style={{ fontSize: '13.5px', display: 'block', color: '#0F172A' }}>10 Tips for a Healthy Heart</strong>
                                    <span style={{ fontSize: '11.5px', color: 'var(--med-text-soft)' }}>May 20, 2026 • Cardiology</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#FFFFFF', border: '1px solid var(--med-border)', padding: '10px', borderRadius: '12px' }}>
                                <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=150&q=80" alt="Article 2" style={{ width: 60, height: 60, borderRadius: '8px', objectFit: 'cover' }} />
                                <div>
                                    <strong style={{ fontSize: '13.5px', display: 'block', color: '#0F172A' }}>Boost Immunity Naturally</strong>
                                    <span style={{ fontSize: '11.5px', color: 'var(--med-text-soft)' }}>May 18, 2026 • Nutrition</span>
                                </div>
                            </div>
                        </div>
                    </div> */}

            {/* FAQ Accordion */}
            {/* <div>
                        <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', margin: '0 0 16px 0' }}>Frequently Asked Questions</h3>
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
            </section> */}

            {/* 10. Insurance Partners */}
            {/* <div id="insurance" className="med-partners-strip">
                <span style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--med-text-soft)', textTransform: 'uppercase' }}>OUR INSURANCE PARTNERS</span>
                <div className="med-partners-logos">
                    <span>aetna</span>
                    <span>Cigna</span>
                    <span>UnitedHealthcare</span>
                    <span>BlueCross BlueShield</span>
                    <span>HUMANA</span>
                    <span>CareFirst</span>
                </div>
            </div> */}

            {/* 11. Dark Blue Contact Info Strip */}
            {/* <div id="contact" className="med-info-bar">
                <div className="med-info-grid">
                    <div>
                        <strong style={{ display: 'block', color: '#00A896', marginBottom: '4px' }}>📍 Visit Our Hospital</strong>
                        <span>123 Healthcare Blvd, Medical City, New York, NY 10001, USA</span>
                    </div>
                    <div>
                        <strong style={{ display: 'block', color: '#00A896', marginBottom: '4px' }}>📞 Call Us Anytime</strong>
                        <span>+1 234 567 8900<br />+1 234 567 8901</span>
                    </div>
                    <div>
                        <strong style={{ display: 'block', color: '#00A896', marginBottom: '4px' }}>✉ Email Us</strong>
                        <span>info@medicare.com<br />support@medicare.com</span>
                    </div>
                    <div>
                        <strong style={{ display: 'block', color: '#00A896', marginBottom: '4px' }}>⏰ Working Hours</strong>
                        <span>Mon - Fri: 8:00 AM - 8:00 PM<br />Sat - Sun: 9:00 AM - 5:00 PM</span>
                    </div>
                </div>
            </div> */}

            {/* 12. Newsletter Strip */}
            {/* <div className="med-newsletter-strip">
                <div className="med-news-wrap">
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', margin: '0 0 6px 0' }}>Stay Updated With Our Newsletter</h3>
                    <p style={{ fontSize: '13.5px', opacity: 0.9, margin: 0 }}>Subscribe to get health tips, news & updates directly in your inbox.</p>

                    {newsSubscribed ? (
                        <div style={{ marginTop: '16px', padding: '10px', background: 'rgba(255,255,255,0.2)', borderRadius: '8px', fontWeight: 600 }}>
                            ✓ Thank you for subscribing to MediCare Health Newsletter!
                        </div>
                    ) : (
                        <form className="med-news-form" onSubmit={handleNewsSubscribe}>
                            <input type="email" required placeholder="Enter your email address..." value={newsEmail} onChange={e => setNewsEmail(e.target.value)} />
                            <button type="submit" className="med-btn med-btn-accent">Subscribe</button>
                        </form>
                    )}
                </div>
            </div> */}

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
                            <li><a href="#careers">Careers</a></li>
                        </ul>
                    </div>

                    <div className="med-footer-col">
                        <h4>Contact Info</h4>
                        <ul>
                            <li>123 Healthcare Blvd, Medical City, NY</li>
                            <li>+1 234 567 8900</li>
                            <li>info@medicare.com</li>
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
