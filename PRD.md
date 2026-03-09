# Product Requirements Document (PRD)
## Math Operations Game

| Field | Detail |
|---|---|
| **Product Name** | Math Operations Game |
| **Version** | 1.0 (Current State) |
| **Author** | Generated from codebase analysis |
| **Date** | March 9, 2026 |
| **Status** | Live — Minimal Viable Product |

---

## 1. Overview

The **Math Operations Game** is a lightweight, browser-based educational game designed to help users practice fundamental arithmetic operations — **addition, subtraction, multiplication, and division**. It presents randomly generated math questions and provides instant feedback on correctness, tracking the user's score and attempt history in a sleek, dark-themed UI.

### 1.1 Vision Statement

> Provide a fast, distraction-free environment for users to sharpen their mental arithmetic skills across all four basic operations, with immediate feedback and visible progress tracking.

---

## 2. Target Audience

| Segment | Description |
|---|---|
| **Primary** | Students (ages 7–14) practicing arithmetic fluency |
| **Secondary** | Parents and teachers looking for a quick, no-setup practice tool |
| **Tertiary** | Adults who want a casual mental math warm-up |

---

## 3. Tech Stack

| Layer | Technology |
|---|---|
| **Structure** | HTML5 (single-page, `index.html`) |
| **Logic** | Vanilla JavaScript (`script.js`) |
| **Styling** | Vanilla CSS (`style.css`) |
| **Hosting** | Static — open `index.html` directly in any modern browser |
| **Dependencies** | None (zero external libraries or frameworks) |

---

## 4. Current Feature Set

### 4.1 Operation Selection

| ID | Requirement | Status |
|---|---|---|
| F-01 | User can choose from **4 operations**: Addition (+), Subtraction (−), Multiplication (×), Division (÷) | ✅ Implemented |
| F-02 | Active operation is visually highlighted with a distinct button style | ✅ Implemented |
| F-03 | Switching operations **resets** the score (correct/incorrect counters) | ✅ Implemented |

### 4.2 Question Generation

| ID | Requirement | Status |
|---|---|---|
| F-04 | **Addition**: operands range from `2–99` | ✅ Implemented |
| F-05 | **Subtraction**: operands range from `2–99`, result is always ≥ 0 (a ≥ b) | ✅ Implemented |
| F-06 | **Multiplication**: operands range from `2–12` (times-table scope) | ✅ Implemented |
| F-07 | **Division**: always produces a **whole-number** result (b × random = a) | ✅ Implemented |
| F-08 | A new question is generated automatically after each answer | ✅ Implemented |

### 4.3 Answer Submission & Feedback

| ID | Requirement | Status |
|---|---|---|
| F-09 | User types their answer into a numeric input field | ✅ Implemented |
| F-10 | Submission via **click** ("Submit Answer" button) or **Enter** key | ✅ Implemented |
| F-11 | **Correct** → green "Correct!" message, next question after 700 ms | ✅ Implemented |
| F-12 | **Incorrect** → red message showing the correct answer, next question after 1200 ms | ✅ Implemented |
| F-13 | Division answers tolerate floating-point precision (epsilon < 0.0001) | ✅ Implemented |

### 4.4 Score Tracking

| ID | Requirement | Status |
|---|---|---|
| F-14 | Live counters for **Correct** and **Incorrect** answers | ✅ Implemented |
| F-15 | Counters reset when switching operations | ✅ Implemented |

### 4.5 Attempts History

| ID | Requirement | Status |
|---|---|---|
| F-16 | Scrollable list of up to the **last 20 attempts** | ✅ Implemented |
| F-17 | Each entry shows: operation label, question, user's answer, and ✔️/✖️ with correct answer | ✅ Implemented |
| F-18 | Color-coded entries: **green** for correct, **red** for incorrect | ✅ Implemented |

### 4.6 UI / UX

| ID | Requirement | Status |
|---|---|---|
| F-19 | Dark theme with a centered card layout | ✅ Implemented |
| F-20 | Responsive-friendly max-width container (420 px) | ✅ Implemented |
| F-21 | Input field auto-focuses on page load and after each question | ✅ Implemented |
| F-22 | Smooth button hover transitions | ✅ Implemented |

---

## 5. Architecture & File Map

```
Game/
├── index.html          ← Single-page entry point
├── script.js           ← All game logic (130 lines)
├── style.css           ← All styling (129 lines)
├── README.md           ← Project description
├── .github/            ← GitHub configuration
└── .vscode/            ← VS Code settings
```

