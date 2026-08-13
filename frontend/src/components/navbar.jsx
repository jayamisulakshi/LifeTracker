import React, { useState } from 'react';
import logo from '../assets/LifeTrack_logo.png';
import '../components/styles/navbar.css';

import { Lifeline } from './Patient Pages/lifeline.jsx';
import DocumentVault from './Patient Pages/document.jsx';
import RecentAccess from './Patient Pages/recentAccess.jsx';
import EmergencyContact from './Patient Pages/emergencyContact.jsx';
import Profile from './profile.jsx';

export default function Navbar({ onProfileClick, onTabClick, activeTab: propActiveTab, onLogout, onGoHome }) {
    const [internalTab, setInternalTab] = useState('lifeline');
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Use prop value if controlled, otherwise internal state
    const currentTab = propActiveTab || internalTab;

    const handleTabChange = (tabKey) => {
        setInternalTab(tabKey);
        setIsMobileOpen(false);
        if (onTabClick) {
            onTabClick(tabKey);
        }
    };

    const handleProfileClick = () => {
        setInternalTab('profile');
        setIsMobileOpen(false);
        if (onProfileClick) {
            onProfileClick();
        }
    };

    const handleBrandClick = () => {
        if (onGoHome) {
            onGoHome();
        } else {
            handleTabChange('lifeline');
        }
    };

    return (
        <>
            <nav className="topbar">
                <div className="brand" style={{ cursor: 'pointer' }} onClick={handleBrandClick} title="Go to Homepage">
                    <div className="brand-mark">
                        <img src={logo} alt="Logo" />
                    </div>
                    <div className="brand-name">Life<span style={{ color: "var(--primary)" }}>Track</span></div>
                </div>

                <div className={`role-nav ${isMobileOpen ? 'mobile-open' : ''}`}>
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
                    {onGoHome && (
                        <button
                            className="nav-home-btn"
                            onClick={onGoHome}
                            title="Back to Homepage"
                        >
                            &larr; Home
                        </button>
                    )}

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

                    {onLogout && (
                        <button className="nav-logout-btn" onClick={onLogout} title="Log Out">
                            Log Out
                        </button>
                    )}

                    <button
                        className="mobile-hamburger-btn"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        aria-label="Toggle navigation menu"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            {isMobileOpen ? (
                                <path d="M18 6L6 18M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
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