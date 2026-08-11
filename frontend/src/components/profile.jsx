import React from 'react';
import "../components/styles/profile.css";

export default function Profile({ onLogout }) {
    return (
        <>
            <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--primary)' }}>Patient Profile</h2>
                <div className="section">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--primary)' }}>
                            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0 }}>Ayush</h3>
                            <p style={{ margin: '4px 0 0 0', color: 'var(--ink-soft)', fontSize: '14px' }}>Health ID: LK-HLT-1998-004821</p>
                        </div>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '20px 0' }} />
                    <div style={{ display: 'grid', gap: '12px' }}>
                        <div>
                            <strong className="profile-headings">Full Name</strong>
                            <p style={{ margin: '4px 0 0 0' }}>Ayush Kumar</p>
                        </div>
                        <div>
                            <strong className="profile-headings">Blood Group</strong>
                            <p className="profile-data">O Rh positive (O+)</p>
                        </div>
                        <div>
                            <strong className="profile-headings">Contact Number</strong>
                            <p className="profile-data">+94 77 123 4567</p>
                        </div>
                    </div>
                </div>
                <div className="editbtn-section" style={{ marginTop: '20px', textAlign: 'right' }}>
                    <button className='edit-btn'>Edit Profile</button>
                </div>
                <div className="section">
                    <h3 className='doc-title'>Doctor Access</h3>
                    <button className='docAccess-btn'>Request a Code</button>
                </div>

                <button className='logout-btn' onClick={onLogout}>Log Out</button>

            </div>

        </>

    );
}