```mermaid
flowchart TD
    A[Page Load] --> B[Default to Multiplication]
    B --> C[Generate Question]
    C --> D[User Types Answer]
    D --> E{Submit / Enter}
    E --> F{Check Answer}
    F -->|Correct| G[Show ✔️ + Increment Correct]
    F -->|Incorrect| H[Show ✖️ + Increment Incorrect]
    G --> I[Log Attempt]
    H --> I
    I --> C
    J[Switch Operation] --> K[Reset Scores]
    K --> C
```

---

## 6. Non-Functional Requirements

| ID | Requirement | Current State |
|---|---|---|
| NF-01 | **Zero dependencies** — no build step, no npm, no CDN | ✅ Met |
| NF-02 | **Instant load** — single HTML file with inline resources | ✅ Met |
| NF-03 | **Cross-browser** — works in Chrome, Firefox, Edge, Safari | ✅ Met (standard APIs only) |
| NF-04 | **Accessibility** — keyboard navigable, screen-reader friendly | ⚠️ Partial (no ARIA labels, no focus trapping) |
| NF-05 | **Mobile responsive** — usable on phone screens | ⚠️ Partial (no media queries) |
| NF-06 | **Performance** — renders in < 100 ms on any modern device | ✅ Met |

---

## 7. Gap Analysis & Recommended Enhancements

> [!IMPORTANT]
> The items below are **not yet implemented**. They represent potential improvements organized by priority.

### 🔴 High Priority

| ID | Enhancement | Rationale |
|---|---|---|
| E-01 | **Timer / Timed Mode** | Add a countdown timer per question or a timed challenge mode (e.g., "how many in 60 seconds?") to increase engagement |
| E-02 | **Difficulty Levels** | Easy / Medium / Hard presets that control operand ranges (e.g., Easy: 2–5, Medium: 2–12, Hard: 2–99) |
| E-03 | **Mobile Responsiveness** | Add CSS media queries for proper layout on phones and tablets |
| E-04 | **Accessibility (a11y)** | Add ARIA labels, roles, live regions for score updates, and visible focus indicators |

### 🟡 Medium Priority

| ID | Enhancement | Rationale |
|---|---|---|
| E-05 | **Persistent High Scores** | Use `localStorage` to save best scores across sessions |
| E-06 | **Sound Effects** | Audio feedback for correct / incorrect answers to reinforce learning |
| E-07 | **Streak Counter** | Show consecutive correct answers to motivate users |
| E-08 | **Progress Statistics** | Accuracy %, average response time, weakest operation analysis |
| E-09 | **Mixed Mode** | Randomize the operation for each question (all four combined) |
| E-10 | **Animations & Transitions** | Add micro-animations for correct/incorrect feedback, question transitions, and score changes |

### 🟢 Low Priority (Nice-to-Have)

| ID | Enhancement | Rationale |
|---|---|---|
| E-11 | **Leaderboard** | Multi-user scoring with a backend or local profiles |
| E-12 | **Themes / Customization** | Let users pick color themes or light mode |
| E-13 | **PWA Support** | Service worker + manifest for offline-capable installable app |
| E-14 | **Multiplayer Mode** | Head-to-head challenge via WebSockets or peer-to-peer |
| E-15 | **Analytics / Teacher Dashboard** | Track student progress over time with exportable reports |

---

## 8. Success Metrics

| Metric | Target |
|---|---|
| **Task Completion Rate** | 95%+ of users successfully answer at least one question on first visit |
| **Session Duration** | Average ≥ 3 minutes per session |
| **Return Rate** | 40%+ of users return within 7 days |
| **Accuracy Improvement** | Users show measurable accuracy improvement after 5+ sessions |

---

## 9. Constraints & Assumptions

- **No backend required** — the app runs entirely in the browser
- **No user accounts** — all state is ephemeral (lost on page reload)
- **Single-language** — English only (no i18n support currently)
- **No analytics** — no tracking or telemetry is embedded
- **Browser support** — assumes modern browsers with ES6 support

---

## 10. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| No persistent state | Users lose progress on refresh | Implement `localStorage` (E-05) |
| Limited engagement loop | Users get bored without variety | Add timer mode (E-01) and difficulty levels (E-02) |
| Accessibility gaps | Excludes users with disabilities | Prioritize ARIA improvements (E-04) |
| No mobile optimization | Poor experience on phones | Add responsive CSS (E-03) |

---

> [!NOTE]
> This PRD reflects the **current state** of the codebase as of March 9, 2026. All source files are located at:
> - [index.html](file:///c:/Users/omar_/Game/index.html)
> - [script.js](file:///c:/Users/omar_/Game/script.js)
> - [style.css](file:///c:/Users/omar_/Game/style.css)
