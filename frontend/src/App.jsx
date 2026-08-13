import { useState, useEffect } from 'react';
import './App.css';
import Emergency from './components/emergency.jsx';
import Navbar from "./components/navbar.jsx";
import logo from "./assets/LifeTrack_logo.png";
import Patient from "./components/Patient Pages/lifeline.jsx";
import DoctorDashboard from "./components/Doctor Pages/doctorDashboard.jsx";
import Landing from "./components/Landing.jsx";
import register from "./assets/registerImg.jpeg";

// Inline SVGs for clean vector icon rendering (Zero Emojis)
const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>
);

const ShieldAlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const ActivityIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const QrCodeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
    <path d="M21 21v.01" />
    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" />
    <path d="M12 3h.01" />
    <path d="M12 16v.01" />
    <path d="M16 12h1" />
    <path d="M21 12v.01" />
    <path d="M12 21v-1" />
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const UserPlusIcon = ({ className }) => (
  <svg width="20" height="20" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" x2="19" y1="8" y2="14" />
    <line x1="16" x2="22" y1="11" y2="11" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg width="20" height="20" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

const CreditCardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const HeartPulseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const roles = [
  { id: "patient", label: "Patient" },
  { id: "doctor", label: "Doctor portal" },
  { id: "emergency", label: "Emergency access" }
];

export default function App() {
  const [viewMode, setViewMode] = useState("landing"); // 'landing' | 'login'
  const [authMode, setAuthMode] = useState("login"); // 'login' | 'register'
  const [activeRole, setActiveRole] = useState("patient");
  const [healthId, setHealthId] = useState("LK-HLT-1958-004821");
  const [password, setPassword] = useState("••••••••••••");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPatient, setShowPatient] = useState(false);
  const [showDoctor, setShowDoctor] = useState(false);

  // State for popups & feedback
  const [toast, setToast] = useState(null);
  const [modalType, setModalType] = useState(null); // 'forgot' | 'signup' | 'google'

  // State for reset form & registration
  const [resetEmail, setResetEmail] = useState("");
  const [signupForm, setSignupForm] = useState({
    fullName: "",
    nicNumber: "",
    phone: "",
    dob: "",
    bloodGroup: "O+"
  });

  // State for authenticated session
  const [userSession, setUserSession] = useState(null);

  // Auto load remembered ID on role change or mount
  useEffect(() => {
    const savedId = localStorage.getItem(`lifetrack_${activeRole}_id`);
    if (savedId) {
      setHealthId(savedId);
    } else {
      if (activeRole === "patient") setHealthId("LK-HLT-1958-004821");
      else if (activeRole === "doctor") setHealthId("DOC-SLMC-89210");
      else if (activeRole === "emergency") setHealthId("EMG-9910-FAST");
    }
  }, [activeRole]);

  // Toast Auto-Dismiss
  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Role Configuration Mapping
  const roleConfig = {
    patient: {
      label: "NATIONAL HEALTH ID",
      placeholder: "LK-HLT-1958-004821",
      subtitle: "Sign in to view your health records, appointments and family health history.",
      defaultPass: "patient123"
    },
    doctor: {
      label: "MEDICAL LICENSE ID / SLMC ID",
      placeholder: "DOC-SLMC-89210",
      subtitle: "Sign in to your practitioner portal to manage patient cases & digital prescriptions.",
      defaultPass: "doctor123"
    },
    emergency: {
      label: "HOSPITAL EMERGENCY CODE / TRAUMA ID",
      placeholder: "EMG-9910-FAST",
      subtitle: "Rapid triage login for authorized hospital ER medical staff only.",
      defaultPass: "emergency991"
    }
  };

  const currentConfig = roleConfig[activeRole];

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!healthId.trim()) {
      showToast(`Please enter your ${currentConfig.label}`, "error");
      return;
    }
    if (!password.trim()) {
      showToast("Please enter your password", "error");
      return;
    }

    setIsSubmitting(true);

    // Simulate API network call delay
    setTimeout(() => {
      setIsSubmitting(false);

      if (rememberMe) {
        localStorage.setItem(`lifetrack_${activeRole}_id`, healthId);
      } else {
        localStorage.removeItem(`lifetrack_${activeRole}_id`);
      }

      // Successful login payload
      const isDoctor = activeRole === "doctor" || healthId.startsWith("DOC");
      const mockUser = {
        name: isDoctor ? "Dr. Jayasooriya" : activeRole === "emergency" ? "ER Emergency Responder #04" : "Kavinda Perera",
        id: healthId,
        role: isDoctor ? "doctor" : activeRole,
        bloodGroup: "O+",
        allergies: "Penicillin (Mild)",
        lastCheckup: "2026-07-28"
      };

      setUserSession(mockUser);
      showToast(`Welcome back, ${mockUser.name}! Logged in successfully.`, "success");
      // After successful login, show doctor or patient view based on role
      if (isDoctor) {
        setShowDoctor(true);
      } else {
        setShowPatient(true);
      }
    }, 1000);
  };

  // Forgot Password Handler
  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      showToast("Please enter your email or National Health ID", "error");
      return;
    }
    setModalType(null);
    showToast(`Password reset link sent to ${resetEmail}`, "success");
    setResetEmail("");
  };

  // Sign Up Handler
  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!signupForm.fullName.trim() || !signupForm.nicNumber.trim()) {
      showToast("Please fill in all required registration fields", "error");
      return;
    }
    const generatedId = `LK-HLT-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setModalType(null);
    setHealthId(generatedId);
    setAuthMode("login");
    showToast(`Registration Successful! Your National Health ID is ${generatedId}`, "success");
  };

  // Google OAuth Handler
  const handleGoogleSignIn = (email) => {
    setModalType(null);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const googleUser = {
        name: email.split("@")[0].replace(".", " ").toUpperCase(),
        id: "LK-HLT-GOOGLE-9912",
        role: "patient",
        bloodGroup: "A+",
        allergies: "None Reported",
        lastCheckup: "2026-08-01"
      };
      setUserSession(googleUser);
      showToast(`Signed in via Google as ${email}`, "success");
      setShowPatient(true);
    }, 800);
  };

  const handleLogout = () => {
    setUserSession(null);
    setShowPatient(false);
    setShowDoctor(false);
    setViewMode("landing");
    showToast("Logged out successfully", "info");
  };

  const handleGoHome = () => {
    setShowPatient(false);
    setShowDoctor(false);
    setShowEmergency(false);
    setViewMode("landing");
  };

  if (showEmergency) {
    return (
      <div className="app-container">
        <Emergency onBack={() => setShowEmergency(false)} onGoHome={handleGoHome} />
      </div>
    );
  }

  if (showDoctor) {
    return (
      <div className="app-container">
        <DoctorDashboard onLogout={handleLogout} onGoHome={handleGoHome} />
      </div>
    );
  }

  if (showPatient) {
    return (
      <div className="app-container">
        <Patient onLogout={handleLogout} onGoHome={handleGoHome} />
      </div>
    );
  }

  if (viewMode === "landing") {
    return (
      <div className="app-container">
        <Landing
          onOpenLogin={() => setViewMode("login")}
          onOpenEmergency={() => setShowEmergency(true)}
        />
      </div>
    );
  }

  return (
    <div className="auth-page-container">
      {/* Top Header Bar for Login / Registration View */}
      <div className="auth-top-nav">
        <button
          type="button"
          className="auth-nav-btn back-home-btn"
          onClick={handleGoHome}
        >
          &larr; Back to Home
        </button>

        <button
          type="button"
          className="auth-nav-btn hero-emergency-btn"
          onClick={() => setShowEmergency(true)}
        >
          <span className="ep-dot" /> Emergency Access
        </button>
      </div>

      {/* Toast Notification Banner */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <CheckCircleIcon />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Atmospheric Background Glows & Mesh Overlay */}
      <div className="auth-bg-glow glow-1" />
      <div className="auth-bg-glow glow-2" />
      <div className="auth-bg-overlay" />

      {/* Split Hero & Auth Layout Container */}
      <div className="auth-split-layout">
        
        {/* Left Column: Hero Branding & Feature Highlights */}
        <div className="hero-section">
          {/* Top Brand Header */}
          <div className="hero-brand">
            <div className="hero-logo-box">
              <img src={logo} alt="LifeTrack Logo" />
            </div>
            <div className="hero-brand-text">
              <span className="hero-brand-name">LIFETRACK</span>
              <span className="hero-brand-tag">DIGITAL HEALTH RECORD SYSTEM</span>
            </div>
          </div>

          {/* Main Hero Copy */}
          <div className="hero-content">
            <div className="hero-eyebrow">
              <SparklesIcon className="eyebrow-icon" />
              <span>PATIENT & PROVIDER PORTAL</span>
            </div>

            <h1 className="hero-title">
              Great to see you <span className="gradient-text">again</span>
            </h1>

            <p className="hero-subtitle">
              Sign in to continue where you left off. Your health history. Your medical timeline. All in one secure place.
            </p>

            {/* Feature Highlights Grid */}
            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-icon-box">
                  <ShieldCheckIcon />
                </div>
                <div className="feature-info">
                  <h3>Enterprise Grade Security</h3>
                  <p>Your health data is encrypted and protected with patient-centric consent controls.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box">
                  <ActivityIcon />
                </div>
                <div className="feature-info">
                  <h3>Lifelong Medical Timeline</h3>
                  <p>Access complete medical records from childhood growth to adult healthcare seamlessly.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box">
                  <QrCodeIcon />
                </div>
                <div className="feature-info">
                  <h3>Emergency QR Access</h3>
                  <p>Instant access to critical medical data for authorized emergency triage staff.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-card-container">
          <div className="glass-auth-card">

            {authMode === "login" ? (
              /* LOGIN FORM MODE */
              <div className="auth-card-body">
                <div className="card-header-group">
                  <h2 className="card-heading">
                    Welcome back <SparklesIcon className="heading-sparkle" />
                  </h2>
                  <p className="card-subheading">
                    Please enter your details to sign in to your account.
                  </p>
                </div>

                {/* Role Selection Tabs */}
                <div className="role-pill-group">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      className={`role-pill ${activeRole === role.id ? 'active' : ''}`}
                      onClick={() => setActiveRole(role.id)}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>

                {/* Emergency Notice Banner */}
                {activeRole === "emergency" && (
                  <div className="emergency-banner-dark">
                    <ShieldAlertIcon />
                    <span>Authorized ER Triage Mode - Priority Access Active</span>
                  </div>
                )}

                {/* Auth Form */}
                <form className="auth-form-dark" onSubmit={handleSubmit}>
                  {/* ID Input */}
                  <div className="form-field">
                    <label className="field-label">{currentConfig.label}</label>
                    <div className="glass-input-wrapper">
                      <span className="input-left-icon">
                        <UserIcon />
                      </span>
                      <input
                        type="text"
                        className="glass-input mono-text"
                        value={healthId}
                        onChange={(e) => setHealthId(e.target.value)}
                        placeholder={currentConfig.placeholder}
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="form-field">
                    <label className="field-label">PASSWORD</label>
                    <div className="glass-input-wrapper">
                      <span className="input-left-icon">
                        <LockIcon />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="glass-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        className="eye-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                      </button>
                    </div>
                  </div>

                  {/* Options Row */}
                  <div className="form-options-row">
                    <label className="remember-checkbox-label">
                      <input
                        type="checkbox"
                        className="dark-checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Remember me</span>
                    </label>

                    <button
                      type="button"
                      className="forgot-link-btn"
                      onClick={() => setModalType("forgot")}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="glass-submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <span className="spinner-white" />
                        <span>Authenticating...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign in</span>
                        <ArrowRightIcon />
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="dark-divider">
                  <span>OR CONTINUE WITH</span>
                </div>

                {/* Social / OAuth Buttons */}
                <div className="social-btn-grid">
                  <button
                    type="button"
                    className="social-glass-btn"
                    onClick={() => setModalType("google")}
                  >
                    <GoogleIcon />
                    <span>Google</span>
                  </button>
                  <button
                    type="button"
                    className="social-glass-btn"
                    onClick={() => setModalType("google")}
                  >
                    <ShieldCheckIcon />
                    <span>SLMC Portal</span>
                  </button>
                </div>

                {/* Toggle Mode Footer */}
                <div className="card-footer-switch">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="switch-mode-link"
                    onClick={() => setAuthMode("register")}
                  >
                    Create account
                  </button>
                </div>
              </div>
            ) : (
              /* REGISTER FORM MODE */
              <div className="auth-card-body">
                <div className="card-header-group">
                  <h2 className="card-heading">
                    Create Health ID <UserPlusIcon className="heading-sparkle" />
                  </h2>
                  <p className="card-subheading">
                    Register for a lifelong digital profile to centralize your health records.
                  </p>
                </div>

                {/* Register Form */}
                <form className="auth-form-dark" onSubmit={handleSignUpSubmit}>
                  {/* Full Name */}
                  <div className="form-field">
                    <label className="field-label">FULL NAME</label>
                    <div className="glass-input-wrapper">
                      <span className="input-left-icon">
                        <UserIcon />
                      </span>
                      <input
                        type="text"
                        className="glass-input"
                        placeholder="e.g. Kavinda Perera"
                        value={signupForm.fullName}
                        onChange={(e) => setSignupForm({ ...signupForm, fullName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* NIC Number */}
                  <div className="form-field">
                    <label className="field-label">NIC / PASSPORT NUMBER</label>
                    <div className="glass-input-wrapper">
                      <span className="input-left-icon">
                        <CreditCardIcon />
                      </span>
                      <input
                        type="text"
                        className="glass-input mono-text"
                        placeholder="199834201920 or 982341234V"
                        value={signupForm.nicNumber}
                        onChange={(e) => setSignupForm({ ...signupForm, nicNumber: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Grid row for phone and blood group */}
                  <div className="field-row-grid">
                    <div className="form-field">
                      <label className="field-label">PHONE</label>
                      <div className="glass-input-wrapper">
                        <span className="input-left-icon">
                          <PhoneIcon />
                        </span>
                        <input
                          type="tel"
                          className="glass-input"
                          placeholder="+94 77 123 4567"
                          value={signupForm.phone}
                          onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label className="field-label">BLOOD GROUP</label>
                      <div className="glass-input-wrapper">
                        <span className="input-left-icon">
                          <HeartPulseIcon />
                        </span>
                        <select
                          className="glass-input glass-select"
                          value={signupForm.bloodGroup}
                          onChange={(e) => setSignupForm({ ...signupForm, bloodGroup: e.target.value })}
                        >
                          <option value="O+">O+ (Positive)</option>
                          <option value="A+">A+ (Positive)</option>
                          <option value="B+">B+ (Positive)</option>
                          <option value="AB+">AB+ (Positive)</option>
                          <option value="O-">O- (Negative)</option>
                          <option value="A-">A- (Negative)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submit Registration Button */}
                  <button type="submit" className="glass-submit-btn" style={{ marginTop: '12px' }}>
                    <span>Create Health ID</span>
                    <ArrowRightIcon />
                  </button>
                </form>

                {/* Toggle Mode Footer */}
                <div className="card-footer-switch" style={{ marginTop: '20px' }}>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="switch-mode-link"
                    onClick={() => setAuthMode("login")}
                  >
                    Sign in
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
