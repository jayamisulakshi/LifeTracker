import logo from '../assets/LifeTrack_logo.png';
import '../components/styles/navbar.css';


export default function Navbar({ onProfileClick, onTabClick, activeTab }) {

    return (
        <>
            <nav className="topbar">
                <div className="brand">
                    <div className="brand-mark">
                        <img src={logo} alt="Logo" />
                    </div>
                    <div className="brand-name">Life<span style={{ color: "var(--primary)" }}>Track</span></div>
                </div>
                <div className="role-nav">
                    <button
                        className={`role-btn ${activeTab === 'lifeline' ? 'active' : ''}`}
                        onClick={() => onTabClick && onTabClick('lifeline')}
                    >
                        Lifeline
                    </button>
                    <button
                        className={`role-btn ${activeTab === 'vault' ? 'active' : ''}`}
                        onClick={() => onTabClick && onTabClick('vault')}
                    >
                        Document Vault
                    </button>
                    <button
                        className={`role-btn ${activeTab === 'records' ? 'active' : ''}`}
                        onClick={() => onTabClick && onTabClick('records')}
                    >
                        Recent Access Records
                    </button>
                    <button
                        className={`role-btn ${activeTab === 'emergency' ? 'active' : ''}`}
                        onClick={() => onTabClick && onTabClick('emergency')}
                    >
                        Emergency Contact
                    </button>
                </div>

                <div className="nav-actions">
                    <button className="icon-btn" aria-label="Settings">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                    </button>
                    <button className="icon-btn notification-btn" aria-label="Notifications">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                        <span className="notification-badge"></span>
                    </button>
                    <button className="profile-avatar" onClick={onProfileClick}>
                        <img src="#img" alt="Ayush Profile" />
                    </button>
                </div>
            </nav>

        </>
    );
}