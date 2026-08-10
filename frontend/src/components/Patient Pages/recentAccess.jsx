import React, { useState } from 'react';
import "../../App.css";

export function RecentAccess() {
    const [logs, setLogs] = useState([
        {
            id: 'ACC-1092',
            practitioner: 'Dr. Sarah Alwis',
            role: 'Cardiologist (Consultant)',
            facility: 'Asiri Central Hospital',
            timestamp: 'Today, 09:42 AM',
            purpose: 'Outpatient Consultation',
            status: 'Active (24h Pass)',
            canRevoke: true
        },
        {
            id: 'ACC-1088',
            practitioner: 'ER Triage Team #04',
            role: 'Emergency Responder',
            facility: 'National Hospital Colombo',
            timestamp: '14 Nov 2025, 11:15 PM',
            purpose: 'Emergency Priority Triage',
            status: 'Expired',
            canRevoke: false
        },
        {
            id: 'ACC-1051',
            practitioner: 'Dr. Anura Fernando',
            role: 'Dental Surgeon',
            facility: 'Colombo Dental Hospital',
            timestamp: '17 Jul 2026, 02:30 PM',
            purpose: 'Surgical Extraction Record Sync',
            status: 'Expired',
            canRevoke: false
        },
        {
            id: 'ACC-1020',
            practitioner: 'Lanka Pharmacy Unit',
            role: 'Registered Pharmacist',
            facility: 'Lanka Hospitals Pharmacy',
            timestamp: '15 Jul 2026, 04:10 PM',
            purpose: 'Prescription Verification',
            status: 'Expired',
            canRevoke: false
        }
    ]);

    const handleRevoke = (id) => {
        setLogs(logs.map(log => log.id === id ? { ...log, status: 'Revoked', canRevoke: false } : log));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '14px', border: '1px solid var(--line)', boxShadow: 'var(--shadow)' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: 0, color: 'var(--ink)' }}>
                    Recent Access Records & Audit Log
                </h2>
                <p style={{ margin: '6px 0 0 0', fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                    Complete audit trail of medical staff, hospitals, and pharmacies that accessed your digital health record.
                </p>
            </div>

            {/* Access Logs Table Card */}
            <div style={{ background: 'var(--surface)', borderRadius: '14px', border: '1px solid var(--line)', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Access History</h3>
                    <span style={{ fontSize: '12px', color: 'var(--ink-faint)', background: '#F8FCFD', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--line)' }}>
                        🔒 HIPAA & SL-EMR Compliant Logging
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {logs.map((log) => (
                        <div key={log.id} style={{
                            padding: '16px',
                            borderRadius: '10px',
                            border: '1px solid var(--line)',
                            background: log.status.startsWith('Active') ? '#F0F9FB' : '#FAFBFB',
                            display: 'flex',
                            justifyContain: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '12px'
                        }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <strong style={{ fontSize: '15px', color: 'var(--ink)' }}>{log.practitioner}</strong>
                                    <span style={{ fontSize: '12px', color: 'var(--ink-soft)', background: 'rgba(0,0,0,0.05)', padding: '2px 8px', borderRadius: '4px' }}>
                                        {log.role}
                                    </span>
                                </div>
                                <div style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '4px' }}>
                                    Facility: <strong>{log.facility}</strong> • Purpose: <em>{log.purpose}</em>
                                </div>
                                <div style={{ fontSize: '11.5px', color: 'var(--ink-faint)', marginTop: '2px', fontFamily: 'IBM Plex Mono, monospace' }}>
                                    {log.timestamp} • Access ID: {log.id}
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    padding: '4px 10px',
                                    borderRadius: '100px',
                                    background: log.status.startsWith('Active') ? 'var(--primary-tint)' : log.status === 'Revoked' ? 'var(--alert-soft)' : '#EAEFEF',
                                    color: log.status.startsWith('Active') ? 'var(--primary-dark)' : log.status === 'Revoked' ? 'var(--alert)' : 'var(--ink-soft)'
                                }}>
                                    {log.status}
                                </span>

                                {log.canRevoke && (
                                    <button
                                        onClick={() => handleRevoke(log.id)}
                                        style={{
                                            border: '1px solid var(--alert)',
                                            background: '#fff',
                                            color: 'var(--alert)',
                                            padding: '6px 12px',
                                            borderRadius: '8px',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Revoke Access
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default RecentAccess;
