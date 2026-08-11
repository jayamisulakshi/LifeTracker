import React, { useState } from 'react';
import logo from '../assets/LifeTrack_logo.png';
import '../components/styles/navbar.css';

import { Lifeline } from './Patient Pages/lifeline.jsx';
import DocumentVault from './Patient Pages/document.jsx';
import RecentAccess from './Patient Pages/recentAccess.jsx';
import EmergencyContact from './Patient Pages/emergencyContact.jsx';
import Profile from './profile.jsx';

export default function Navbar({ onProfileClick, onTabClick, activeTab: propActiveTab, onLogout }) {
    const [internalTab, setInternalTab] = useState('lifeline');

    // Use prop value if controlled, otherwise internal state
    const currentTab = propActiveTab || internalTab;

    const handleTabChange = (tabKey) => {
        setInternalTab(tabKey);
        if (onTabClick) {
            onTabClick(tabKey);
        }
    };

    const handleProfileClick = () => {
        setInternalTab('profile');
        if (onProfileClick) {
            onProfileClick();
        }
    };

    return (
        <>
            <nav className="topbar">
                <div className="brand" style={{ cursor: 'pointer' }} onClick={() => handleTabChange('lifeline')}>
                    <div className="brand-mark">
                        <img src={logo} alt="Logo" />
                    </div>
                    <div className="brand-name">Life<span style={{ color: "var(--primary)" }}>Track</span></div>
                </div>
                <div className="role-nav">
                    <button
                        className={`role-btn ${currentTab === 'lifeline' ? 'active' : ''}`}
                        onClick={() => handleTabChange('lifeline')}
                    >
                        Lifeline
                    </button>
                    <button
                        className={`role-btn ${currentTab === 'vault' ? 'active' : ''}`}
                        onClick={() => handleTabChange('vault')}
                    >
                        Document Vault
                    </button>
                    <button
                        className={`role-btn ${currentTab === 'records' ? 'active' : ''}`}
                        onClick={() => handleTabChange('records')}
                    >
                        Recent Access Records
                    </button>
                    <button
                        className={`role-btn ${currentTab === 'emergency' ? 'active' : ''}`}
                        onClick={() => handleTabChange('emergency')}
                    >
                        Emergency Contact
                    </button>
                </div>

                <div className="nav-actions">
                    {/* <button className="icon-btn" aria-label="Settings">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                    </button> */}
                    <button className="icon-btn notification-btn" aria-label="Notifications">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                        <span className="notification-badge"></span>
                    </button>
                    <button className={`profile-avatar ${currentTab === 'profile' ? 'active' : ''}`} onClick={handleProfileClick} aria-label="Profile">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150" alt="Profile Avatar" />
                    </button>
                </div>
            </nav>

            <main className="dashboard-container" style={{ padding: '24px 28px', maxWidth: '1180px', margin: '0 auto' }}>
                {currentTab === 'lifeline' && <Lifeline />}
                {currentTab === 'vault' && <DocumentVault />}
                {currentTab === 'records' && <RecentAccess />}
                {currentTab === 'emergency' && <EmergencyContact />}
                {currentTab === 'profile' && <Profile onLogout={onLogout} />}
            </main>
        </>
    );
}