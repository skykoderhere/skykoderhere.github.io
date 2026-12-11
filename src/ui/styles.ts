/**
 * skye | Raw Swiss / Developer Neo-Brutalist Stylesheet
 * Palette:
 *   Canvas:  #0A0A0A (Matte Pitch Black)
 *   Surface: #111111 (Subtle Ledger Lift)
 *   Ink:     #F4F4F0 (Crisp Off-White)
 *   Muted:   #9A9A94 (Technical Neutral, >6.5:1 AA on #0A0A0A)
 *   Border:  #262626 (1px Architectural Grid Hairlines)
 *   Accent:  #00FF66 (Terminal Green — strictly live dots & hover/focus states)
 * Geometry: 0px sharp corners, 1px structural borders, zero drop shadows.
 */

export const GLOBAL_STYLES = `
:root {
    --bg: #0A0A0A;
    --surface: #111111;
    --ink: #F4F4F0;
    --ink-muted: #9A9A94;
    --ink-dim: #73736D;
    --border: #262626;
    --border-strong: #F4F4F0;
    --accent: #00FF66;

    --font-sans: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

    --header-h: 48px;
    --ease-snap: cubic-bezier(0.16, 1, 0.3, 1);
}

*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(var(--header-h) + 12px);
    font-family: var(--font-sans);
    background-color: var(--bg);
    color: var(--ink);
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    width: 100%;
    overflow-x: clip;
}

body {
    width: 100%;
    min-height: 100vh;
    min-height: 100dvh;
    background-color: var(--bg);
    color: var(--ink);
    font-size: 15px;
    line-height: 1.55;
    overflow-x: clip;
    -webkit-tap-highlight-color: transparent;
}

a {
    color: inherit;
    text-decoration: none;
}

button {
    font-family: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
}

img {
    display: block;
    max-width: 100%;
}

::selection {
    background-color: var(--accent);
    color: var(--bg);
}

:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

/* ==========================================================================
   Compact 48px Sticky Top Bar
   ========================================================================== */
.site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    width: 100%;
    height: var(--header-h);
    background-color: rgba(10, 10, 10, 0.94);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
}

.site-header-inner {
    width: 100%;
    max-width: 960px;
    height: 100%;
    margin-inline: auto;
    padding-inline: 24px;
    border-inline: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.brand-mark {
    font-family: var(--font-sans);
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: var(--ink);
    white-space: nowrap;
    flex-shrink: 0;
    line-height: 1;
    transition: color 0.14s ease;
}

.brand-mark:hover {
    color: var(--accent);
}

.header-right {
    display: flex;
    align-items: center;
    gap: 16px;
    min-width: 0;
}

.site-nav {
    display: flex;
    align-items: center;
    gap: 16px;
}

.site-nav-link {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--ink-muted);
    white-space: nowrap;
    flex-shrink: 0;
    padding: 6px 0;
    transition: color 0.14s ease;
}

.site-nav-link:hover {
    color: var(--accent);
}

.header-divider {
    width: 1px;
    height: 14px;
    background-color: var(--border);
    flex-shrink: 0;
}

.header-handle-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
    flex-shrink: 0;
    padding: 6px 0;
    transition: color 0.14s ease;
}

.header-handle-link:hover {
    color: var(--accent);
}

/* ==========================================================================
   Unified Editorial Ledger Container (max-width: 960px)
   ========================================================================== */
.ledger-shell {
    width: 100%;
    padding-bottom: 48px;
}

.ledger-frame {
    width: 100%;
    max-width: 960px;
    margin-inline: auto;
    border-inline: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background-color: var(--bg);
}

.ledger-section {
    border-bottom: 1px solid var(--border);
}

.ledger-section:last-child {
    border-bottom: none;
}

/* Shared Section Header Bar */
.section-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 24px;
    border-bottom: 1px solid var(--border);
    background-color: var(--surface);
}

.section-label {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--ink);
}

.section-index {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
    color: var(--ink-muted);
}

.section-bar-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--ink-muted);
    white-space: nowrap;
    transition: color 0.14s ease;
}

.section-bar-link:hover {
    color: var(--accent);
}

/* Live Blinking Status Dot (strictly for live status indicators) */
.live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--accent);
    flex-shrink: 0;
    animation: live-blink 1.8s ease-in-out infinite;
}

.live-dot-sm {
    width: 6px;
    height: 6px;
}

.live-dot[data-state='paused'],
.live-dot[data-state='offline'] {
    background-color: var(--ink-dim);
    animation: none;
}

@keyframes live-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.28; }
}

/* Compact Rectangular Buttons (0px corners, 1px borders, zero drop shadow) */
.btn-rect {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 38px;
    padding: 8px 16px;
    border: 1px solid var(--border);
    border-radius: 0;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    white-space: nowrap;
    flex-shrink: 0;
    transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

.btn-rect-solid {
    background-color: var(--ink);
    border-color: var(--ink);
    color: var(--bg);
}

.btn-rect-solid:hover {
    background-color: var(--accent);
    border-color: var(--accent);
    color: var(--bg);
}

.btn-rect-outline {
    background-color: transparent;
    border-color: var(--border);
    color: var(--ink);
}

.btn-rect-outline:hover {
    border-color: var(--accent);
    color: var(--accent);
}

/* ==========================================================================
   1. Hero Section
   ========================================================================== */
.hero-status-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    padding: 10px 24px;
    border-bottom: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.05em;
}

.live-status-inline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    color: var(--ink);
}

.hero-role-inline {
    color: var(--ink-muted);
}

.hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 28px;
    padding: 32px 24px;
}

.hero-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.hero-name {
    font-family: var(--font-sans);
    font-size: clamp(2.15rem, 4.8vw, 3.3rem);
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 0.98;
    color: var(--ink);
    text-wrap: balance;
}

.hero-subtitle {
    font-family: var(--font-mono);
    font-size: 0.84rem;
    font-weight: 500;
    color: var(--ink-muted);
}

.hero-bio {
    font-size: 0.96rem;
    line-height: 1.58;
    color: #D4D4CE;
    max-width: 58ch;
    margin-top: 2px;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 10px;
}

.hero-avatar-col {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    flex-shrink: 0;
}

.avatar-slot {
    width: 112px;
    height: 112px;
    border: 1px solid var(--border);
    background-color: var(--surface);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

.avatar-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(15%) contrast(1.06);
}

.avatar-photo[hidden] {
    display: none;
}

.avatar-monogram {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--ink);
}

.avatar-monogram[hidden] {
    display: none;
}

.avatar-caption {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: var(--ink-muted);
}

/* ==========================================================================
   2. Horizontal Live Telemetry Split Bar (Spotify + GitHub)
   ========================================================================== */
.telemetry-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-bottom: 1px solid var(--border);
    background-color: var(--border);
    gap: 1px;
}

.telemetry-strip {
    background-color: var(--bg);
    padding: 16px 24px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
}

.strip-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.strip-label-group {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
}

.strip-kicker {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--ink-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.strip-action-btn {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: var(--ink-muted);
    padding: 3px 7px;
    border: 1px solid var(--border);
    white-space: nowrap;
    flex-shrink: 0;
    transition: border-color 0.14s ease, color 0.14s ease;
}

.strip-action-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
}

.strip-action-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

/* Spotify Strip Internals */
.spotify-track-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-width: 0;
}

.spotify-meta {
    display: flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.spotify-title {
    font-family: var(--font-sans);
    font-size: 0.98rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--ink);
}

.spotify-sep {
    color: var(--ink-dim);
    font-family: var(--font-mono);
    font-size: 0.78rem;
}

.spotify-artist {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--ink-muted);
    overflow: hidden;
    text-overflow: ellipsis;
}

.spotify-eq {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 16px;
    flex-shrink: 0;
}

.spotify-eq-bar {
    width: 2.5px;
    height: 100%;
    background-color: var(--accent);
    transform-origin: bottom center;
    transform: scaleY(0.28);
}

.spotify-eq.is-playing .spotify-eq-bar {
    animation: eq-meter 0.85s ease-in-out infinite alternate;
    animation-delay: var(--bar-delay);
}

@keyframes eq-meter {
    0% { transform: scaleY(0.2); }
    55% { transform: scaleY(1); }
    100% { transform: scaleY(0.45); }
}

.spotify-progress-row {
    display: flex;
    align-items: center;
    gap: 12px;
}

.spotify-progress-rail {
    flex: 1;
    height: 4px;
    background-color: var(--border);
    cursor: pointer;
    position: relative;
}

.spotify-progress-fill {
    height: 100%;
    width: 47%;
    background-color: var(--accent);
    transition: width 0.25s linear;
}

.spotify-clocks {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-variant-numeric: tabular-nums;
    color: var(--ink-muted);
    flex-shrink: 0;
}

/* GitHub Strip Internals */
.gh-strip-controls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}

.gh-status-label {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: var(--accent);
}

.gh-status-label[data-state='offline'],
.gh-status-label[data-state='loading'] {
    color: var(--ink-muted);
}

.gh-inline-stats {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-variant-numeric: tabular-nums;
    color: var(--ink-muted);
}

.gh-stat-item strong {
    font-weight: 700;
    color: var(--ink);
}

.gh-stat-sep {
    color: var(--ink-dim);
}

.gh-latest-inline {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-variant-numeric: tabular-nums;
    min-width: 0;
    color: var(--ink-muted);
    transition: color 0.14s ease;
}

.gh-latest-inline:hover {
    color: var(--accent);
}

.gh-latest-inline:hover .gh-latest-name,
.gh-latest-inline:hover .gh-latest-arrow {
    color: var(--accent);
}

.gh-latest-prefix {
    color: var(--ink-dim);
    flex-shrink: 0;
}

.gh-latest-name {
    color: var(--ink);
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.14s ease;
}

.gh-latest-meta {
    color: var(--ink-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.gh-latest-arrow {
    color: var(--ink-muted);
    margin-left: auto;
    flex-shrink: 0;
    transition: color 0.14s ease;
}

/* ==========================================================================
   3. Contribution Snake Visualization (Minimal Chart Only)
   ========================================================================== */
.snake-section {
    padding: 12px 24px 20px;
    background-color: var(--bg);
}

.snake-stage {
    position: relative;
    width: 100%;
}

.snake-viewport {
    width: 100%;
    aspect-ratio: 880 / 192;
    display: flex;
    align-items: center;
    justify-content: center;
}

.snake-img {
    width: 100%;
    height: auto;
    display: block;
}

.snake-stage[data-state='error'] .snake-viewport {
    display: none;
}

.snake-fallback {
    min-height: 96px;
    padding: 16px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 10px;
}

.snake-fallback[hidden] {
    display: none;
}

.snake-fallback-title {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--ink-muted);
}

/* ==========================================================================
   4. Technical Stack (Specification Table / Matrix)
   ========================================================================== */
.spec-table {
    display: flex;
    flex-direction: column;
}

.spec-row {
    display: grid;
    grid-template-columns: 168px minmax(0, 1fr);
    align-items: center;
    border-bottom: 1px solid var(--border);
}

.spec-row:last-child {
    border-bottom: none;
}

.spec-key {
    padding: 14px 24px;
    height: 100%;
    display: flex;
    align-items: center;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--ink-muted);
    border-right: 1px solid var(--border);
}

.spec-values {
    padding: 12px 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.spec-tag {
    display: inline-flex;
    align-items: center;
    padding: 4px 9px;
    border: 1px solid var(--border);
    border-radius: 0;
    background-color: var(--bg);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--ink);
    white-space: nowrap;
    transition: border-color 0.14s ease, color 0.14s ease;
}

.spec-tag:hover {
    border-color: var(--accent);
    color: var(--accent);
}

/* ==========================================================================
   5. Selected Projects (2x2 Architectural Grid)
   ========================================================================== */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background-color: var(--border);
}

.project-cell {
    background-color: var(--bg);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 22px;
    min-width: 0;
    transition: background-color 0.14s ease;
}

.project-cell:hover {
    background-color: var(--surface);
}

.project-cell-body {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.project-meta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 12px;
    font-family: var(--font-mono);
    font-size: 0.68rem;
}

.project-category {
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--ink);
}

.project-stack-line {
    color: var(--ink-muted);
}

.project-title {
    font-family: var(--font-sans);
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: var(--ink);
}

.project-desc {
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--ink-muted);
    max-width: 48ch;
}

.project-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 18px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
}

.proj-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--ink-muted);
    white-space: nowrap;
    transition: color 0.14s ease;
}

.proj-link-primary {
    color: var(--ink);
}

.proj-link:hover {
    color: var(--accent);
}

/* ==========================================================================
   6. Pawjects Organisation Callout Strip
   ========================================================================== */
.pawjects-strip {
    padding: 20px 24px;
    background-color: var(--surface);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 24px;
}

.pawjects-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.pawjects-heading {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--ink);
}

.pawjects-desc {
    font-size: 0.88rem;
    line-height: 1.5;
    color: var(--ink-muted);
    max-width: 56ch;
}

.pawjects-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}

/* ==========================================================================
   7. Contact & Architectural Index Grid (3-Col Desktop -> 2-Col -> 1-Col)
   ========================================================================== */
.contact-index-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    background-color: var(--border);
}

.index-cell {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 13px 18px;
    min-height: 54px;
    min-width: 0;
    background-color: var(--bg);
    transition: background-color 0.14s ease;
}

a.index-cell:hover {
    background-color: var(--surface);
}

a.index-cell:hover .index-cell-name,
a.index-cell:hover .index-cell-arrow {
    color: var(--accent);
}

.index-cell-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.index-cell-name {
    font-family: var(--font-sans);
    font-size: 0.88rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.14s ease;
}

.index-cell-detail {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--ink-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.index-cell-arrow {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--ink-dim);
    flex-shrink: 0;
    transition: color 0.14s ease;
}

.index-cell-motto {
    background-color: var(--surface);
}

.index-motto-mark {
    font-size: 0.55rem;
    color: var(--accent);
    flex-shrink: 0;
}

.ledger-footer {
    padding: 14px 24px;
    border-top: 1px solid var(--border);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--ink-muted);
}

/* ==========================================================================
   Responsive Breakpoints (Razor-Sharp Tablet & Android Mobile Collapse)
   ========================================================================== */
@media (max-width: 960px) {
    .site-header-inner,
    .ledger-frame {
        border-inline: none;
    }

    .ledger-shell {
        padding-bottom: 0;
    }
}

@media (max-width: 780px) {
    .telemetry-split {
        grid-template-columns: 1fr;
    }

    .projects-grid {
        grid-template-columns: 1fr;
    }

    .contact-index-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .spec-row {
        grid-template-columns: 1fr;
    }

    .spec-key {
        border-right: none;
        border-bottom: 1px solid var(--border);
        padding: 10px 20px;
        background-color: var(--surface);
    }

    .spec-values {
        padding: 12px 20px;
    }
}

@media (max-width: 600px) {
    .site-header-inner {
        padding-inline: 16px;
        gap: 10px;
    }

    .site-nav {
        gap: 10px;
    }

    .site-nav-link {
        font-size: 0.68rem;
    }

    .header-divider,
    .header-handle-link {
        display: none;
    }

    .hero-status-bar,
    .section-bar,
    .pawjects-strip,
    .ledger-footer {
        padding-inline: 16px;
    }

    .hero-grid {
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 24px 16px;
    }

    .hero-avatar-col {
        flex-direction: row;
        align-items: center;
        order: -1;
    }

    .avatar-slot {
        width: 64px;
        height: 64px;
    }

    .telemetry-strip {
        padding: 14px 16px;
    }

    .snake-section {
        padding: 10px 14px 16px;
    }

    .spec-key,
    .spec-values {
        padding-inline: 16px;
    }

    .project-cell {
        padding: 20px 16px;
    }

    .contact-index-grid {
        grid-template-columns: 1fr;
    }

    .index-cell {
        padding: 13px 16px;
    }
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    .live-dot,
    .spotify-eq.is-playing .spotify-eq-bar {
        animation: none;
    }

    *, *::before, *::after {
        transition-duration: 0.01ms !important;
    }
}
`;

export function injectStyles(): void {
  const existing = document.getElementById('skye-app-styles');
  if (existing) {
    existing.textContent = GLOBAL_STYLES;
    return;
  }

  const styleElement = document.createElement('style');
  styleElement.id = 'skye-app-styles';
  styleElement.textContent = GLOBAL_STYLES;
  document.head.appendChild(styleElement);
}
