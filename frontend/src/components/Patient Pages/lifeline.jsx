import React, { useState } from 'react';
import "../../App.css";
import "../styles/lifeline.css";
import Navbar from "../navbar";

export function Lifeline() {
    const [selectedEvent, setSelectedEvent] = useState(null);

    const records = [
        {
            id: 1,
            date: "17 July 2026",
            title: "Dental Clinic",
            doctor: "Dr. Anura Fernando (DDS)",
            facility: "Colombo Dental Hospital",
            description: "Wisdom tooth extraction completed successfully under local anesthesia. Prescribed Amoxicillin & Paracetamol.",
            category: "Procedure"
        },
        {
            id: 2,
            date: "15 July 2026",
            title: "Dermatology Clinic",
            doctor: "Dr. Priyantha Silva",
            facility: "Lanka Hospitals EMR",
            description: "Anti-dandruff & scalp dermatitis treatment prescribed. Ketoconazole shampoo regimen started.",
            category: "Consultation"
        },
        {
            id: 3,
            date: "02 March 2026",
            title: "Annual Health Screening",
            doctor: "Dr. K. Jayawardena",
            facility: "Asiri Central Hospital",
            description: "Full blood count, lipid profile, and fasting blood sugar within normal limits. Blood pressure: 120/80 mmHg.",
            category: "Routine Sync"
        },
        {
            id: 4,
            date: "14 November 2025",
            title: "Tetanus Booster Vaccine",
            doctor: "Nurse Unit #02",
            facility: "National Hospital ER",
            description: "Tdap vaccine administered post minor abrasions. No adverse reactions observed.",
            category: "Immunization"
        },
        {
            id: 5,
            date: "10 August 1998",
            title: "Birth Record",
            doctor: "Dr. M. Perera (Obstetrics)",
            facility: "Castle Street Hospital for Women",
            description: "Birth registration record saved. Blood Group: O+, Weight: 3.2 kg.",
            category: "Birth Record"
        }
    ];

    return (
        <div className="card lifeline-hero">
            <div className="section-title">
                <h3>Lifeline <br /> Birth to Present</h3>
                <span className="pill accent" style={{ background: 'var(--primary-tint)', color: 'var(--primary-dark)', padding: '4px 10px', borderRadius: '100px', fontSize: '12px', fontWeight: 600 }}>
                    {records.length} records active
                </span>
            </div>

            <div className="lifeline" style={{ marginTop: '16px' }}>
                {records.map((item) => (
                    <div className="life-event" key={item.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className="year">{item.date}</div>
                            <span style={{ fontSize: '11px', fontWeight: 600, background: 'rgba(74, 147, 160, 0.12)', color: 'var(--primary-dark)', padding: '2px 8px', borderRadius: '6px' }}>
                                {item.category}
                            </span>
                        </div>
                        <div className="event" style={{ fontSize: '16px', margin: '4px 0' }}>{item.title}</div>
                        <div className="description">{item.description}</div>

                        <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--ink-faint)' }}>
                            <strong>Provider:</strong> {item.doctor} • <em>{item.facility}</em>
                        </div>

                        <div className="btn" style={{ marginTop: '12px' }}>
                            <button onClick={() => setSelectedEvent(selectedEvent === item.id ? null : item.id)}>
                                {selectedEvent === item.id ? "Show Less" : "See Details"}
                            </button>
                        </div>

                        {selectedEvent === item.id && (
                            <div style={{ marginTop: '12px', padding: '12px', background: '#F8FCFD', borderRadius: '8px', border: '1px solid var(--line)', fontSize: '13px' }}>
                                <p style={{ margin: '0 0 6px 0' }}><strong>Clinical Summary:</strong> Verified digital record synced from provider network.</p>
                                <p style={{ margin: 0, color: 'var(--ink-soft)' }}>Emergency triage flag: Clear. Patient consent active for hospital network view.</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// Default export Patient wrapper rendering Navbar
export default function Patient({ onLogout, onGoHome }) {
    return <Navbar onLogout={onLogout} onGoHome={onGoHome} />;
}