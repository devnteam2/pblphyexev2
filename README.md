# OpenPOSN (`pblphyexe`) — สอวน. ฟิสิกส์ เพื่อทุกคน

A 100% free, open-access, mobile-first web learning platform for **Thailand POSN Physics Olympiad (สอวน. ฟิสิกส์)** students, built with an academic LaTeX monograph aesthetic (**Computer Modern** + **Noto Serif Thai**, crisp KaTeX typesetting, Archival Paper light mode, and Slate Blackboard dark mode).

---

## Core Mission & Learning Design

OpenPOSN bridges standard Thai high school physics and Olympiad-level first-principles reasoning without hiding behind superficial formula shortcuts:

- **3-Level Drill-Down Navigation:** Browse chapters in the Table of Contents -> open a dedicated **Chapter Subsections Page** -> study individual lessons with illustrated POSN textbook figures, interactive visual labs, step-by-step proofs, and Olympiad problems.
- **Illustrated POSN Textbook Experience:** **36 custom vector SVG figures & graphs** (`peach`, `sky`, `mint`, `lavender` frames with mobile tap-to-zoom lightbox), blue bordered definition boxes, warm yellow Master Formula Boxes with equation numbers, and magenta `ข้อสังเกต` remark callouts modeled directly after official Thai POSN textbooks.
- **Dual Guided Proof Engine (Geometric + General Calculus):** Every chapter teaches both visual/geometric proofs and general algebraic/calculus proofs (from 1D SUVAT graphs & Adiabatic $PV^\gamma$ molecular/slope proofs to Current Elements Biot–Savart, Method of Images, and Lagrangian variations) with one-tap **"เปิดคำอธิบายทุกขั้น"** expansion.
- **3-Tier Scaffolded POSN Problems:** Every practice problem includes progressive hints (*Physical Model -> Governing Equations -> Mathematical Trick*), complete worked solutions, and self-verification MCQ checks.
- **Study Companion & Formula Sheet:** Resume next unstudied lessons, review key concepts with the `QuickReviewDeck` flashcards, bookmark derivations offline (IndexedDB / `zustand`), and browse the searchable **59-formula** quick reference modal.

---

## Tri-Track Curriculum (v2 — Illustrated Textbook Edition)

**Total Platform Coverage:** 19 Chapters • 55 Lessons • 36 Illustrated Textbook Figures & Graphs • 74 Guided Derivations (Geometric + Calculus) • 62 Scaffolded Problems • 46 Interactive Physics Labs

### Track 1: Basic Kinematics -> Pre-Camp 1 Entrance (`pre-camp-1`)
Starts from **Basic 1D Kinematics & Motion Graphs** (`pre-basic-kinematics-graphs`, Physics Meerkat & POSN style) and covers all **28 official POSN Camp 1 Entrance Exam syllabus items** + Waves/Sound with full geometric + general proofs:
- **5 Chapters • 17 Lessons** (`pre-mechanics`, `pre-fluids-thermo`, `pre-em`, `pre-optics`, `pre-waves`)

### Track 2: Camp 1 -> Camp 2 Calculus Mechanics (`camp-1-2`)
Full calculus-based Olympiad mechanics modeled after POSN Camp 1–2 curricula and Kleppner & Kolenkow (*An Introduction to Mechanics*):
- **8 Chapters • 22 Lessons** (`math-tools`, `kinematics-calculus`, `newton-constraints`, `momentum-variable-mass`, `work-energy-potentials`, `rotation-dynamics`, `non-inertial-central-force`, `shm-differential-eq`)

### Track 3: Camp 2 -> TPhO National Olympiad (`camp-2-tpho`)
Rigorous national Olympiad preparation modeled after **POSN Camp 2 Final Exams**, **TPhO (Thailand Physics Olympiad — 2568 Constitution 30:20 format)**, and the **Tonsonphysics** past exam archive, referencing **David Morin**, **Kleppner & Kolenkow**, **John Taylor**, **David Griffiths**, **Edward Purcell**, **Blundell & Blundell**, **POSN Official Textbooks**, and **Cahn & Nadgorny**:
- **6 Chapters • 16 Lessons • 26 Scaffolded TPhO Problems • 6 Dedicated TPhO Labs**
  1. Analytical Mechanics, Small Oscillations Matrix, 3D Euler Equations & Continuum (`tpho-analytical-mechanics`)
  2. Vector Electrodynamics, Method of Images, Dielectrics, Faraday, RLC & Maxwell/Poynting (`tpho-electromagnetism`)
  3. Advanced Thermodynamics, Polytropic Processes, Entropy, Clausius–Clapeyron & Statistical Mechanics (`tpho-thermodynamics-statmech`)
  4. Physical & Wave Optics: Phasors, Thin Films, Interferometers, Diffraction Gratings & Fresnel (`tpho-wave-optics`)
  5. Special Relativity, Minkowski 4-Vectors, Relativistic Collisions & Quantum Physics (`tpho-relativity-quantum`)
  6. TPhO Exam Blueprint (Tonsonphysics / 2568 Format) & Experimental Linearization / Least-Squares Lab Analysis (`tpho-experimental-exam-craft`)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4 with Archival Paper / Slate Blackboard CSS theme tokens
- **Math Rendering:** KaTeX (`katex`) with custom `AcademicMarkdown` and `FormattedMathText` components
- **State Persistence:** Zustand (`zustand`) + IndexedDB (`idb-keyval`)
- **Icons:** `lucide-react`

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run build
npm run start
```
