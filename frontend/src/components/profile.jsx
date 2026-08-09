import React from 'react';

export default function Profile() {
    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--primary)' }}>Patient Profile</h2>
            <div style={{ marginTop: '20px', background: 'var(--surface)', padding: '24px', borderRadius: '12px', border: '1px solid var(--line)' }}>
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
                        <strong style={{ fontSize: '12px', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Full Name</strong>
                        <p style={{ margin: '4px 0 0 0' }}>Ayush Kumar</p>
                    </div>
                    <div>
                        <strong style={{ fontSize: '12px', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Blood Group</strong>
                        <p style={{ margin: '4px 0 0 0' }}>O Rh positive (O+)</p>
                    </div>
                    <div>
                        <strong style={{ fontSize: '12px', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Contact Number</strong>
                        <p style={{ margin: '4px 0 0 0' }}>+94 77 123 4567</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
