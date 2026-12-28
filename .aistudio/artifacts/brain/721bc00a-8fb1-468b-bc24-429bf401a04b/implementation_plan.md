# Avadhoot — Backend Developer Portfolio

A minimalist, framework-free portfolio website for Avadhoot, a Computer Engineering student focused on Backend Development, REST APIs, and database systems. Built strictly with semantic HTML5, modern CSS3, and vanilla JavaScript so it runs directly in any browser without a build pipeline while remaining effortless to edit and maintain.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The visual direction and core interaction choices below reflect your answers from clarification. Please review and confirm before implementation begins.

- **Accent Palette (Confirmed)**: Cool Steel Blue paired with a deep charcoal default dark canvas for understated, technical precision.
- **Hero Technical Visual (Confirmed)**: Interactive REST API Terminal Preview allowing visitors to inspect sample `GET` endpoints representing Avadhoot's profile, stack, and projects.
- **Theme System (Confirmed)**: Dark mode by default with an accessible Light Mode toggle that persists the user's preference locally.
- **Project Links & Resume Placeholders (Default Proposal)**: All external links (GitHub repositories, LinkedIn, `mailto:` email, and resume download) will be clearly structured and easy to replace in one place; Live Demo buttons will only appear on projects that define a valid live URL, and the resume download will link to a clean printable/downloadable placeholder asset ready to be swapped with a final PDF.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Avadhoot's engineering focus, technical stack, and three core backend/software projects through a fast, accessible single-page portfolio with an interactive API previewer, smooth section navigation, scroll-aware highlights, and dual-theme support.
- **Target Audience / Persona**: Technical recruiters, engineering hiring managers, open-source collaborators, and peers evaluating Avadhoot's backend fundamentals and code clarity.
- **Key Value**: Communicates serious software engineering discipline—clean hierarchy, zero fabricated credentials, zero visual clutter, and immediate browser-native performance with maintainable, readable code.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **First Impression (Above the Fold)**: Visitors land on an asymmetric two-column hero. The left column establishes identity (`Hello, I'm Avadhoot`), the focal headline (`Building the logic behind the web.`), a concise backend-focused summary, two action buttons (`View Projects` primary, `Contact Me` secondary), and GitHub/LinkedIn links. The right column presents the interactive REST API Terminal Preview loaded to `GET /api/v1/profile`.
2. **Interactive API Exploration**: Visitors switch between three endpoint tabs (`GET /profile`, `GET /skills`, `GET /projects`) or press the copy button to inspect formatted JSON responses reflecting Avadhoot's actual background and projects—demonstrating backend thinking directly in the hero without fabricated telemetry.
3. **Structured Discovery**: Scrolling transitions smoothly through **About**, **Technical Skills** (four clean domain categories without arbitrary percentage bars), **Projects** (three curated project cards with stack summaries and conditional links), and **Contact** (direct `mailto:` action, GitHub, and LinkedIn—no non-functional contact form).
4. **Navigation & Theme Control**: A sticky single-row top navigation bar tracks the active section via `IntersectionObserver`, offers a one-click Resume download, includes a responsive slide-down drawer on mobile screens, and lets visitors toggle between the default Dark theme and an optically balanced Light theme.
5. **Footer & Return**: A compact footer displays Avadhoot's name, a dynamically updated copyright year, GitHub/LinkedIn links, and a smooth back-to-top button.

### Visual Identity & Theme

- **Aesthetic Direction**: Refined technical minimalism inspired by modern developer tooling and editorial SaaS landing pages—relying on disciplined spacing, hairline borders, and crisp typographic contrast rather than heavy shadows, neon glows, or decorative graphics.
- **Color Palette & Mood (60-30-10 Budget)**:
  - *Dark Theme (Default)*:
    - Dominant Canvas (`--bg-canvas`): Deep charcoal near-black (`#0B0D10`) with an ultra-subtle top radial ambient shift.
    - Structural Surfaces (`--bg-surface` / `--bg-elevated`): Muted graphite (`#111419` / `#161B22`) bounded by 1px hairline borders (`#222831`).
    - Typography (`--text-primary` / `--text-secondary` / `--text-muted`): Crisp off-white (`#F1F5F9`), cool slate (`#94A3B8`), and restrained steel gray (`#64748B`).
    - Accent (`--accent` / `--accent-hover`): Cool Steel Blue (`#5B9BD5` / `#78B2E6`) used strictly on primary CTAs, active nav/endpoint states, and focus rings.
  - *Light Theme (Toggled)*:
    - Dominant Canvas (`--bg-canvas`): Clean cool paper white (`#F8FAFC`).
    - Structural Surfaces (`--bg-surface` / `--bg-elevated`): Pure white (`#FFFFFF` / `#F1F5F9`) with hairline borders (`#E2E8F0`).
    - Typography (`--text-primary` / `--text-secondary`): Deep slate (`#0F172A` / `#475569`).
    - Accent (`--accent` / `--accent-hover`): Deep Steel Blue (`#2563A8` / `#1D4F8A`) ensuring WCAG AA 4.5:1 contrast across all text and buttons.
