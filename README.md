# LifeTrack — Lifelong Digital Health Record System

> **One person → One lifelong digital health profile → Complete health history throughout life.**

LifeTrack is a patient-centered lifelong digital health record system tailored for Sri Lanka. It unifies scattered medical history—from child health growth cards (*baby cards*) to adult chronic conditions, lab reports, prescriptions, doctor consent control, and 24/7 emergency QR access—into a single secure digital profile.

---

## 🛠 Tech Stack Used

* **Frontend**: React 19 (Vite), Modern Glassmorphic Vanilla CSS, SVG Icon System
* **Backend API**: Node.js with Express.js, CORS, Morgan, Dotenv
* **HTTP Client**: Axios / Fetch API (`http://localhost:5000` ↔ `http://localhost:5173`)
* **State & Data Management**: React Hooks (`useState`, `useEffect`), Web LocalStorage
* **Design & Typography**: Inter, Outfit Google Fonts, Custom Responsive CSS Design Tokens

---

## 🚀 Scope Delivered

### 🟢 Fully Implemented Features
* **Landing Page & Product Showcase**: Interactive landing page highlighting Sri Lanka healthcare integration, patient consent principles, and features ([frontend/src/components/Landing.jsx](frontend/src/components/Landing.jsx)).
* **Role-Based Authentication Portal**: Login & portal switcher supporting **Patient**, **Doctor**, and **Emergency Access** roles ([frontend/src/App.jsx](frontend/src/App.jsx)).
* **Patient Lifeline & Timeline Dashboard**: Interactive patient overview displaying chronic conditions, allergies, vaccination status, and personal health metrics ([frontend/src/components/Patient Pages/lifeline.jsx](frontend/src/components/Patient%20Pages/lifeline.jsx)).
* **24/7 Emergency Access Card & QR View**: Instant emergency view rendering critical health details (blood group, life-threatening allergies, emergency contacts) without requiring login ([frontend/src/components/emergency.jsx](frontend/src/components/emergency.jsx), [frontend/src/components/Patient Pages/emergencyContact.jsx](frontend/src/components/Patient%20Pages/emergencyContact.jsx)).
* **Secure Document Vault UI**: Categorized storage viewer for lab reports, radiology scans, and prescriptions with category filter tabs ([frontend/src/components/Patient Pages/document.jsx](frontend/src/components/Patient%20Pages/document.jsx)).
* **Doctor Consultation & Patient Search Dashboard**: Dedicated clinical interface for doctors to lookup authorized patient records, view medical timelines, add consultation notes, and review access logs ([frontend/src/components/Doctor Pages/doctorDashboard.jsx](frontend/src/components/Doctor%20Pages/doctorDashboard.jsx)).
* **Consent & Access Audit Logs**: Activity log tracking doctor visits, authorized requests, and granted access history ([frontend/src/components/Patient Pages/recentAccess.jsx](frontend/src/components/Patient%20Pages/recentAccess.jsx)).
* **Express Backend Service**: Node.js API server handling health status check endpoints and API data delivery ([backend/server.js](backend/server.js)).

### 🟡 Partially Implemented Features
* **Patient-Doctor Consent OTP Workflow**: Doctor dashboard contains complete UI for requesting patient OTP authorization; OTP verification logic is currently simulated via mock token verification ([frontend/src/components/Doctor Pages/doctorDashboard.jsx](frontend/src/components/Doctor%20Pages/doctorDashboard.jsx)).
* **Medical Document Upload**: UI upload workflow is complete; documents are added to local component state during the active session rather than stored on persistent cloud storage ([frontend/src/components/Patient Pages/document.jsx](frontend/src/components/Patient%20Pages/document.jsx)).

