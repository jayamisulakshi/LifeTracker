import React, { useState } from 'react';
import Sidebar from './siddebar';
import '../styles/docDashboard.css';

export default function DoctorDashboard({ onLogout, onGoHome }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [showAccessModal, setShowAccessModal] = useState(false);
    const [newHealthId, setNewHealthId] = useState('');
    const [selectedPatientModal, setSelectedPatientModal] = useState(null);

    // Active Sessions Data
    const [activeSessions, setActiveSessions] = useState([
        {
            id: '1',
            name: 'K. G. Somasiri',
            age: 68,
            gender: 'Male',
            healthId: 'LK-HID-77213',
            grantedVia: 'QR code',
            timeLeft: '24:10',
            statusColor: 'green'
        },
        {
            id: '2',
            name: 'W. A. Nilmini Kumari',
            age: 41,
            gender: 'Female',
            healthId: 'LK-HID-58042',
            grantedVia: 'OTP',
            timeLeft: '06:42',
            statusColor: 'amber'
        },
        {
            id: '3',
            name: 'R. M. Chathura Bandara',
            age: 7,
            gender: 'Male',
            healthId: 'LK-HID-91180',
            grantedVia: 'QR code',
            timeLeft: '28:55',
            statusColor: 'green'
        }
    ]);

    // Pending Consent Requests Data
    const [pendingRequests, setPendingRequests] = useState([
        {
            id: 'p1',
            name: 'D. M. Priyantha',
            timeAgo: 'Requested 2 min ago',
            healthId: 'LK-HID-40317',
            status: 'Awaiting patient'
        },
        {
            id: 'p2',
            name: 'S. Fernando',
            timeAgo: 'Requested 9 min ago',
            healthId: 'LK-HID-63820',
            status: 'Awaiting patient'
        }
    ]);

    // Handle Request Patient Access Form Submit
    const handleAccessRequestSubmit = (e) => {
        e.preventDefault();
        if (!newHealthId.trim()) return;

        const newReq = {
            id: `p_${Date.now()}`,
            name: `Patient (${newHealthId})`,
            timeAgo: 'Requested Just now',
            healthId: newHealthId,
            status: 'Awaiting patient'
        };

        setPendingRequests([newReq, ...pendingRequests]);
        setNewHealthId('');
        setShowAccessModal(false);
    };

    return (
        <div className="doc-layout">
            {/* Left Sidebar */}
            <Sidebar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onLogout={onLogout}
                onGoHome={onGoHome}
            />

            {/* Main Content Area */}
            <main className="doc-main">
                {/* Top Header */}
                <header className="doc-header" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <div>
                            <h1 className="doc-header-title">Good afternoon, Dr. Perera</h1>
                            <p className="doc-header-subtitle">SLMC 34521 • Colombo National Hospital - ER Triage</p>
                        </div>
                        {onGoHome && (
                            <button
                                type="button"
                                className="doc-home-btn"
                                onClick={onGoHome}
                                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #0F6292', background: 'transparent', color: '#0F6292', fontWeight: 600, cursor: 'pointer' }}
                            >
                                &larr; Back to Home
                            </button>
                        )}
                    </div>
                    <button
                        className="doc-btn-primary"
                        onClick={() => setShowAccessModal(true)}
                        style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}
                    >
                        <span style={{ fontSize: '16px', fontWeight: 'bold' }}>+</span>
                        Request patient access
                    </button>
                </header>

                {activeTab === 'dashboard' && (
                    <>
                        {/* Top 3 Metrics Cards */}
                        <div className="doc-metrics-grid" >
                            <div className="doc-metric-card">
                                <div className="doc-metric-value" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>{activeSessions.length}</div>
                                <div className="doc-metric-label" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>Active sessions</div>
                            </div>

                            <div className="doc-metric-card" >
                                <div className="doc-metric-value" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>11</div>
                                <div className="doc-metric-label" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>Patients seen today</div>
                            </div>

                            <div className="doc-metric-card">
                                <div className="doc-metric-value" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>{pendingRequests.length}</div>
                                <div className="doc-metric-label" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>Pending consent requests</div>
                            </div>
                        </div>

                        {/* Active Sessions Section */}
                        <section className="doc-section-card" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>
                            <div className="doc-section-title">ACTIVE SESSIONS</div>
                            <table className="doc-table">
                                <thead>
                                    <tr>
                                        <th>PATIENT</th>
                                        <th>HEALTH ID</th>
                                        <th>GRANTED VIA</th>
                                        <th>TIME LEFT</th>
                                        <th style={{ textAlign: 'right' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activeSessions.map((session) => (
                                        <tr key={session.id}>
                                            <td>
                                                <div className="doc-patient-info">
                                                    <span className="doc-patient-name">{session.name}</span>
                                                    <span className="doc-patient-meta">
                                                        {session.age} · {session.gender}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="doc-health-id">{session.healthId}</span>
                                            </td>
                                            <td>
                                                <span className="doc-badge-pill doc-badge-qr">
                                                    {session.grantedVia}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="doc-timer-container">
                                                    <span className={`doc-timer-dot ${session.statusColor}`}></span>
                                                    <span>{session.timeLeft}</span>
                                                </div>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <button
                                                    className="doc-btn-outline"
                                                    onClick={() => setSelectedPatientModal(session)}
                                                    style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}
                                                >
                                                    Open
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>

                        {/* Pending Consent Requests Section */}
                        <section className="doc-section-card" style={{ fontFamily: 'IBM Plex Sans', fontStyle: 'sans-serif' }}>
                            <div className="doc-section-title">PENDING CONSENT REQUESTS</div>
                            <table className="doc-table">
                                <tbody>
                                    {pendingRequests.map((req) => (
                                        <tr key={req.id}>
                                            <td style={{ width: '35%' }}>
                                                <div className="doc-patient-info">
                                                    <span className="doc-patient-name">{req.name}</span>
                                                    <span className="doc-patient-meta">{req.timeAgo}</span>
                                                </div>
                                            </td>
                                            <td style={{ width: '25%' }}>
                                                <span className="doc-health-id">{req.healthId}</span>
                                            </td>
                                            <td style={{ width: '25%' }}>
                                                <span className="doc-badge-pill doc-badge-waiting">
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'right', width: '15%' }}>
                                                <button className="doc-btn-disabled" disabled>
                                                    Waiting...
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    </>
                )}

                {activeTab !== 'dashboard' && (
                    <div className="doc-section-card" style={{ textAlign: 'center', padding: '48px' }}>
                        <h3 style={{ color: 'var(--doc-primary)', margin: '0 0 8px 0' }}>
                            {activeTab === 'patientAccess' && 'Patient Access Management'}
                            {activeTab === 'consultation' && 'Doctor Consultation Hub'}
                            {activeTab === 'accessLog' && 'Security & Access Audit Logs'}
                        </h3>
                        <p style={{ color: 'var(--doc-text-muted)', margin: 0 }}>
                            Authorized view for Dr. Anushka Perera (SLMC 34521). All access events are audited.
                        </p>
                    </div>
                )}
            </main>

            {/* Request Patient Access Modal */}
            {showAccessModal && (
                <div className="doc-modal-overlay" onClick={() => setShowAccessModal(false)}>
                    <div className="doc-modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="doc-modal-header">
                            <h3 className="doc-modal-title">Request Patient Access</h3>
                            <button
                                className="doc-modal-close"
                                onClick={() => setShowAccessModal(false)}
                            >
                                &times;
                            </button>
                        </div>
                        <form onSubmit={handleAccessRequestSubmit} className="doc-modal-body">
                            <label>Enter National Health ID / Patient ID</label>
                            <input
                                type="text"
                                className="doc-modal-input"
                                placeholder="e.g. LK-HID-77213"
                                value={newHealthId}
                                onChange={(e) => setNewHealthId(e.target.value)}
                                required
                                autoFocus
                            />
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    className="doc-btn-outline"
                                    onClick={() => setShowAccessModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="doc-btn-primary">
                                    Send Consent Request
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Patient Record Detail Modal */}
            {selectedPatientModal && (
                <div className="doc-modal-overlay" onClick={() => setSelectedPatientModal(null)}>
                    <div className="doc-modal-card" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
                        <div className="doc-modal-header">
                            <div>
                                <h3 className="doc-modal-title">{selectedPatientModal.name}</h3>
                                <span className="doc-health-id">{selectedPatientModal.healthId}</span>
                            </div>
                            <button className="doc-modal-close" onClick={() => setSelectedPatientModal(null)}>
                                &times;
                            </button>
                        </div>
                        <div className="doc-modal-body">
                            <div style={{ background: '#f8faf9', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                                    <div><strong>Age / Sex:</strong> {selectedPatientModal.age} · {selectedPatientModal.gender}</div>
                                    <div><strong>Access Granted:</strong> {selectedPatientModal.grantedVia}</div>
                                    <div><strong>Session Remaining:</strong> {selectedPatientModal.timeLeft}</div>
                                    <div><strong>Consent Status:</strong> Active & Verified</div>
                                </div>
                            </div>
                            <p style={{ fontSize: '13px', color: 'var(--doc-text-muted)', margin: '0 0 16px 0' }}>
                                Medical records decrypted for active consultation. All actions logged in SLMC compliance vault.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button className="doc-btn-primary" onClick={() => setSelectedPatientModal(null)}>
                                    Close Case View
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}