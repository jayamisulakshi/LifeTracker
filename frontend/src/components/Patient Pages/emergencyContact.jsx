import React, { useState } from 'react';
import "../../App.css";

export function EmergencyContact() {
    const [contacts, setContacts] = useState([
        {
            id: 1,
            name: 'Sunil Perera',
            relationship: 'Spouse / Next of Kin',
            phone: '+94 77 987 6543',
            altPhone: '+94 11 234 5678',
            hospital: 'Asiri Central Hospital, Colombo',
            isPrimary: true
        },
        {
            id: 2,
            name: 'Malini Perera',
            relationship: 'Mother',
            phone: '+94 71 456 7890',
            altPhone: '+94 11 876 5432',
            hospital: 'National Hospital Colombo',
            isPrimary: false
        },
        {
            id: 3,
            name: 'Dr. K. Jayawardena',
            relationship: 'Primary Family Physician',
            phone: '+94 77 333 2211',
            altPhone: '+94 11 555 4433',
            hospital: 'Lanka Hospitals Narahenpita',
            isPrimary: false
        }
    ]);

    const [showAddModal, setShowAddModal] = useState(false);
    const [newContact, setNewContact] = useState({ name: '', relationship: '', phone: '', hospital: '' });

    const handleAddContact = (e) => {
        e.preventDefault();
        if (!newContact.name || !newContact.phone) return;
        setContacts([...contacts, { ...newContact, id: Date.now(), isPrimary: false }]);
        setNewContact({ name: '', relationship: '', phone: '', hospital: '' });
        setShowAddModal(false);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Header Banner */}
            <div style={{
                background: 'linear-gradient(135deg, #B8433A 0%, #8A2F27 100%)',
                color: '#fff',
                padding: '24px',
                borderRadius: '14px',
                boxShadow: 'var(--shadow)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
            }}>
                <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '100px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        🚨 ICE (In Case of Emergency) Protocol
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', margin: '8px 0 4px 0', color: '#fff' }}>
                        Emergency Contacts & Triage Info
                    </h2>
                    <p style={{ margin: 0, fontSize: '13.5px', opacity: 0.9 }}>
                        These contacts are immediately notified when your Emergency QR is scanned by authorized first responders.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddModal(true)}
                    style={{
                        background: '#fff',
                        color: '#B8433A',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '10px',
                        fontWeight: 700,
                        fontSize: '13.5px',
                        cursor: 'pointer'
                    }}
                >
                    + Add New Contact
                </button>
            </div>

            {/* Emergency Contact List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                {contacts.map((c) => (
                    <div key={c.id} style={{
                        background: 'var(--surface)',
                        border: c.isPrimary ? '2px solid var(--primary)' : '1px solid var(--line)',
                        borderRadius: '14px',
                        padding: '20px',
                        position: 'relative',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}>
                        {c.isPrimary && (
                            <span style={{
                                position: 'absolute',
                                top: '16px',
                                right: '16px',
                                background: 'var(--primary)',
                                color: '#fff',
                                fontSize: '11px',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: '100px',
                                textTransform: 'uppercase'
                            }}>
                                Primary Contact
                            </span>
                        )}

                        <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: 'var(--ink)' }}>{c.name}</h3>
                        <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--primary-dark)', background: 'var(--primary-tint)', padding: '2px 8px', borderRadius: '4px' }}>
                            {c.relationship}
                        </span>

                        <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px' }}>
                            <div>
                                <strong style={{ fontSize: '11px', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Phone Number</strong>
                                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', fontFamily: 'IBM Plex Mono, monospace' }}>
                                    {c.phone}
                                </div>
                            </div>

                            {c.hospital && (
                                <div>
                                    <strong style={{ fontSize: '11px', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Preferred Hospital</strong>
                                    <div style={{ color: 'var(--ink-soft)' }}>{c.hospital}</div>
                                </div>
                            )}
                        </div>

                        <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--line)', display: 'flex', gap: '10px' }}>
                            <a
                                href={`tel:${c.phone}`}
                                style={{
                                    flex: 1,
                                    textDecoration: 'none',
                                    textAlign: 'center',
                                    background: 'var(--primary)',
                                    color: '#fff',
                                    padding: '8px',
                                    borderRadius: '8px',
                                    fontWeight: 600,
                                    fontSize: '13px'
                                }}
                            >
                                📞 Call Now
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Contact Modal */}
            {showAddModal && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 100
                }} onClick={() => setShowAddModal(null)}>
                    <div style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '24px',
                        maxWidth: '440px',
                        width: '90%',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <h3 style={{ margin: '0 0 16px 0', fontFamily: 'var(--font-serif)' }}>Add Emergency Contact</h3>
                        <form onSubmit={handleAddContact} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 600, marginBottom: '4px' }}>FULL NAME</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Nimal Perera"
                                    value={newContact.name}
                                    onChange={e => setNewContact({ ...newContact, name: e.target.value })}
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--line)' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 600, marginBottom: '4px' }}>RELATIONSHIP</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Sibling / Guardian"
                                    value={newContact.relationship}
                                    onChange={e => setNewContact({ ...newContact, relationship: e.target.value })}
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--line)' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 600, marginBottom: '4px' }}>PHONE NUMBER</label>
                                <input
                                    type="tel"
                                    required
                                    placeholder="+94 77 123 4567"
                                    value={newContact.phone}
                                    onChange={e => setNewContact({ ...newContact, phone: e.target.value })}
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--line)' }}
                                />
                            </div>
                            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                <button type="button" onClick={() => setShowAddModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--line)', background: '#fff', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: 'var(--primary)', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Save Contact</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default EmergencyContact;
