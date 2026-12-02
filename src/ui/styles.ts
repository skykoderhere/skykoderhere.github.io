/**
 * skye | Hand-Crafted Neo-Brutalist Bento Grid Stylesheet
 * Palette:
 *   Canvas: #F5F4EF (warm paper off-white with subtle graph-paper lines)
 *   White:  #FFFFFF
 *   Yellow: #FACC15 (raw Signal Yellow)
 *   Blue:   #2563EB (Cobalt Blue)
 *   Lime:   #84CC16 (Acid Lime)
 *   Dark:   #141414 (Matte Charcoal)
 *   Ink:    #111111
 * Geometry: 3px solid #111111 borders, rounded-xl (12px), hard offset shadow 4px 4px 0px #111111
 */

export const GLOBAL_STYLES = `
:root {
    --canvas: #F5F4EF;
    --grid-line: rgba(17, 17, 17, 0.055);

    --white: #FFFFFF;
    --yellow: #FACC15;
    --blue: #2563EB;
    --lime: #84CC16;
    --charcoal: #141414;
    --charcoal-elevated: #1E1E1E;
    --charcoal-border: #303030;

    --ink: #111111;
    --ink-secondary: #3A3A3A;
    --ink-light: #FAFAFA;
    --ink-light-muted: #B4B4B4;

    --border-heavy: 3px solid #111111;
    --border-mid: 2.5px solid #111111;
    --shadow-card: 4px 4px 0px #111111;
    --shadow-depress: 2px 2px 0px #111111;
    --shadow-flat: 0px 0px 0px #111111;

    --radius-xl: 12px;
    --radius-md: 8px;

    --font-display: 'Syne', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

    --ease-tactile: cubic-bezier(0.16, 1, 0.3, 1);
}

*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 24px;
    font-family: var(--font-body);
    background-color: var(--canvas);
    color: var(--ink);
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    width: 100%;
    overflow-x: clip;
}

body {
    width: 100%;
    min-height: 100vh;
    min-height: 100dvh;
    background-color: var(--canvas);
    background-image:
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
    background-size: 28px 28px;
    color: var(--ink);
    font-size: 16px;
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

:focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 2px;
}

/* ==========================================================================
   Top Navigation Bar (3-Zone Contract)
   ========================================================================== */
.site-header {
    width: 100%;
    padding: 24px 16px 0;
}

.site-header-inner {
    width: 100%;
    max-width: 1152px;
    margin-inline: auto;
    padding: 12px 20px;
    background-color: var(--white);
    border: var(--border-heavy);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
}

.brand-mark {
    font-family: var(--font-display);
    font-size: 1.45rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--ink);
    white-space: nowrap;
    flex-shrink: 0;
    line-height: 1;
}

.site-nav {
    display: flex;
    align-items: center;
    gap: 28px;
}

.site-nav-link {
    font-family: var(--font-mono);
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
    flex-shrink: 0;
    padding: 4px 0;
    border-bottom: 2px solid transparent;
    transition: border-color 0.14s ease;
}

.site-nav-link:hover {
    border-bottom-color: var(--ink);
}

/* ==========================================================================
   Tactile Neo-Brutalist Buttons (Physical Depress Physics)
   ========================================================================== */
.nb-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 18px;
    border: var(--border-mid);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-card);
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.12s var(--ease-tactile), box-shadow 0.12s var(--ease-tactile);
}

.nb-button:hover {
    transform: translate(2px, 2px);
    box-shadow: var(--shadow-depress);
}

.nb-button:active {
    transform: translate(4px, 4px);
    box-shadow: var(--shadow-flat);
}

.nb-button-sm {
    min-height: 40px;
    padding: 8px 14px;
    font-size: 0.78rem;
}

.nb-button-dark {
    background-color: var(--charcoal);
    color: var(--white);
}

.nb-button-white {
    background-color: var(--white);
    color: var(--ink);
}

.nb-button-yellow {
    background-color: var(--yellow);
    color: var(--ink);
}

.nb-button-blue {
    background-color: var(--blue);
    color: var(--white);
}

/* ==========================================================================
   Main Bento Container (max-w-6xl mx-auto px-4 py-10)
   ========================================================================== */
.bento-shell {
    width: 100%;
    max-width: 1152px;
    margin-inline: auto;
    padding: 28px 16px 48px;
}

.bento-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: min-content;
    grid-auto-flow: dense;
    align-items: stretch;
    gap: 20px;
}

.span-1 { grid-column: span 1; }
.span-2 { grid-column: span 2; }
.span-3 { grid-column: span 3; }
.span-4 { grid-column: span 4; }
.row-span-2 { grid-row: span 2; }

/* Base Bento Card: 3px solid #111111, rounded-xl (12px), 4px 4px 0px #111111 */
.bento-card {
    border: var(--border-heavy);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    padding: 24px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
    transition: transform 0.14s var(--ease-tactile), box-shadow 0.14s var(--ease-tactile);
}

.card-white {
    background-color: var(--white);
    color: var(--ink);
}

.card-yellow {
    background-color: var(--yellow);
    color: var(--ink);
}

.card-blue {
    background-color: var(--blue);
    color: var(--white);
}

.card-lime {
    background-color: var(--lime);
    color: var(--ink);
}

.card-charcoal {
    background-color: var(--charcoal);
    color: var(--ink-light);
}

/* Shared Typography */
.section-heading {
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.2vw, 1.85rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.1;
    text-wrap: balance;
}

.section-meta {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--ink-secondary);
    margin-top: 6px;
}

.card-header-line {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.mono-kicker {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
}

.kicker-light {
    color: rgba(255, 255, 255, 0.88);
}

/* ==========================================================================
   1. Intro / Bio Tile (md:col-span-2 md:row-span-2)
   ========================================================================== */
.intro-card {
    gap: 24px;
}

.intro-top {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.intro-identity {
    display: flex;
    align-items: center;
    gap: 18px;
}

.intro-avatar-frame {
    width: 80px;
    height: 80px;
    flex-shrink: 0;
    border: var(--border-heavy);
    border-radius: var(--radius-md);
    box-shadow: 3px 3px 0px var(--ink);
    overflow: hidden;
    background-color: var(--charcoal);
}

.intro-avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.intro-name-block {
    min-width: 0;
}

.intro-name {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.2vw, 2.55rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.04;
    color: var(--ink);
    text-wrap: balance;
}

.intro-handle {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--ink-secondary);
    margin-top: 6px;
}

.intro-status-line {
    padding: 10px 14px;
    background-color: var(--canvas);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--ink);
}

.intro-status-key {
    font-weight: 700;
    margin-right: 4px;
}

.intro-summary {
    font-size: 0.98rem;
    line-height: 1.65;
    color: #1F1F1F;
    max-width: 58ch;
}

.intro-footer {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-top: 18px;
    border-top: 2.5px solid var(--ink);
}

.intro-role-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
}

.intro-role-text {
    font-weight: 700;
    color: var(--ink);
}

.intro-motto {
    color: var(--ink-secondary);
}

.intro-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

/* ==========================================================================
   2. Now Playing Tile (md:col-span-2, Cobalt Blue #2563EB)
   ========================================================================== */
.now-playing-card {
    gap: 16px;
}

.np-toggle-btn {
    min-height: 36px;
    padding: 6px 14px;
    background-color: var(--yellow);
    color: var(--ink);
    border: 2.5px solid var(--ink);
    border-radius: var(--radius-md);
    box-shadow: 3px 3px 0px var(--ink);
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.12s var(--ease-tactile), box-shadow 0.12s var(--ease-tactile);
}

.np-toggle-btn:hover {
    transform: translate(1.5px, 1.5px);
    box-shadow: 1.5px 1.5px 0px var(--ink);
}

.np-toggle-btn:active {
    transform: translate(3px, 3px);
    box-shadow: var(--shadow-flat);
}

.np-body {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
}

.np-track-meta {
    min-width: 0;
}

.np-title {
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.1;
    color: var(--white);
}

.np-artist {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.9);
    margin-top: 4px;
}

/* Tactile CSS Equalizer */
.np-eq {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 40px;
    padding: 6px 8px;
    background-color: var(--charcoal);
    border: 2.5px solid var(--ink);
    border-radius: var(--radius-md);
    flex-shrink: 0;
}

.np-eq-bar {
    width: 5px;
    height: 100%;
    border-radius: 1px;
    background-color: var(--yellow);
    transform-origin: bottom center;
    transform: scaleY(0.32);
}

.np-eq-bar:nth-child(even) {
    background-color: var(--lime);
}

.np-eq.is-playing .np-eq-bar {
    animation: eq-meter 0.9s ease-in-out infinite alternate;
    animation-delay: var(--bar-delay);
}

@keyframes eq-meter {
    0% { transform: scaleY(0.2); }
    55% { transform: scaleY(0.95); }
    100% { transform: scaleY(0.45); }
}

.np-progress-wrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.np-progress-rail {
    width: 100%;
    height: 12px;
    background-color: var(--charcoal);
    border: 2.5px solid var(--ink);
    border-radius: 4px;
    overflow: hidden;
    cursor: pointer;
}

.np-progress-bar {
    height: 100%;
    width: 47%;
    background-color: var(--yellow);
    border-right: 2px solid var(--ink);
    transition: width 0.25s linear;
}

.np-clock-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.95);
}

/* ==========================================================================
   3. Live GitHub Activity Tile (md:col-span-2, Matte Charcoal #141414)
   ========================================================================== */
.github-card {
    gap: 16px;
}

.gh-title-cluster {
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
}

.gh-heading {
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--white);
}

.gh-username {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--ink-light-muted);
}

.gh-controls {
    display: flex;
    align-items: center;
    gap: 10px;
}

.gh-status-text {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--lime);
}

.gh-status-text[data-state='offline'] {
    color: var(--yellow);
}

.gh-refresh-btn {
    min-height: 32px;
    padding: 4px 10px;
    border: 2px solid var(--charcoal-border);
    border-radius: 6px;
    background-color: var(--charcoal-elevated);
    color: var(--ink-light);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 600;
    white-space: nowrap;
    transition: border-color 0.14s ease, color 0.14s ease;
}

.gh-refresh-btn:hover {
    border-color: var(--yellow);
    color: var(--yellow);
}

.gh-refresh-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}

.gh-metrics-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
}

.gh-metric-cell {
    background-color: var(--charcoal-elevated);
    border: 2px solid var(--charcoal-border);
    border-radius: var(--radius-md);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.gh-metric-val {
    font-family: var(--font-mono);
    font-size: 1.55rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--yellow);
    line-height: 1.1;
}

.gh-metric-label {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--ink-light-muted);
}

.gh-latest-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 12px 14px;
    background-color: #0D0D0D;
    border: 2px solid var(--charcoal-border);
    border-radius: var(--radius-md);
    transition: border-color 0.14s ease, transform 0.12s var(--ease-tactile);
}

.gh-latest-box:hover {
    border-color: var(--lime);
    transform: translate(1.5px, 1.5px);
}

.gh-latest-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.gh-latest-label {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--ink-light-muted);
}

.gh-latest-name {
    font-family: var(--font-mono);
    font-size: 0.92rem;
    font-weight: 700;
    color: var(--white);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.gh-latest-meta {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
    color: var(--lime);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.gh-latest-arrow {
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 700;
    color: var(--yellow);
    flex-shrink: 0;
}

/* ==========================================================================
   4. GitHub Contribution Snake Chart (md:col-span-4, Divided Neo-Brutalist Band)
   ========================================================================== */
.snake-card {
    padding: 0;
    gap: 0;
    overflow: hidden;
}

.snake-header-band {
    padding: 20px 24px;
    background-color: var(--white);
    border-bottom: var(--border-heavy);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.snake-heading-group {
    min-width: 0;
}

.snake-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

.snake-theme-switch {
    display: inline-flex;
    align-items: center;
    padding: 3px;
    background-color: var(--canvas);
    border: var(--border-mid);
    border-radius: var(--radius-md);
    box-shadow: 3px 3px 0px var(--ink);
}

.snake-switch-btn {
    min-height: 32px;
    padding: 5px 12px;
    border-radius: 5px;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--ink-secondary);
    white-space: nowrap;
    flex-shrink: 0;
    transition: background-color 0.14s ease, color 0.14s ease;
}

.snake-switch-btn:hover {
    color: var(--ink);
}

.snake-switch-btn.is-active {
    background-color: var(--charcoal);
    color: var(--white);
}

.snake-stage {
    position: relative;
    padding: 22px 24px;
    background-color: var(--charcoal);
    color: var(--ink-light);
    transition: background-color 0.18s ease, color 0.18s ease;
}

.snake-stage[data-theme='light'] {
    background-color: var(--white);
    color: var(--ink);
}

.snake-stage-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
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
    transition: opacity 0.18s ease;
}

.snake-stage[data-state='loading'] .snake-img {
    opacity: 0.25;
}

.snake-stage[data-state='error'] .snake-stage-scroll {
    display: none;
}

.snake-loading {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 600;
    pointer-events: none;
    text-align: center;
}

.snake-loading[hidden] {
    display: none;
}

.snake-fallback {
    min-height: 150px;
    padding: 20px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 8px;
}

.snake-fallback[hidden] {
    display: none;
}

.snake-fallback-title {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 800;
}

.snake-fallback-desc {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    opacity: 0.82;
    max-width: 54ch;
}

.snake-fallback-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
}

.snake-stage[data-theme='dark'] .snake-fallback .nb-button {
    border-color: var(--white);
    box-shadow: 3px 3px 0px #000000;
}

.snake-footer-band {
    padding: 14px 24px;
    background-color: var(--canvas);
    border-top: var(--border-heavy);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 20px;
}

.snake-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--ink-secondary);
}

.snake-legend-sep {
    margin-inline: 4px;
    color: var(--ink);
}

.snake-swatch {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    border: 1.5px solid var(--ink);
    flex-shrink: 0;
}

/* Exact dark palette from .github/workflows/snake.yml */
.snake-footer-band[data-theme='dark'] .swatch-0 { background-color: #0a0a0c; }
.snake-footer-band[data-theme='dark'] .swatch-1 { background-color: #0e4429; }
.snake-footer-band[data-theme='dark'] .swatch-2 { background-color: #006d32; }
.snake-footer-band[data-theme='dark'] .swatch-3 { background-color: #26a641; }
.snake-footer-band[data-theme='dark'] .swatch-4 { background-color: #39d353; }
.snake-footer-band[data-theme='dark'] .swatch-snake { background-color: #22c55e; }

/* Exact light palette generated by Platane/snk in .github/workflows/snake.yml */
.snake-footer-band[data-theme='light'] .swatch-0 { background-color: #ebedf0; }
.snake-footer-band[data-theme='light'] .swatch-1 { background-color: #9be9a8; }
.snake-footer-band[data-theme='light'] .swatch-2 { background-color: #40c463; }
.snake-footer-band[data-theme='light'] .swatch-3 { background-color: #30a14e; }
.snake-footer-band[data-theme='light'] .swatch-4 { background-color: #216e39; }
.snake-footer-band[data-theme='light'] .swatch-snake { background-color: #800080; }

.snake-source-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    color: var(--ink);
    border-bottom: 2px solid transparent;
    transition: border-color 0.14s ease;
}

.snake-source-link:hover {
    border-bottom-color: var(--ink);
}

/* ==========================================================================
   5. Technical Stack Tile (md:col-span-4, Acid Lime #84CC16)
   ========================================================================== */
.stack-card {
    gap: 20px;
}

.stack-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 20px;
    padding-bottom: 16px;
    border-bottom: 2.5px solid var(--ink);
}

.stack-card .section-meta {
    color: #1A2406;
    margin-top: 0;
}

.stack-groups-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
}

.stack-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.stack-group-title {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--ink);
}

.stack-matrix {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.stack-cell {
    display: inline-flex;
    align-items: center;
    padding: 6px 11px;
    background-color: var(--white);
    color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: 6px;
    box-shadow: 2px 2px 0px var(--ink);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    white-space: nowrap;
}

/* ==========================================================================
   5. Selected Projects Bento (md:col-span-4, Divided Neo-Brutalist Grid)
   ========================================================================== */
.projects-card {
    padding: 0;
    gap: 0;
    overflow: hidden;
}

.projects-header-band {
    padding: 24px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-bottom: var(--border-heavy);
    background-color: var(--white);
}

.projects-asymmetric-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    background-color: var(--ink);
    gap: 2.5px;
}

.project-cell {
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
}

.proj-wide {
    grid-column: span 7;
}

.proj-narrow {
    grid-column: span 5;
}

.cell-yellow {
    background-color: var(--yellow);
}

.cell-white {
    background-color: var(--white);
}

.cell-paper {
    background-color: var(--canvas);
}

.project-cell-top {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.project-meta {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--ink-secondary);
}

.cell-yellow .project-meta {
    color: #292000;
}

.project-title {
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2vw, 1.65rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.1;
    color: var(--ink);
}

.project-desc {
    font-size: 0.94rem;
    line-height: 1.6;
    color: #1F1F1F;
    max-width: 54ch;
}

.project-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 14px;
    border-top: 2px solid rgba(17, 17, 17, 0.22);
}

/* Pawjects Organisation Band */
.pawjects-band {
    padding: 24px;
    background-color: var(--charcoal);
    color: var(--ink-light);
    border-top: var(--border-heavy);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}

.pawjects-copy {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: 60ch;
}

.pawjects-kicker {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--lime);
}

.pawjects-title {
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--white);
}

.pawjects-desc {
    font-size: 0.92rem;
    line-height: 1.55;
    color: #D4D4D8;
}

.pawjects-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.pawjects-band .nb-button {
    border-color: var(--white);
    box-shadow: 3px 3px 0px #000000;
}

.pawjects-band .nb-button:hover {
    box-shadow: 1px 1px 0px #000000;
}

/* ==========================================================================
   6. Footer / Connect Bar (md:col-span-4, Signal Yellow #FACC15)
   ========================================================================== */
.connect-card {
    gap: 22px;
}

.connect-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 18px;
}

.connect-note {
    font-size: 0.95rem;
    line-height: 1.55;
    color: #1F1F1F;
    max-width: 58ch;
    margin-top: 8px;
}

.connect-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
}

.connect-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 58px;
    padding: 12px 14px;
    border: var(--border-mid);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    transition: transform 0.12s var(--ease-tactile), box-shadow 0.12s var(--ease-tactile);
}

.connect-btn:hover {
    transform: translate(2px, 2px);
    box-shadow: var(--shadow-depress);
}

.connect-btn:active {
    transform: translate(4px, 4px);
    box-shadow: var(--shadow-flat);
}

.connect-dark {
    background-color: var(--charcoal);
    color: var(--white);
}

.connect-blue {
    background-color: var(--blue);
    color: var(--white);
}

.connect-yellow {
    background-color: var(--canvas);
    color: var(--ink);
}

.connect-white {
    background-color: var(--white);
    color: var(--ink);
}

.connect-btn-text {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.connect-btn-name {
    font-family: var(--font-body);
    font-size: 0.92rem;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.connect-btn-detail {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    opacity: 0.82;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.connect-btn-arrow {
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 700;
    flex-shrink: 0;
}

.copyright-row {
    padding-top: 16px;
    border-top: 2.5px solid var(--ink);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--ink);
}

/* ==========================================================================
   Responsive Breakpoints (4-Col Desktop -> 2-Col Tablet -> 1-Col Mobile)
   ========================================================================== */
@media (max-width: 980px) {
    .bento-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .span-2,
    .span-3,
    .span-4 {
        grid-column: span 2;
    }

    .tablet-span-1 {
        grid-column: span 1;
    }

    .row-span-2 {
        grid-row: span 1;
    }

    .stack-groups-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .proj-wide,
    .proj-narrow {
        grid-column: span 6;
    }

    .connect-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 720px) {
    .site-header {
        padding: 16px 16px 0;
    }

    .site-nav {
        display: none;
    }

    .bento-shell {
        padding: 18px 16px 40px;
    }

    .bento-grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }

    .span-1,
    .span-2,
    .span-3,
    .span-4,
    .tablet-span-1 {
        grid-column: span 1;
    }

    .bento-card {
        padding: 20px;
    }

    .projects-card,
    .snake-card {
        padding: 0;
    }

    .projects-header-band,
    .project-cell,
    .pawjects-band,
    .snake-header-band,
    .snake-footer-band {
        padding: 18px 20px;
    }

    .snake-stage {
        padding: 16px 16px;
    }

    .snake-viewport {
        min-width: 600px;
    }

    .intro-identity {
        flex-direction: column;
        align-items: flex-start;
    }

    .stack-groups-grid,
    .connect-grid {
        grid-template-columns: 1fr;
    }

    .proj-wide,
    .proj-narrow {
        grid-column: span 12;
    }
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    .np-eq.is-playing .np-eq-bar {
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