- **Typography & Hierarchy (2+1 System)**:
  - *Display & Headings*: `Plus Jakarta Sans` (weights 600–700, tight tracking, `text-wrap: balance` to prevent orphan headline words).
  - *Body Copy*: `DM Sans` (weight 400–500, 16px base, generous 1.65 line-height, 65–72ch max measure).
  - *Code, Endpoints & Technical Metadata*: `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Component Styling & Layout**:
  - Clean 3-zone sticky top navigation bar (Wordmark — 5 single-line nav links — Theme toggle + Resume CTA) staying well under 15% viewport height on mobile.
  - Zero static rounded candy pills: technology stacks on project cards use crisp inline monospace metadata separated by `·`, and skill items inside the 2×2 Technical Skills grid use sharp architectural tags (`4px` radius, hairline borders) with consistent spacing.
  - Single-level card elevation across desktop (`1160px` max container width), tablet, and mobile breakpoints with zero horizontal overflow.

### Interactive Feedback & Motion

- Smooth CSS transitions (`150ms–200ms`, `cubic-bezier(0.16, 1, 0.3, 1)`) strictly on compositor properties (`transform`, `opacity`, `color`, `border-color`).
- Subtle scroll-reveal entrance animations powered by `IntersectionObserver` that immediately degrade to static visibility when `prefers-reduced-motion: reduce` is enabled.
- Accessible focus-visible outlines and full keyboard navigation across navigation links, mobile drawer, terminal endpoint tabs, and theme switch.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Zero-Build Pure Web Standards Architecture**
  - *Chosen Approach*: Author standalone HTML5, CSS3 custom properties, and vanilla ES6+ JavaScript with zero framework, CSS preprocessor, or bundler dependencies.
  - *Why*: Guarantees the portfolio opens directly in any browser from disk or static hosting, loads instantaneously, and remains straightforward for Avadhoot to edit later.
  - *Alternatives Considered*: Using React or Tailwind CSS, which violates the strict zero-framework requirement and adds unnecessary build tooling for a personal portfolio.

- **Decision 2: Centralized Editable Content Configuration**
  - *Chosen Approach*: Keep semantic HTML clean and human-readable for core copy, while centralizing dynamic items (interactive API terminal payloads, placeholder link references, and conditional Live Demo visibility rules) in clearly labeled configuration objects at the top of the script.
  - *Why*: Makes updating GitHub URLs, email addresses, or adding a live project link a quick one-line edit while keeping the page 100% readable and SEO-friendly even before JavaScript executes.
  - *Alternatives Considered*: Rendering the entire DOM via JavaScript templates, which hurts initial paint performance and SEO readability.

- **Decision 3: Honest, Grounded Interactive Terminal Preview**
  - *Chosen Approach*: Present an interactive endpoint switcher (`GET /api/v1/profile`, `GET /api/v1/skills`, `GET /api/v1/projects`) that displays structured JSON built strictly from Avadhoot's real profile and project data, plus a working "Copy JSON" action.
  - *Why*: Visually communicates backend engineering craft without inventing fake uptime metrics, server latencies, or unverified achievements.
  - *Alternatives Considered*: A static decorative code screenshot or generic stock illustration, which feels impersonal and less engaging for technical visitors.

- **Decision 4: CSS Custom Properties for Dual-Theme Switching**
  - *Chosen Approach*: Define all surface, text, border, and accent tokens via semantic CSS variables on `:root` (default dark) and `[data-theme="light"]`, toggled via vanilla JS and persisted in `localStorage`.
  - *Why*: Prevents contrast mismatches across components, eliminates `!important` overrides, and applies theme changes atomically without layout flicker.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         Browser Runtime                              │
│  (Zero-Build Standalone HTML5 + CSS3 Variables + Vanilla JS)         │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐      ┌─────────────────┐     ┌──────────────────────┐
│ Theme Manager │      │ Navigation &    │     │ Interactive Terminal │
│ (localStorage │      │ Scroll Observer │     │ & UI Controllers     │
│  + data-theme)│      │ (Active links + │     │ (Endpoint tabs,      │
│               │      │  Reveal motion) │     │  JSON copy, Year)    │
└───────┬───────┘      └────────┬────────┘     └──────────┬───────────┘
        │                       │                         │
        └───────────────────────┼─────────────────────────┘
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        Semantic Page Layout                          │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ Sticky Header (Brand │ 5 Section Links │ Theme Toggle + Resume)│  │
│  └────────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────┬─────────────────────────────────┐  │
│  │ Hero Identity & CTAs         │ Interactive REST API Terminal   │  │
│  │ (Intro, Headline, Actions,   │ (GET /profile | /skills |       │  │
│  │  GitHub & LinkedIn)          │  /projects + Copy JSON)         │  │
│  └──────────────────────────────┴─────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ About Section (Concise Engineering Focus & Learning Goals)     │  │
│  ├────────────────────────────────────────────────────────────────┤  │
│  │ Technical Skills (2×2 Grid: Languages, Backend, DBs, Tools)    │  │
│  ├────────────────────────────────────────────────────────────────┤  │
│  │ Projects Showcase (3-Column Responsive Grid + Conditional CTA) │  │
│  ├────────────────────────────────────────────────────────────────┤  │
│  │ Contact Section (Direct mailto: Link, GitHub, LinkedIn)        │  │
│  ├────────────────────────────────────────────────────────────────┤  │
│  │ Footer (Name, Dynamic Year, Social Links, Back-to-Top Action)  │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Theme State**: Single string (`"dark"` | `"light"`) stored in `localStorage` under a namespaced key, applied as `data-theme` on `document.documentElement` (defaulting to `"dark"` on first visit).
- **Navigation State**: Boolean `isMobileMenuOpen` controlling the collapsible mobile drawer, ARIA attributes (`aria-expanded`, `aria-hidden`), and Escape-key dismissal; string `activeSectionId` updated automatically as sections cross the viewport threshold.
- **Terminal Preview State**: String `activeEndpoint` (`"profile"` | `"skills"` | `"projects"`) mapped to an editable static payload dictionary containing strictly Avadhoot's provided details, plus transient clipboard copy feedback state.
- **Project Metadata & Link Guard**: Each project item maintains its repository URL and an optional live demo URL; live demo controls are only rendered/shown when a valid non-empty HTTP(S) URL is present.

### Interactive Component & State Mapping

- **Theme Toggle Button**: Click toggles `data-theme` between `"dark"` and `"light"`, updates icon/ARIA label, and persists choice to `localStorage`.
- **Sticky Header & Mobile Menu Button**: Scroll listener toggles a subtle translucent backdrop and hairline border once scroll exceeds `16px`; mobile toggle opens/closes the drawer, locks/releases focus cleanly, and closes automatically when any section link is selected or `Escape` is pressed.
- **Scroll Spy & Reveal Observer**: Two lightweight `IntersectionObserver` instances track the active section for nav link highlighting and add `.is-visible` to sections entering the viewport (bypassed immediately if `prefers-reduced-motion` is active).
- **Hero API Terminal Tabs & Copy Button**: Clicking or using arrow keys across endpoint tabs swaps the formatted, syntax-highlighted JSON output and endpoint URI with accessible `aria-selected` tab semantics; clicking "Copy" copies raw JSON via the Clipboard API (with a clean fallback) and shows brief `"Copied"` button confirmation.
- **Back-to-Top Button & Dynamic Year**: Footer script injects `new Date().getFullYear()` on load; clicking Back-to-Top smoothly scrolls to the document top (or jumps instantly under reduced motion) and restores keyboard focus safely.
