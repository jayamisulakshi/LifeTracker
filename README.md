# LifeTrack — Lifelong Digital Health Record System

> 📋 **Submission Scope Notice**: This `README.md` document applies to both **Software Code Submissions** and **Firmware/Hardware Code Submissions**. It is included in both the GitHub repository root and the Zipped Code submission package.

---

## 📌 Project Overview

**LifeTrack** is a patient-centered lifelong digital health record system designed for the Sri Lankan healthcare ecosystem.
It extends Sri Lanka's existing Child Health Development Record (*baby card*) into a continuous, lifetime digital health history (childhood, adult, elderly)—unifying scattered medical timelines, vaccination histories, chronic conditions, lab reports, doctor access consent management, and 24/7 emergency QR access into a single secure profile.

> **Core Principle**: *One person → One lifelong digital health profile → Complete health history throughout life.*

---

## 🛠 Tech Stack Used

* **Frontend Framework**: React 19 (`^19.2.8`), Vite 8 (`^8.2.0`), JavaScript (ES Modules)
* **Styling & UI Architecture**: Vanilla CSS3 (Custom CSS design tokens, modern glassmorphism, responsive grid & flexbox)
* **Typography & Graphics**: Google Fonts (Inter, Outfit), Custom SVG Icon System
* **State & Data Management**: React Hooks (`useState`, `useEffect`), Browser LocalStorage for persistent demo state
* **Code Quality & Tooling**: Oxlint (`^1.75.0`), Node.js (v18+)

---

## 📦 Deployment & Setup Details

### Prerequisites
* **Node.js**: `v18.x` or higher
* **npm**: `v9.x` or higher

### Local Development Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/jayamisulakshi/LifeTracker.git
   cd LifeTracker
   ```

2. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start Local Development Server**
   ```bash
   npm run dev
   ```
   *The web app will launch at:* `http://localhost:5173`

### Production Build & Local Preview
To compile and preview the production bundle:
```bash
npm run build
npm run preview
```

---

## 📐 Architecture & System Overview

### System Architecture Diagram

```mermaid
graph TD
    Actor[User / Doctor / First Responder] -->|Web Browser Access| FEApp[React Frontend SPA - Vite :5173]

    subgraph Frontend Core Architecture
        FEApp --> Router[App Navigation & State Manager]
        Router --> Landing[Landing Page / Product Showcase]
        Router --> Auth[Role Switcher: Patient / Doctor / Emergency]

        subgraph Patient Portal
            Auth --> PatientDash[Patient Lifeline Dashboard]
            PatientDash --> Timeline[Medical Timeline & Vaccination]
            PatientDash --> Vault[Secure Document Vault]
            PatientDash --> AccessLog[Consent & Access Audit Logs]
            PatientDash --> QRGen[Emergency QR Card]
        end

        subgraph Doctor Portal
            Auth --> DoctorDash[Doctor Clinical Portal]
            DoctorDash --> PatientSearch[Patient Record Lookup]
            DoctorDash --> OTPReq[Time-Limited Consent Verification]
            DoctorDash --> AddRecord[Consultation Note Entry]
        end

        subgraph Emergency Portal
            Auth --> EmergencyQR[24/7 Emergency Access View]
            EmergencyQR --> SafetyData[Blood Group / Allergies / Contacts]
        end
    end

    subgraph Data & Storage Layer
        PatientDash --> LocalState[React Component State & LocalStorage]
        DoctorDash --> LocalState
        EmergencyQR --> SafetyDataFilter[Critical Safety Data Exporter]
    end
```


### System Workflow Explanation
1. **Patient Ownership**: Patients maintain complete ownership of their lifelong health timeline, document vault, and access permissions.
2. **Time-Limited Doctor Authorization**: Healthcare providers request access via temporary authorization tokens; access automatically expires to protect patient privacy.
3. **24/7 Emergency Mode**: First responders scan the patient's Emergency QR code to immediately view pre-selected life-saving data (blood group, critical allergies, emergency contacts) without requiring password login.


## 💡 Technical Challenges & Creative Solutions

1. **Zero-Password Emergency Access vs. Strict Data Privacy**
   * *Challenge*: First responders in emergency situations require immediate access to vital health details without passwords, but private clinical records must remain strictly confidential.
   * *Creative Solution*: Implemented a dedicated Emergency Access component ([frontend/src/components/emergency.jsx](frontend/src/components/emergency.jsx)) and contact viewer ([frontend/src/components/Patient Pages/emergencyContact.jsx](frontend/src/components/Patient%20Pages/emergencyContact.jsx)) that extracts *only* patient-authorized safety fields (blood group, life-threatening allergies, emergency contacts) while completely isolating full clinical documents.

2. **Seamless Multi-Role Portal Routing & State Switching**
   * *Challenge*: Demonstrating and testing multi-role workflows (Patient, Doctor, Emergency Responder) smoothly within a single client application session without authentication friction.
   * *Creative Solution*: Engineered centralized role routing in [frontend/src/App.jsx](frontend/src/App.jsx) with state persistence and role-specific credential defaults, allowing instant role toggling during live evaluations.

3. **High-Density Clinical Timeline & Allergy Visual Hierarchy**
   * *Challenge*: Presenting dense health histories spanning vaccinations, chronic conditions, and lab reports without visual clutter or missing critical safety alerts.
   * *Creative Solution*: Developed a custom glassmorphism design system in [frontend/src/components/styles/navbar.css](frontend/src/components/styles/navbar.css) with high-contrast visual alert hierarchy in [frontend/src/components/Patient Pages/lifeline.jsx](frontend/src/components/Patient%20Pages/lifeline.jsx), instantly surfacing severe medical warnings.

