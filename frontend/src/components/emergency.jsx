import React, { useState } from 'react';
import './styles/emergency.css';
import logo from '../assets/LifeTrack_logo.png';

// Sample Emergency Patient Triage Profiles for First Responders
const DEMO_EMERGENCY_PATIENTS = [
    {
        id: 'P-109842',
        name: 'Nimal Perera',
        nic: '198812345678',
        healthId: 'LK-NHID-9842-2026',
        bloodGroup: 'O+ Positive',
        age: 38,
        gender: 'Male',
        primaryHospital: 'National Hospital of Sri Lanka (NHSL)',
        allergies: [
            { name: 'Penicillin G', severity: 'Severe Anaphylaxis Risk' },
            { name: 'Aspirin & NSAIDs', severity: 'Bronchospasm Risk' }
        ],
        chronicConditions: [
            'Type 2 Diabetes Mellitus',
            'Essential Hypertension',
            'Mild Bronchial Asthma'
        ],
        medications: [
            { name: 'Metformin Hydrochloride', dosage: '500mg', frequency: 'Twice Daily (Post-Meal)' },
            { name: 'Amlodipine Besylate', dosage: '5mg', frequency: 'Once Daily (Morning)' },
            { name: 'Salbutamol Inhaler', dosage: '100mcg', frequency: 'PRN (As Needed for Wheezing)' }
        ],
        emergencyContacts: [
            { name: 'Samanthi Perera', relation: 'Spouse (ICE Primary)', phone: '+94 77 123 4567' },
            { name: 'Dr. Kanthi Silva', relation: 'Family Physician (SLMC #4512)', phone: '+94 71 987 6543' }
        ]
    },
    {
        id: 'P-204519',
        name: 'Kamani Silva',
        nic: '199587654321',
        healthId: 'LK-NHID-4519-2026',
        bloodGroup: 'AB- Negative',
        age: 31,
        gender: 'Female',
        primaryHospital: 'Sri Jayewardenepura General Hospital',
        allergies: [
            { name: 'Sulfa Drugs / Trimethoprim', severity: 'Severe Cutaneous Reaction' },
            { name: 'Latex', severity: 'Contact Dermatitis & Hives' }
        ],
        chronicConditions: [
            'Hypothyroidism',
            'Epilepsy (Seizure Disorder)'
        ],
        medications: [
            { name: 'Levothyroxine Sodium', dosage: '75mcg', frequency: 'Once Daily (Fasting Morning)' },
            { name: 'Sodium Valproate', dosage: '200mg', frequency: 'Twice Daily' }
        ],
        emergencyContacts: [
            { name: 'Sunil Silva', relation: 'Father (ICE Primary)', phone: '+94 76 555 4321' }
        ]
    }
];