### 🔴 Not Implemented (By Choice / Future Roadmap)
* **Production Database (MySQL)**: *Reason*: Deferred to maintain rapid client-side prototyping and fast setup during evaluation.
* **Cloud Storage (AWS S3 / Firebase)**: *Reason*: Deferred; local browser storage is used for prototype demonstration.
* **Native Mobile Application (Flutter)**: *Reason*: Focus was prioritized on delivering a comprehensive, responsive web application first.
* **SMS Gateway Integration**: *Reason*: SMS-based OTP sending is simulated on the frontend to avoid external gateway dependencies during judging.

---

## 📐 Architecture & System Overview

```mermaid
graph TD
    User[User / Doctor / First Responder] -->|Browser Access| ReactFE[React Frontend - Vite :5173]
    
    subgraph Frontend Architecture
        ReactFE --> Landing[Landing Page]
        ReactFE --> AuthPortal[Role Auth Switcher]
        AuthPortal --> PatientDashboard[Patient Lifeline & Vault]
        AuthPortal --> DoctorPortal[Doctor Dashboard & Patient Search]
        AuthPortal --> EmergencyView[24/7 Emergency QR Access]
    end

    subgraph Backend API
        ReactFE -->|REST HTTP / CORS| ExpressBE[Node.js Express Server :5000]
        ExpressBE --> HealthAPI[/api/health]
        ExpressBE --> DataAPI[/api/data]
    end

    subgraph Client State & Storage
        PatientDashboard --> LocalState[React State & LocalStorage]
        DoctorPortal --> LocalState
    end
```

### System Pipeline Explanation
1. **Frontend Layer**: Built as a SPA using React 19 and Vite. The user selects a portal (Patient, Doctor, Emergency) or navigates the landing page.
2. **Backend API Layer**: An Express.js backend on port `5000` provides RESTful API endpoints for system health monitoring and data services.
3. **Emergency Isolation**: The Emergency QR view bypasses password checks to render *only* user-authorized emergency data (blood group, severe allergies, emergency contact phone numbers), ensuring critical safety in accidents without exposing full medical files.

---

## 💡 Technical Challenges & Creative Solutions

1. **Challenge 1: Zero-Password Emergency Access vs. Data Privacy**
   * *Solution*: Created a lightweight, isolated Emergency Card Component ([frontend/src/components/emergency.jsx](frontend/src/components/emergency.jsx)) that extracts only pre-approved critical safety fields (blood group, allergies, emergency contacts) while strictly blocking access to clinical notes and private documents.
2. **Challenge 2: Seamless Multi-Role Portal Switching**
   * *Solution*: Implemented centralized role-based authentication routing in [frontend/src/App.jsx](frontend/src/App.jsx) with state persistence and role-specific credential defaults, allowing effortless switching between Patient and Doctor views.
3. **Challenge 3: High-Density Health Timeline & Document Visual Hierarchy**
   * *Solution*: Designed a custom glassmorphism visual hierarchy ([frontend/src/components/Patient Pages/lifeline.jsx](frontend/src/components/Patient%20Pages/lifeline.jsx)) with distinct high-contrast alerts for life-threatening allergies, ensuring doctors and patients can quickly read critical data.

---

## 📦 Deployment & Setup Details

### Prerequisites
* **Node.js** (v18.x or higher)
* **npm** (v9.x or higher)

### Local Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/jayamisulakshi/LifeTracker.git
   cd LifeTracker
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *Backend runs on:* `http://localhost:5000`

3. **Start Frontend Web App (In a new terminal window)**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *Frontend runs on:* `http://localhost:5173`

---

## ⚠️ Anything Else Judges Should Note (Known Limitations & Setup Quirks)

* **Dual-Terminal Running**: The frontend and backend must be started in separate terminal windows.
* **Simulated OTP Verification**: When testing doctor access request flows, OTP verification is simulated in the browser UI without real SMS network integration.
* **Session Persistence**: Uploaded documents and newly added records persist in active React state and local storage during your browsing session.

---

## 🎬 Video Submission Link

* **Project Demo Video**: `[Insert Video Submission Link Here]`
