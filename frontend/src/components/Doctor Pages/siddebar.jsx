import React from 'react';
import '../styles/docDashboard.css';

// SVG Icons matching the design screenshot
const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </svg>
);

const PatientAccessIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const ConsultationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const AccessLogIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function Sidebar({ activeTab = 'dashboard', onTabChange, onLogout }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'patientAccess', label: 'Patient access', icon: <PatientAccessIcon /> },
    { id: 'consultation', label: 'Consultation', icon: <ConsultationIcon /> },
    { id: 'accessLog', label: 'Access log', icon: <AccessLogIcon /> }
  ];

  return (
    <aside className="doc-sidebar">
      <div>
        {/* Brand Section */}
        <div className="doc-sidebar-brand">
          <div className="doc-brand-logo">LT</div>
          <div className="doc-brand-info">
            <span className="doc-brand-title">LifeTrack</span>
            <span className="doc-brand-subtitle">PROVIDER PORTAL</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="doc-sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`doc-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange && onTabChange(item.id)}
            >
              <span className="doc-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Doctor User Profile Footer */}
      <div className="doc-sidebar-footer">
        <div className="doc-user-card" onClick={onLogout} title="Click to Log Out">
          <div className="doc-user-avatar">AP</div>
          <div className="doc-user-details">
            <span className="doc-user-name">Dr. Anushka Perera</span>
            <span className="doc-user-role">SLMC 34521 · Base Hosp.</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
