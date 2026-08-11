# LIFETRACK — MASTER PROJECT CONTEXT & DEVELOPMENT PROMPT

This document serves as the **single source of truth** for the **LifeTrack** project. All software development, architecture, security models, UI/UX decisions, content, and feature additions must strictly adhere to the guidelines defined herein.

---

# 1. PROJECT IDENTITY

## Project Name
**LifeTrack**

## Domain
**Healthcare / Digital Health**

## Project Type
LifeTrack is a **Lifelong Digital Health Record System** designed for the Sri Lankan healthcare ecosystem.
It provides a secure digital health profile for a person from birth throughout their lifetime, extending Sri Lanka's existing Child Health Development Record (baby card) into a continuous digital health history (childhood, adult, elderly).

---

# 2. CORE IDEA
> **One person → One lifelong digital health profile → Complete health history throughout life.**

The system connects:
- Childhood health & growth records
- Vaccination records
- Medical conditions & allergies
- Current & past medications
- Laboratory results & medical scans (X-Ray, MRI, Ultrasound)
- Prescriptions & discharge summaries
- Referral letters & family medical history
- Emergency medical information (QR-based)

---

# 3. PROBLEMS SOLVED
1. **Lost/Damaged Medical Records**: Solved via a centralized digital document vault.
2. **Fragmented Longitudinal History**: Solved via a chronological medical timeline across clinics and hospitals.
3. **Unstructured Family Health History**: Solved via structured family health mapping.
4. **Disconnection Between Childhood & Adult Records**: Solved by bridging childhood baby cards to adult health profiles.
5. **Emergency Situations**: Solved via a secure QR-based Emergency Access Card exposing selected critical data (blood group, allergies, conditions, medications).

---

# 4. MAIN GOAL
> **To create a secure, unified, lifelong digital health record that allows patients to maintain their health history from birth throughout their lifetime and allows authorized healthcare professionals to access relevant information with patient consent.**

---

# 5. TARGET USERS & ROLES

### 5.1 Patients (Primary Users)
Manage profiles, view health timeline, upload documents, view prescriptions/labs, manage allergies/medications, control doctor access permissions, generate emergency QR codes, and review access history.

### 5.2 Guardians / Caregivers
Manage health information for dependents (children, elderly, or family members requiring assistance).

### 5.3 Healthcare Providers (Doctors, Nurses, Specialists)
Access authorized patient profiles, view timelines/allergies/medications, add consultation records, and upload reports via time-limited, patient-authorized access (OTP / QR code).

### 5.4 Administrators / Public Health Authorities
Manage platform operations, verify healthcare providers, monitor access & audit logs, view anonymized public health aggregate analytics (e.g. vaccination trends, disease surveillance).

---

# 6. CORE SYSTEM MODULES
1. **Authentication & Account Management**: Auth, OAuth 2.0, JWT, role-based authorization, OTP/QR access verification.
2. **Patient Profile & Emergency Card**: Personal health ID, blood group, allergies, conditions, emergency contacts, QR access.
3. **Lifelong Medical Timeline**: Chronological event stream of visits, diagnoses, vaccinations, lab tests, and procedures.
4. **Secure Document Vault**: Categorized digital storage for lab reports, scans, prescriptions, discharge summaries.
5. **Family Health History**: Structured family health mapping to identify hereditary risk patterns.
6. **Consent & Doctor Access Control**: Patient-controlled temporary access, expiration management, permission revocation, audit logs.
7. **Reminders & Notifications**: Automated push/SMS alerts for vaccinations, medication refills, screenings, and follow-ups.
8. **Clinical & Admin Portals**: Dedicated dashboards for healthcare providers and system administrators.

---

# 7. TECHNICAL ARCHITECTURE

- **Frontend**: React (Web), Flutter (Mobile)
- **Backend**: Django REST Framework (Python)
- **Database**: MySQL
- **Cloud Storage**: AWS S3 / Firebase Storage
- **Authentication**: OAuth 2.0 + JWT
- **Notifications**: Firebase Cloud Messaging (FCM)
- **QR Generation**: Python QR Code library
- **Deployment**: AWS EC2 + Docker + GitHub Actions
- **Analytics**: Power BI / Anonymized aggregate dashboards
- **Compliance**: Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022 & GDPR principles.

---

# 8. MVP IMPLEMENTATION PRIORITIES
1. Priority 1: Authentication and Roles
2. Priority 2: Patient Profile & Emergency Summary
3. Priority 3: Structured Health Records (Allergies, Conditions, Medications)
4. Priority 4: Lifelong Medical Timeline
5. Priority 5: Document Vault
6. Priority 6: Doctor Access & Consent Management
7. Priority 7: Emergency QR Access
8. Priority 8: Family Health History
9. Priority 9: Reminders & Notifications
10. Priority 10: Admin & Public Health Analytics

---

# 9. DEVELOPMENT & CONTENT GUIDELINES
- **Patient-Centric Consent**: Patients own and control access to their health records. Doctors have zero automatic access without explicit authorization.
- **Healthcare UX**: Design for trust, clarity, safety, and simplicity. Critical health alerts (allergies, emergency info) must have strong visual hierarchy.
- **Responsible Content**: Avoid exaggerated marketing claims ("100% error-free", "world's first"). Use clear, human-friendly language.
- **No Unrequested Scopes**: Do not turn LifeTrack into a generic fitness app, symptom checker, automated diagnostic tool, or generic e-commerce portal.
