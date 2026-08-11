import { useState, useEffect } from 'react';
import './App.css';
import Emergency from './components/emergency.jsx';
import Navbar from "./components/navbar.jsx";
import logo from "./assets/LifeTrack_logo.png";
import Patient from "./components/Patient Pages/lifeline.jsx";
import DoctorDashboard from "./components/Doctor Pages/doctorDashboard.jsx";
import Landing from "./components/Landing.jsx";
import register from "./assets/registerImg.jpeg";

// Inline SVGs for clean, robust icon rendering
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

const roles = [
  { id: "patient", label: "Patient" },
  { id: "doctor", label: "Doctor portal" },
  { id: "emergency", label: "Emergency access" }
];

export default function App() {
  const [viewMode, setViewMode] = useState("landing"); // 'landing' | 'login'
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

  if (showEmergency) {
    return (
      <div className="app-container">
        <Emergency onBack={() => setShowEmergency(false)} />
      </div>
    );
  }

  if (showDoctor) {
    return (
      <div className="app-container">
        <DoctorDashboard onLogout={handleLogout} />
      </div>
    );
  }

  if (showPatient) {
    return (
      <div className="app-container">
        <Patient onLogout={handleLogout} />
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
    <div className="app-container">
      {/* Toast Notification Banner */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <CheckCircleIcon />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Navigation Header when in Login View */}
      <div style={{ padding: '16px 28px', background: '#FFFFFF', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => setViewMode("landing")}
          style={{
            border: 'none',
            background: 'var(--primary-tint)',
            color: 'var(--primary-dark)',
            padding: '8px 16px',
            borderRadius: '8px',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '13.5px'
          }}
        >
          ← Back to Home
        </button>

        <button className="emergency-pill" onClick={() => setShowEmergency(true)} style={{ margin: 0 }}>
          <span className="ep-dot"></span> Emergency View
        </button>
      </div>

      {/* Main Content Body */}
      <>
        <div className="main-content">
          <div className="login-wrapper">
            <img src={register} alt="Logo" />
          </div>
          {userSession ? (
            /* Authenticated Dashboard View */
            <div className="dashboard-container">
            </div>
          ) : (
            /* Login Card Form */
            <div className="login-card">
              {/* Top Dot Graphic */}
              <div className="avatar-badge">
                <span className="avatar-dot">
                  <img src={logo} alt="Logo" />
                </span>
              </div>

              {/* Main Title & Subtitle */}
              <h1 className="card-title">
                Welcome To <span className="highlight">LifeTrack</span>
              </h1>
              <p className="card-subtitle">{currentConfig.subtitle}</p>

              {/* Role Selection Tabs */}
              <div className="role-tabs" style={{ display: 'flex', gap: '8px', marginBottom: '18px', justifyContent: 'center' }}>
                {roles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    className={`role-tab ${activeRole === role.id ? 'active' : ''}`}
                    onClick={() => setActiveRole(role.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '20px',
                      border: activeRole === role.id ? '2px solid var(--primary)' : '1px solid var(--line)',
                      background: activeRole === role.id ? 'var(--primary-tint)' : '#FFFFFF',
                      color: activeRole === role.id ? 'var(--primary-dark)' : 'var(--ink-soft)',
                      fontWeight: activeRole === role.id ? '600' : '500',
                      cursor: 'pointer',
                      fontSize: '13px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {role.label}
                  </button>
                ))}
              </div>

              {/* Emergency Notice Banner */}
              {activeRole === "emergency" && (
                <div className="emergency-banner">
                  <ShieldAlertIcon />
                  <span>Authorized ER Triage Mode - Priority Bypass Active</span>
                </div>
              )}

              {/* Auth Form */}
              <form className="auth-form" onSubmit={handleSubmit}>
                {/* Health ID Field */}
                <div className="form-group">
                  <label className="form-label">{currentConfig.label}</label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      className="form-input mono-input"
                      value={healthId}
                      onChange={(e) => setHealthId(e.target.value)}
                      placeholder={currentConfig.placeholder}
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="form-group">
                  <label className="form-label">PASSWORD</label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      required
                    />
                    <button
                      type="button"
                      className="toggle-password-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <>
                          <EyeOffIcon /> Hide
                        </>
                      ) : (
                        <>
                          <EyeIcon /> Show
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Form Options: Remember Me & Forgot Password */}
                <div className="form-options">
                  <label className="remember-label">
                    <input
                      type="checkbox"
                      className="remember-checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    className="forgot-btn"
                    onClick={() => setModalType("forgot")}
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Log in</span>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="divider">
                <span className="divider-text">OR</span>
              </div>

              {/* Google Sign-in Button */}
              <button
                type="button"
                className="google-btn"
                onClick={() => setModalType("google")}
              >
                <GoogleIcon />
                <span>Sign in with Google</span>
              </button>

              {/* Sign Up Prompt Footer */}
              <div className="signup-prompt">
                Don't have an account?
                <button
                  type="button"
                  className="signup-link-btn"
                  onClick={() => setModalType("signup")}
                >
                  Sign up
                </button>
              </div>
            </div>
          )}
        </div>
      </>

      {/* Modal Dialogs */}
      {modalType && (
        <div className="modal-backdrop" onClick={() => setModalType(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {modalType === "forgot" && "Reset Password"}
                {modalType === "signup" && "Register Health ID"}
                {modalType === "google" && "Sign in with Google"}
              </h2>
              <button
                className="modal-close-btn"
                onClick={() => setModalType(null)}
              >
                &times;
              </button>
            </div>

            {/* Forgot Password Modal */}
            {modalType === "forgot" && (
              <form onSubmit={handleResetSubmit} className="auth-form">
                <p style={{ fontSize: '13.5px', color: 'var(--ink-soft)', marginBottom: '8px' }}>
                  Enter your registered Email Address or National Health ID to receive a secure recovery code.
                </p>
                <div className="form-group">
                  <label className="form-label">EMAIL OR HEALTH ID</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="patient@lifetrack.health or LK-HLT-..."
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="submit-btn" style={{ marginTop: '12px' }}>
                  Send Recovery Link
                </button>
              </form>
            )}

            {/* Sign Up Modal */}
            {modalType === "signup" && (
              <form onSubmit={handleSignUpSubmit} className="auth-form">
                <p style={{ fontSize: '13.5px', color: 'var(--ink-soft)', marginBottom: '4px' }}>
                  Register for a lifelong digital National Health ID to centralize your medical history.
                </p>
                <div className="form-group">
                  <label className="form-label">FULL NAME</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Kavinda Perera"
                    value={signupForm.fullName}
                    onChange={(e) => setSignupForm({ ...signupForm, fullName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NIC / PASSPORT NUMBER</label>
                  <input
                    type="text"
                    className="form-input mono-input"
                    placeholder="199834201920 or 982341234V"
                    value={signupForm.nicNumber}
                    onChange={(e) => setSignupForm({ ...signupForm, nicNumber: e.target.value })}
                    required
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">PHONE</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+94 77 123 4567"
                      value={signupForm.phone}
                      onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">BLOOD GROUP</label>
                    <select
                      className="form-input"
                      value={signupForm.bloodGroup}
                      onChange={(e) => setSignupForm({ ...signupForm, bloodGroup: e.target.value })}
                    >
                      <option value="O+">O Rh positive (O+)</option>
                      <option value="A+">A Rh positive (A+)</option>
                      <option value="B+">B Rh positive (B+)</option>
                      <option value="AB+">AB Rh positive (AB+)</option>
                      <option value="O-">O Rh negative (O-)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="submit-btn" style={{ marginTop: '12px' }}>
                  Generate National Health ID
                </button>
              </form>
            )}

            {/* Google OAuth Modal */}
            {modalType === "google" && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                  Choose an account to continue to <strong>LifeTrack Health Portal</strong>:
                </p>
                <div
                  onClick={() => handleGoogleSignIn("kavinda.health@gmail.com")}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                    cursor: 'pointer',
                    background: '#F8FCFD'
                  }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#4A93A0', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    K
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>Kavinda Perera</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-faint)' }}>kavinda.health@gmail.com</div>
                  </div>
                </div>

                <div
                  onClick={() => handleGoogleSignIn("dr.sarah.alwis@hospital.org")}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                    cursor: 'pointer',
                    background: '#F8FCFD'
                  }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#6FB8C6', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    S
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>Dr. Sarah Alwis</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-faint)' }}>dr.sarah.alwis@hospital.org</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