export default function Emergency({ onBack, onGoHome }) {
    const [selectedPatientIndex, setSelectedPatientIndex] = useState(0);
    const patient = DEMO_EMERGENCY_PATIENTS[selectedPatientIndex];

    const handleHomeClick = () => {
        if (onGoHome) {
            onGoHome();
        } else if (onBack) {
            onBack();
        }
    };

    return (
        <div className="emg-page-container">
            <div className="emg-ambient-glow"></div>
            <div className="emg-ambient-glow-left"></div>

            {/* 1. Header Navigation Bar */}
            <header className="emg-header-bar">
                <div className="emg-brand-wrap" onClick={handleHomeClick} style={{ cursor: 'pointer' }} title="Go to Homepage">
                    <div className="emg-logo-icon">
                        <img src={logo} alt="LifeTrack Logo" style={{ width: 28, height: 28, objectFit: 'contain' }} />
                    </div>
                    <div className="emg-brand-text">
                        <h2>LifeTrack</h2>
                        <span>Emergency Triage Portal</span>
                    </div>
                </div>

                <div className="emg-live-triage-badge">
                    <span className="emg-pulse-dot"></span>
                    <span>24/7 NO-LOGIN FIRST RESPONDER ACCESS</span>
                </div>

                <button className="emg-btn-back" onClick={handleHomeClick}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                    <span>Back to Home</span>
                </button>
            </header>

            {/* 2. Main Content Wrapper */}
            <main className="emg-main-wrapper">
                {/* Demo Patient Selector Bar */}
                <div className="emg-selector-strip">
                    <div className="emg-selector-label">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F6292" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <polyline points="16 11 18 13 22 9" />
                        </svg>
                        <span>First Responder Demo Patient Switcher:</span>
                    </div>
                    <div className="emg-selector-pills">
                        {DEMO_EMERGENCY_PATIENTS.map((p, idx) => (
                            <button
                                key={p.id}
                                className={`emg-patient-pill ${selectedPatientIndex === idx ? 'active' : ''}`}
                                onClick={() => setSelectedPatientIndex(idx)}
                            >
                                {p.name} ({p.bloodGroup})
                            </button>
                        ))}
                    </div>
                </div>

                <div className="emg-grid-layout">
                    {/* Left Sidebar: Patient QR Identity Card */}
                    <div className="emg-card-sidebar">
                        <div className="emg-sidebar-header">
                            <span className="emg-triage-tag">SCANNED WITHOUT LOGIN</span>
                            <h1 className="emg-patient-name">{patient.name}</h1>
                            <span className="emg-patient-nic">NIC: {patient.nic}</span>

                            <div className="emg-blood-badge-wrap">
                                <div className="emg-blood-group-badge">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="emg-blood-icon-svg">
                                        <path d="M12 22a7 7 0 0 0 7-7c0-3.5-7-13-7-13S5 11.5 5 15a7 7 0 0 0 7 7z" />
                                    </svg>
                                    <div>
                                        <span className="emg-blood-lbl">BLOOD GROUP</span>
                                        <span className="emg-blood-val">{patient.bloodGroup}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="emg-sidebar-body">
                            <div className="emg-meta-list">
                                <div className="emg-meta-item">
                                    <span className="emg-meta-lbl">National Health ID</span>
                                    <span className="emg-meta-val mono">{patient.healthId}</span>
                                </div>
                                <div className="emg-meta-item">
                                    <span className="emg-meta-lbl">Age / Gender</span>
                                    <span className="emg-meta-val">{patient.age} yrs • {patient.gender}</span>
                                </div>
                                <div className="emg-meta-item">
                                    <span className="emg-meta-lbl">Primary Hospital</span>
                                    <span className="emg-meta-val" style={{ textAlign: 'right', maxWidth: '160px' }}>{patient.primaryHospital}</span>
                                </div>
                            </div>

                            <a href="tel:1990" className="emg-hotline-card">
                                <div className="emg-hotline-icon-box">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" />
                                        <circle cx="7" cy="17" r="2" />
                                        <path d="M9 17h6" />
                                        <circle cx="17" cy="17" r="2" />
                                    </svg>
                                </div>
                                <div className="emg-hotline-info">
                                    <strong>1990 Suwa Seriya</strong>
                                    <span>Dial Emergency Ambulance</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Right Panel: Clinical Triage Cards */}
                    <div className="emg-panel-main">
                        {/* Severe Allergies Alert Card */}
                        <div className="emg-section-card">
                            <div className="emg-card-title-wrap">
                                <div className="emg-icon-bubble rose">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                        <line x1="12" y1="9" x2="12" y2="13" />
                                        <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Severe Drug & Substance Allergies</h3>
                                    <p>Critical warnings for emergency room medication administration</p>
                                </div>
                            </div>

                            <div className="emg-allergies-grid">
                                {patient.allergies.map((alg, i) => (
                                    <div key={i} className="emg-allergy-pill">
                                        <div className="allergy-alert-icon-box">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </div>
                                        <div>
                                            <strong>{alg.name}</strong>
                                            <span>{alg.severity}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Chronic Medical Conditions Card */}
                        <div className="emg-section-card">
                            <div className="emg-card-title-wrap">
                                <div className="emg-icon-bubble amber">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="16" y1="13" x2="8" y2="13" />
                                        <line x1="16" y1="17" x2="8" y2="17" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Chronic Medical Conditions</h3>
                                    <p>Diagnosed pre-existing conditions and underlying illness history</p>
                                </div>
                            </div>

                            <div className="emg-conditions-flex">
                                {patient.chronicConditions.map((cond, i) => (
                                    <div key={i} className="emg-condition-chip">
                                        <span className="chip-dot-amber"></span>
                                        <span>{cond}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Active Prescription Medications Card */}
                        <div className="emg-section-card">
                            <div className="emg-card-title-wrap">
                                <div className="emg-icon-bubble teal">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
                                        <path d="m8.5 8.5 7 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Current Active Medications</h3>
                                    <p>Active prescriptions to prevent adverse drug interactions</p>
                                </div>
                            </div>

                            <div className="emg-meds-list">
                                {patient.medications.map((med, i) => (
                                    <div key={i} className="emg-med-item">
                                        <div className="emg-med-info">
                                            <strong>{med.name} ({med.dosage})</strong>
                                            <span>Dosage: {med.dosage}</span>
                                        </div>
                                        <span className="emg-med-freq">{med.frequency}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Emergency ICE Contacts Card */}
                        <div className="emg-section-card">
                            <div className="emg-card-title-wrap">
                                <div className="emg-icon-bubble blue">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>In Case of Emergency (ICE) Contacts</h3>
                                    <p>Authorized family members and primary care physicians</p>
                                </div>
                            </div>

                            <div className="emg-ice-cards">
                                {patient.emergencyContacts.map((contact, i) => (
                                    <div key={i} className="emg-ice-card">
                                        <div className="emg-ice-header">
                                            <div className="ice-avatar">{contact.name.charAt(0)}</div>
                                            <div>
                                                <strong>{contact.name}</strong>
                                                <span>{contact.relation}</span>
                                            </div>
                                        </div>
                                        <a href={`tel:${contact.phone}`} className="emg-btn-call-ice">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                            <span>Call {contact.phone}</span>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Compliance Disclaimer */}
                <div className="emg-disclaimer-bar">
                    <p>
                        <strong>SECURITY & PRIVACY NOTICE:</strong> This emergency triage summary displays strictly non-confidential rescue data authorised by the patient for emergency QR scans.<br />
                        Compliant with Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022. Full medical records require patient OTP authorization.
                    </p>
                </div>
            </main>
        </div>
    );
}