4. **Time-Limited Doctor Access Control & Consent Audit Logging**
   * *Challenge*: Preventing unauthorized doctor access while maintaining rapid clinical consultation workflows.
   * *Creative Solution*: Built a time-limited authorization workflow within [frontend/src/components/Doctor Pages/doctorDashboard.jsx](frontend/src/components/Doctor%20Pages/doctorDashboard.jsx) paired with explicit access logging in [frontend/src/components/Patient Pages/recentAccess.jsx](frontend/src/components/Patient%20Pages/recentAccess.jsx) to audit provider requests and access durations.

---

## 🚀 Scope Delivered

### 🟢 Fully Implemented Features
* **Landing Page & Product Showcase**: Interactive showcase highlighting Sri Lanka health system integration, patient consent values, and platform capabilities ([frontend/src/components/Landing.jsx](frontend/src/components/Landing.jsx)).
* **Multi-Role Authentication Portal**: Role navigation switcher supporting Patient, Doctor, and Emergency access perspectives ([frontend/src/App.jsx](frontend/src/App.jsx)).
* **Patient Lifeline & Health Timeline**: Comprehensive patient dashboard detailing chronic conditions, vaccinations, lab trends, and personal health metrics ([frontend/src/components/Patient Pages/lifeline.jsx](frontend/src/components/Patient%20Pages/lifeline.jsx)).
* **24/7 Emergency QR Card View**: Standalone emergency card exposing critical safety data (blood group, severe allergies, emergency contacts) without login ([frontend/src/components/emergency.jsx](frontend/src/components/emergency.jsx), [frontend/src/components/Patient Pages/emergencyContact.jsx](frontend/src/components/Patient%20Pages/emergencyContact.jsx)).
* **Secure Document Vault UI**: Categorized storage viewer for lab reports, prescriptions, and radiology scans with category filters ([frontend/src/components/Patient Pages/document.jsx](frontend/src/components/Patient%20Pages/document.jsx)).
* **Doctor Consultation & Record Search Dashboard**: Clinical interface enabling doctors to lookup authorized patient records, review medical histories, and submit consultation notes ([frontend/src/components/Doctor Pages/doctorDashboard.jsx](frontend/src/components/Doctor%20Pages/doctorDashboard.jsx)).
* **Consent & Access Audit Logging**: Activity log tracking doctor access requests, granted permissions, and visit history ([frontend/src/components/Patient Pages/recentAccess.jsx](frontend/src/components/Patient%20Pages/recentAccess.jsx)).
* **Responsive Navigation & Layout System**: Adaptive navigation bar and component sidebar ([frontend/src/components/navbar.jsx](frontend/src/components/navbar.jsx), [frontend/src/components/Doctor Pages/siddebar.jsx](frontend/src/components/Doctor%20Pages/siddebar.jsx)).

### 🟡 Partially Implemented Features
* **Patient-Doctor Consent OTP Verification**: Doctor dashboard UI includes the complete authorization request flow; OTP verification logic is currently simulated via mock token verification ([frontend/src/components/Doctor Pages/doctorDashboard.jsx](frontend/src/components/Doctor%20Pages/doctorDashboard.jsx)).
* **Medical Document Upload & Storage**: Document upload UI flow is fully functional; newly uploaded files persist in active browser component state during the session rather than cloud storage ([frontend/src/components/Patient Pages/document.jsx](frontend/src/components/Patient%20Pages/document.jsx)).

### 🔴 Not Implemented by Choice
* **Production Database (MySQL)**: *Reason*: Deferred to maintain zero-dependency, instant client-side setup and fast evaluation during judging.
* **Cloud Object Storage (AWS S3 / Firebase)**: *Reason*: Deferred in favor of browser state storage during the prototype submission phase.
* **Native Mobile Application (Flutter)**: *Reason*: Strategic development focus was prioritized on delivering a complete responsive web application first.
* **SMS Gateway Integration**: *Reason*: OTP transmission is simulated client-side to prevent network rate-limiting and gateway setup issues during review.

### 🔀 Deliberate Deviations from Original Proposal
* **Direct Emergency Access Route**: *Reason*: Added a standalone direct emergency access route accessible without credentials to enable instant first-responder QR code scanning.
* **Child Health Record Integration Tab**: *Reason*: Enhanced the patient dashboard with a dedicated Sri Lanka Child Health Development Record (*baby card*) bridge section to explicitly connect early childhood health data to the adult timeline.

---

## ⚠️ Anything Else Judges Should Note (Known Limitations & Setup Quirks)

* **Single Setup Command**: Running `npm run dev` inside `frontend/` starts the complete single-page web application.
* **Simulated Authorization Flow**: When testing doctor access requests, enter any 4-digit verification code in the prompt dialog to complete simulated verification.
* **Session Persistence**: Uploaded documents and updated records persist in active React state and browser LocalStorage during your evaluation session.
* **Data Privacy Alignment**: Developed in accordance with Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022 principles regarding explicit data subject consent and minimal emergency disclosure.

---

## 🎬 Video Submission Link

* **Project Demonstration Video**: `[Insert Video Submission Link Here]`
