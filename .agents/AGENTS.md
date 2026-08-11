# AGENTS.md — Workspace Behavioral Rules for LifeTrack

As an AI development agent working on **LifeTrack**, you must load and enforce `PROJECT_CONTEXT.md` as the primary source of truth for all coding, architecture, design, and content tasks.

## Core Directives for LifeTrack Development

1. **Source of Truth Enforcement**:
   - Always reference `PROJECT_CONTEXT.md` before making architectural, security, database, or UI decisions.
   - Do not treat user requests as isolated tasks; every feature must fit seamlessly into the LifeTrack lifelong health system definition.

2. **Domain & Identity Scope**:
   - LifeTrack is a **patient-centered lifelong digital health record system** for Sri Lanka.
   - Do not convert LifeTrack into a generic fitness tracker, hospital management software, automated symptom diagnosis bot, or e-commerce shop.

3. **Consent & Security Model**:
   - Patient consent is mandatory. Healthcare providers have zero automatic access to patient records; access must be time-limited and authorized via OTP / QR code.
   - Emergency Access QR cards must ONLY expose user-selected critical data (blood group, allergies, conditions, medications, emergency contact).

4. **UI & Content Principles**:
   - Design for trust, clarity, privacy, safety, and accessibility across all age groups.
   - Avoid misleading or exaggerated marketing claims ("100% error-free", "world's first").
   - Maintain healthcare visual hierarchy with distinct alerts for allergies and emergency data.

5. **Git Commit & Push Policy**:
   - Do NOT commit or push code automatically.
   - Only perform git commit and git push when explicitly requested by the user.

6. **Browser / Web View Verification Policy**:
   - Do NOT use browser subagent or web view testing unless explicitly requested by the user.

