import { useState, useEffect } from 'react';
import '../App.css';
import Navbar from '../components/navbar.jsx';


export default function Emergency({ onBack }) {
    return (
        <>
            <header className="topbar" style={{ padding: "16px 28px" }}>
                <div className="brand" style={{ cursor: 'pointer' }}>
                    {/* <Navbar /> */}
                </div>
            </header>
            <div className="emrg-back">
                <button className="back-btn" onClick={onBack} style={{ marginTop: '20px', display: 'inline-flex', alignItems: 'center' }}>
                    {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg> */}
                    Back
                </button>
            </div>

            <div className="emg-wrap">
                <div className="emg-card">
                    <div className="emg-top">
                        <div className="et1">Scanned without login — First responder view</div>
                        <h2>name</h2>
                    </div>
                    <div class="emg-body">
                        <div class="emg-row"><div class="el1">Health ID</div><div class="ev mono">patient health ID</div></div>
                        <div class="emg-row"><div class="el1">Blood group</div><div class="ev">blood group</div></div>
                        <div class="emg-row"><div class="el1">Allergies</div><div class="ev"><div class="emg-tags">allergies</div></div></div>
                        <div class="emg-row"><div class="el1">Chronic conditions</div><div class="ev"><div class="emg-tags">conditions</div></div></div>
                        <div class="emg-row"><div class="el1">Current medication</div><div class="ev">current medication</div></div>
                        <div class="emg-row"><div class="el1">Emergency contact</div><div class="ev">emergency contact</div></div>
                    </div>
                </div>
                <p style={{ textAlign: "center", fontSize: "12px", color: "var(--ink-faint)", marginTop: "16px" }}>This is the only information visible from a QR scan. Full history requires patient-approved doctor access.</p>

            </div>

        </>
    );
}