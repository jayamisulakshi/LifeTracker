# LifeTrack — Lifelong Digital Health Record System

> **One person → One lifelong digital health profile → Complete health history throughout life.**

[![Sri Lanka Digital Health](https://img.shields.io/badge/Domain-Healthcare%20%2F%20Digital%20Health-0F6292.svg)](https://github.com/jayamisulakshi/LifeTracker)
[![PDPA & GDPR Compliant](https://img.shields.io/badge/Privacy-PDPA%20%26%20GDPR%20Compliant-00A896.svg)](https://github.com/jayamisulakshi/LifeTracker)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📌 Overview

**LifeTrack** is a patient-centered **Lifelong Digital Health Record System** designed for the Sri Lankan healthcare ecosystem. 

It extends the concept of Sri Lanka's existing Child Health Development Record (*baby card*) into a continuous digital health record that carries a patient's medical history seamlessly from birth, through adulthood, into elderly care.

By replacing scattered paper prescriptions, lost lab reports, and damaged physical records with an end-to-end encrypted profile, LifeTrack empowers patients to own their health data and allows authorized doctors to deliver higher quality, informed healthcare.

---

## 🚀 Key Features

* 🛡️ **Lifelong Health Profile**: Issued via National Health ID or NIC, unifying baby growth cards, immunization records, adult illnesses, and chronic condition history.
* 📂 **Secure Document Vault**: Encrypted cloud storage for lab reports, radiology scans (X-Ray, MRI, Ultrasound), prescriptions, and hospital discharge summaries.
* 🩺 **Consent-Based Doctor Access**: Patients control who views their records. Access is time-limited and granted securely via OTP or QR code verification with audit logs.
* ⚡ **24/7 Emergency Access Card**: QR-enabled emergency card readable by first responders without a password or consciousness—exposing only user-authorized critical data (*blood type, allergies, conditions, emergency contacts*).
* 👨‍👩‍👧‍👦 **Family Health Map**: Structured tracking of family medical history to identify hereditary health risk patterns (*diabetes, hypertension, cardiac disease*).
* 🔔 **Reminders & Alerts**: Automated notifications for vaccination schedules, medication refills, health screenings, and follow-up clinic appointments.

---

## 👥 Target Users & Roles

| Role | Responsibilities & Capabilities |
| :--- | :--- |
| **Patients** | View medical timeline, upload documents, manage allergies/medications, control doctor access, access Emergency QR. |
| **Guardians** | Manage medical records for children, elderly dependents, and family members requiring assistance. |
| **Healthcare Providers** | Search authorized patients, view medical timelines, add consultation notes, and upload diagnostic reports. |
| **Administrators** | Manage platform users, verify healthcare providers, inspect access audit logs, and monitor aggregate public-health trends. |

---

## 🛠 Tech Stack & Architecture

### **Frontend**
- **Web App**: React (Vite) + Modern Glassmorphic CSS Design
- **Mobile App**: Flutter

### **Backend & Storage**
- **API Backend**: Django REST Framework (Python)
- **Database**: MySQL
- **Cloud Storage**: AWS S3 / Firebase Storage
- **Auth & Security**: OAuth 2.0 + JWT, PDPA No. 9 of 2022 & GDPR principles

### **Deployment & Infrastructure**
- **Deployment**: AWS EC2 + Docker + GitHub Actions
- **Analytics**: Power BI / Anonymized aggregate dashboards

---

## 📁 Repository Structure

```text
LifeTracker/
├── PROJECT_CONTEXT.md    # Master source-of-truth project specification
├── README.md             # Project overview and setup instructions
├── .agents/              # Workspace behavioral rules (AGENTS.md)
└── frontend/             # React (Vite) web application source code
    ├── src/
    │   ├── assets/       # Branding logos, medical icons, artwork
    │   ├── components/   # Landing, Navbar, Dashboard, Vault, Emergency pages
    │   └── styles/       # Modular stylesheet system (landing.css, navbar.css)
    ├── package.json
    └── vite.config.js
```

---

## 💻 Getting Started Locally

### **Prerequisites**
- Node.js (v18+ recommended)
- npm or yarn

### **Run Web Frontend**
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## 🔒 Security & Privacy Notice

LifeTrack is built on strict **patient data ownership**. Healthcare providers do not automatically have access to any patient's health profile. All record sharing requires explicit, time-limited patient consent, and every access request is recorded in an indelible access log. Emergency QR cards exclusively reveal user-designated emergency information.

---

## 📜 Project Documentation

For exhaustive architecture details, domain specifications, and security policies, refer to **[PROJECT_CONTEXT.md](file:///d:/Programming/Github/LifeTracker/PROJECT_CONTEXT.md)**.
