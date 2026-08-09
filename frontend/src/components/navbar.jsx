import logo from '../assets/LifeTrack_logo.png';


export default function navbar() {
    return (
        <>
            <nav className="topbar">
                <div className="brand">
                    <div className="brand-mark">
                        <img src={logo} alt="Logo" />
                    </div>
                    <div className="brand-name">Life<span style={{ color: "var(--primary)" }}>Track</span></div>
                </div>
            </nav>

        </>
    );
}