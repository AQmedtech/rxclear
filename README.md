# RxClear — Accessible Hospital Discharge & Medication Companion

> **Built for Hack4Service: AccessHack 2026**
> *Turning dense, jargon-heavy hospital discharge notes and prescriptions into calm, multi-sensory, WCAG AAA accessible care plans — 100% privately inside the browser.*

---

## The Clinical Problem
As a 5th-year (500L) clinical medical student, I repeatedly watched the same preventable crisis play out at hospital discharge: patients receive walls of tiny-print medical shorthand (*"Metformin 500mg PO BID PC, Lisinopril 10mg PO QAM, watch for orthostatic hypotension, RTC f/u 2 wks"*).

Research shows **40–80% of medical information given at discharge is forgotten immediately**, and nearly half of what is remembered is incorrect. For patients living with **low vision, dyslexia, ADHD, cognitive fatigue, aging, or limited health literacy**, inaccessible discharge paperwork directly causes medication errors, anxiety, and preventable emergency room readmissions.

## How RxClear Solves It
RxClear transforms clinical discharge summaries and prescriptions into an adaptive, patient-controlled workspace:

1. **4 One-Click Accessibility Profiles (User Autonomy):**
   - **Standard Accessible** — Calm, high-legibility clinical palette using *Atkinson Hyperlegible* typography.
   - **Low-Vision Mode (WCAG AAA)** — Ultra-high-contrast dark palette, bold borders, and automatic large print.
   - **Dyslexia-Friendly Mode** — Warm cream background, wide letter & word spacing, generous line height, and an interactive **movable reading ruler**.
   - **ADHD Focus Mode** — Removes visual distractions and walks the user through **1 step at a time**.
2. **Cognitive Load & Reading Simplicity Slider:**
   - Smoothly toggle between **Level 1 (Original Clinical Note)**, **Level 2 (Plain Language)**, and **Level 3 (Ultra-Simple Step-by-Step)**.
3. **On-Device Clinical Sig & Jargon Decoder (100% Private):**
   - Automatically detects and translates 70+ medical abbreviations (`PO`, `BID`, `TID`, `QHS`, `PRN`, `AC/PC`, `INH`, `SOB`, `HTN`, `DM2`, `HFrEF`, etc.) from either the **4 built-in clinical cases** (Internal Medicine, Pediatrics, Surgery, Cardiology) or **any custom pasted note**.
   - Zero servers, zero tracking, zero external API uploads — sensitive health text never leaves the patient's device.
4. **Visual Daily Medication Timeline:**
   - Converts prescriptions into Morning / Afternoon / Evening / Bedtime / As-Needed cards with pill/inhaler visuals, meal/safety badges, interactive checkboxes, and daily progress tracking.
5. **Colorblind-Safe Red-Flag Triage:**
   - Separates *"Go to Emergency Now"* from *"Call Your Clinic"* using **distinct geometric shapes (octagon vs. triangle) + text + icons + voice read-aloud** — never relying on color alone.
6. **Clinical "Teach-Back" Comprehension Check:**
   - Implements the real-world clinical **Teach-Back Method** as a gentle, audio-supported 3-question confidence check so patients verify their own understanding without shame.
7. **Voice Read-Aloud, Voice Dictation & Family Caregiver Share:**
   - Adjustable-speed browser Speech Synthesis (`0.8x`, `1x`, `1.2x`) on every section, **Voice-to-Text Dictation** for hands-free prescription entry, **one-click "Copy for Caregiver" (WhatsApp/SMS)** export, expandable **"What If I Miss a Dose?"** clinical safety guidance on every medication card, global keyboard shortcuts (`1`–`4`, `C`, `P`, `?`), and a clean **1-Page Printable Care Card**.

---

## UN Sustainable Development Goals (SDGs) Alignment
- **SDG 3 (Good Health and Well-being):** Directly prevents medication errors and hospital readmissions through accessible discharge education and red-flag awareness.
- **SDG 4 (Quality Education):** Expands health literacy by decoding medical jargon into plain language and reinforcing understanding via the Teach-Back method.
- **SDG 10 (Reduced Inequalities):** Ensures patients with visual, cognitive, neurodivergent, or literacy barriers receive the same clarity and autonomy over their care as anyone else.

---

## Accessibility Statement (WCAG 2.1 AAA Focus)
- Full keyboard-only operability including WAI-ARIA `tablist` Arrow-Key navigation and skip-to-content link.
- Polite `aria-live="polite"` status announcements for profile switches, reading level updates, medication checkboxes, and Teach-Back feedback.
- Respects `prefers-reduced-motion: reduce`.
- Zero color-only indicators; all clinical warnings pair contrast with shape, icon, and audio.
- Persistent user preferences saved locally via `localStorage`.

---

## Technology Stack
- **HTML5** (Semantic landmarks & WAI-ARIA patterns)
- **CSS3** (Custom design tokens, 4 inclusive themes, responsive grid, `@media print` care card)
- **Vanilla JavaScript (ES6+)** (Modular architecture, on-device clinical sig parser, zero external runtime dependencies)
- **Web Speech API** (Client-side voice read-aloud with adjustable speed)
- **LocalStorage API** (Private, offline-capable preference & checkbox persistence)

---

## Running Locally or Deploying
RxClear requires **zero build steps** and works offline:
1. Clone or download this repository.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. To deploy publicly for free:
   - **GitHub Pages:** Push to a public GitHub repo → *Settings → Pages → Deploy from branch (`main` / root)*.
   - **Netlify / Vercel / Cloudflare Pages:** Connect your GitHub repo (no build command needed; publish directory `.`).

---

## Clinical Safety Disclaimer
RxClear is an educational and accessibility prototype built for Hack4Service: AccessHack 2026. It is designed to support understanding and does not replace professional medical advice, diagnosis, or pharmacist counseling.
