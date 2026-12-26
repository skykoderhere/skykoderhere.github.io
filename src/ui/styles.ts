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
    --border-mid: 2px solid #111111;
    --shadow-card: 4px 4px 0px #111111;
    --shadow-depress: 2px 2px 0px #111111;
    --shadow-flat: 0px 0px 0px #111111;

    --radius-xl: 12px;
    --radius-md: 6px;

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
    scroll-padding-top: 104px;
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
    position: sticky;
    top: 0;
    z-index: 40;
    width: 100%;
    padding: 16px 16px 0;
    pointer-events: none;
}

.site-header-inner {
    position: relative;
    pointer-events: auto;
    width: 100%;
    max-width: 1152px;
    margin-inline: auto;
    padding: 12px 20px 18px;
    background-color: var(--white);
    border: var(--border-heavy);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    overflow: hidden;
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
    transition: border-color 0.14s ease, color 0.14s ease;
}

.site-nav-link:hover,
.site-nav-link.is-active {
    border-bottom-color: var(--blue);
    color: var(--blue);
}

.scroll-ruler {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 4px;
    background-color: var(--canvas);
    border-top: 2px solid var(--ink);
}

.scroll-ruler-fill {
    width: 100%;
    height: 100%;
    background-color: var(--blue);
    transform-origin: left center;
    transform: scaleX(0);
    will-change: transform;
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}

.mobile-menu-btn {
    display: none;
}

.mobile-menu-panel {
    position: absolute;
    top: calc(100% + 10px);
    left: 16px;
    right: 16px;
    z-index: 45;
    pointer-events: auto;
    width: auto;
    max-width: 1152px;
    margin-inline: auto;
    background-color: var(--white);
    border: var(--border-heavy);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    padding: 8px;
    display: grid;
    grid-template-columns: 1fr;
    gap: 4px;
    animation: modal-pop 0.16s var(--ease-tactile) both;
}

.mobile-menu-panel[hidden] {
    display: none;
}

.mobile-menu-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding: 10px 14px;
    border: 2px solid transparent;
    border-radius: var(--radius-md);
    font-family: var(--font-mono);
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--ink);
    transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.mobile-menu-link:hover,
.mobile-menu-link.is-active {
    background-color: var(--yellow);
    border-color: var(--ink);
    color: var(--ink);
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
    position: relative;
    width: 76px;
    height: 76px;
    flex-shrink: 0;
    border: var(--border-mid);
    border-radius: var(--radius-md);
    overflow: hidden;
    background-color: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
}

.intro-avatar-frame.is-fallback::after {
    content: attr(data-fallback);
    font-family: var(--font-display);
    font-size: 1.45rem;
    font-weight: 800;
    color: var(--yellow);
    letter-spacing: -0.03em;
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
    font-size: clamp(2rem, 3.4vw, 2.75rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.02;
    color: var(--ink);
    text-wrap: balance;
}

.intro-handle {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--ink-secondary);
    margin-top: 6px;
    overflow-wrap: anywhere;
}

.intro-status-line {
    padding-top: 12px;
    border-top: 2px solid var(--ink);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 600;
    line-height: 1.45;
    color: var(--ink);
}

.intro-summary {
    font-size: 1.02rem;
    line-height: 1.58;
    color: #1A1A1A;
    max-width: 48ch;
}

.intro-footer {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-top: 18px;
    border-top: 2px solid var(--ink);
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

.np-controls {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
}

.np-skip-btn,
.np-toggle-btn {
    min-height: 36px;
    background-color: var(--yellow);
    color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    box-shadow: 2px 2px 0px var(--ink);
    font-family: var(--font-mono);
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.12s var(--ease-tactile), box-shadow 0.12s var(--ease-tactile), background-color 0.12s ease;
}

.np-skip-btn {
    width: 36px;
    padding: 0;
    font-size: 1.15rem;
    line-height: 1;
    background-color: var(--white);
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.np-toggle-btn {
    padding: 6px 14px;
    font-size: 0.76rem;
}

.np-skip-btn:hover,
.np-toggle-btn:hover {
    transform: translate(1.5px, 1.5px);
    box-shadow: 1.5px 1.5px 0px var(--ink);
}

.np-skip-btn:active,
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
    border: 2px solid var(--ink);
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
    border: 2px solid var(--ink);
    border-radius: 4px;
    overflow: hidden;
    cursor: pointer;
}

.np-progress-bar {
    height: 100%;
    width: 100%;
    background-color: var(--yellow);
    transform-origin: left center;
    transform: scaleX(0.47);
    transition: transform 0.25s linear;
    will-change: transform;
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
    background-color: var(--charcoal-border);
    border: 2px solid var(--charcoal-border);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.gh-metrics-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gh-metric-cell {
    background-color: var(--charcoal-elevated);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.gh-metric-val {
    font-family: var(--font-mono);
    font-size: 1.45rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--yellow);
    line-height: 1.1;
}

.gh-metric-lime {
    color: var(--lime);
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
    transition: border-color 0.14s ease, background-color 0.14s ease;
}

.gh-latest-box:hover {
    border-color: var(--lime);
    background-color: #1A1A1A;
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
   4. GitHub Contribution Snake Chart (md:col-span-4, Matte Charcoal #141414)
   ========================================================================== */
.snake-card {
    padding: 20px 24px;
    gap: 0;
    justify-content: center;
    overflow: hidden;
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
    min-height: 120px;
    padding: 16px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 12px;
}

.snake-fallback[hidden] {
    display: none;
}

.snake-fallback-title {
    font-family: var(--font-mono);
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ink-light-muted);
}

.snake-fallback .nb-button {
    border-color: var(--white);
    box-shadow: 3px 3px 0px #000000;
}

/* ==========================================================================
   5. Technical Stack Tile (md:col-span-4, Acid Lime #84CC16)
   ========================================================================== */
.stack-card {
    gap: 18px;
}

.stack-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 20px;
    padding-bottom: 14px;
    border-bottom: 2px solid var(--ink);
}

.stack-card .section-meta {
    color: #1A2406;
    margin-top: 4px;
}

.stack-count-readout {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--ink);
    white-space: nowrap;
}

.stack-tabbar {
    display: inline-flex;
    flex-wrap: wrap;
    align-self: flex-start;
    background-color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.stack-tab {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 7px 14px;
    background-color: rgba(255, 255, 255, 0.92);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
    transition: background-color 0.12s ease, color 0.12s ease;
}

.stack-tab:hover {
    background-color: var(--white);
}

.stack-tab.is-active {
    background-color: var(--charcoal);
    color: var(--white);
}

.stack-tab-count {
    font-variant-numeric: tabular-nums;
    opacity: 0.78;
}

.stack-tab.is-active .stack-tab-count {
    color: var(--yellow);
    opacity: 1;
}

.stack-groups-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
}

.stack-groups-grid[data-mode='single'] {
    grid-template-columns: minmax(0, 1fr);
}

.stack-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.stack-group[hidden] {
    display: none;
}

.stack-group.is-switching {
    animation: stack-reveal 0.18s var(--ease-tactile) both;
}

@keyframes stack-reveal {
    from {
        opacity: 0;
        transform: translateY(5px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.stack-group-title {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    color: #1A2406;
    padding-bottom: 6px;
    border-bottom: 2px solid var(--ink);
}

.stack-matrix {
    display: flex;
    flex-direction: column;
}

.stack-groups-grid[data-mode='single'] .stack-matrix {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 24px;
}

.stack-cell {
    display: flex;
    align-items: center;
    padding: 8px 4px;
    color: var(--ink);
    border-bottom: 1px solid rgba(17, 17, 17, 0.35);
    font-family: var(--font-mono);
    font-size: 0.84rem;
    font-weight: 600;
    transition: background-color 0.12s ease, color 0.12s ease, padding-left 0.12s var(--ease-tactile);
}

.stack-cell:last-child {
    border-bottom: 0;
}

.stack-cell:hover {
    background-color: var(--charcoal);
    color: var(--white);
    padding-left: 10px;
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
    gap: 3px;
}

.project-cell {
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
    transition: background-color 0.14s ease;
}

.project-cell.is-clickable {
    cursor: pointer;
}

.project-cell.cell-white.is-clickable:hover {
    background-color: #FAF9F4;
}

.project-cell.cell-paper.is-clickable:hover {
    background-color: #ECEAE1;
}

.project-cell.cell-yellow.is-clickable:hover {
    background-color: #F4C409;
}

.project-cell.is-clickable:hover .project-detail-trigger {
    color: var(--blue);
}

.proj-wide {
    grid-column: span 7;
}

.proj-narrow {
    grid-column: span 5;
}

.proj-half {
    grid-column: span 6;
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

.project-meta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 12px;
}

.project-meta {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--ink-secondary);
}

.project-idx {
    font-weight: 700;
    color: var(--ink);
}

.project-detail-trigger {
    display: inline-flex;
    align-items: center;
    padding: 2px 0;
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 2px;
    white-space: nowrap;
    flex-shrink: 0;
    transition: color 0.12s ease;
}

.cell-yellow .project-meta {
    color: #292000;
}

.project-title {
    font-family: var(--font-display);
    font-size: clamp(1.3rem, 2vw, 1.6rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.08;
    color: var(--ink);
}

.project-desc {
    font-size: 0.94rem;
    line-height: 1.55;
    color: #1A1A1A;
    max-width: 54ch;
}

.project-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    padding-top: 14px;
    border-top: 2px solid var(--ink);
}

.project-handle-text {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--ink-secondary);
    overflow-wrap: anywhere;
}

.cell-yellow .project-handle-text {
    color: #292000;
}

/* Pawjects Organisation Band */
.pawjects-band {
    padding: 24px;
    background-color: var(--charcoal);
    color: var(--ink-light);
    border-top: var(--border-heavy);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.pawjects-top-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}

.paw-live-strip {
    display: grid;
    grid-template-columns: repeat(3, minmax(96px, auto)) minmax(0, 1fr);
    background-color: var(--charcoal-border);
    border: 2px solid var(--charcoal-border);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.paw-live-stat,
.paw-latest-link {
    background-color: var(--charcoal-elevated);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.paw-latest-link {
    transition: background-color 0.14s ease;
}

.paw-latest-link:hover {
    background-color: #262626;
}

.paw-live-val {
    font-family: var(--font-mono);
    font-size: 1.2rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--yellow);
    line-height: 1.15;
}

.paw-live-lang {
    color: var(--lime);
}

.paw-live-label {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--ink-light-muted);
}

.paw-latest-val {
    font-family: var(--font-mono);
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--white);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
    background-color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.connect-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 58px;
    padding: 12px 14px;
    transition: background-color 0.12s ease, color 0.12s ease;
}

.connect-btn:hover {
    filter: brightness(0.94);
}

.connect-btn:active {
    filter: brightness(0.88);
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
    border-top: 2px solid var(--ink);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--ink);
}

/* ==========================================================================
   Project Detail Modal
   ========================================================================== */
body.modal-open {
    overflow: hidden;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 80;
    background-color: rgba(17, 17, 17, 0.72);
    padding: 20px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow-y: auto;
}

.modal-overlay[hidden] {
    display: none;
}

.modal-dialog {
    width: 100%;
    max-width: 660px;
    max-height: calc(100dvh - 40px);
    overflow-y: auto;
    border: var(--border-heavy);
    border-radius: var(--radius-xl);
    box-shadow: 8px 8px 0px #000000;
    background-color: var(--white);
    color: var(--ink);
    display: flex;
    flex-direction: column;
    animation: modal-pop 0.18s var(--ease-tactile) both;
}

.modal-surface-yellow {
    background-color: var(--yellow);
}

.modal-surface-paper {
    background-color: var(--canvas);
}

@keyframes modal-pop {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.modal-head {
    padding: 20px 24px;
    border-bottom: var(--border-heavy);
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    background-color: var(--white);
}

.modal-head-copy {
    min-width: 0;
}

.modal-kicker {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--ink-secondary);
}

.modal-title {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.08;
    margin-top: 6px;
}

.modal-body {
    padding: 22px 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.modal-overview {
    font-size: 0.98rem;
    line-height: 1.62;
    color: var(--ink);
}

.modal-live-strip {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.5fr);
    background-color: var(--charcoal-border);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.modal-live-cell {
    background-color: var(--charcoal);
    color: var(--ink-light);
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}

.modal-live-val {
    font-family: var(--font-mono);
    font-size: 1rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--yellow);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.modal-live-date {
    font-size: 0.78rem;
    color: var(--lime);
}

.modal-live-key {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--ink-light-muted);
}

.modal-specs-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background-color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: var(--radius-md);
    overflow: hidden;
    gap: 2px;
}

.modal-spec-row {
    background-color: var(--white);
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.modal-spec-row dt {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--ink-secondary);
}

.modal-spec-row dd {
    font-size: 0.88rem;
    font-weight: 600;
    line-height: 1.4;
    color: var(--ink);
    overflow-wrap: anywhere;
}

.modal-links-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 12px;
}

.modal-handle {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--ink);
}

.modal-foot {
    padding: 16px 24px;
    border-top: var(--border-heavy);
    background-color: var(--white);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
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
    .proj-narrow,
    .proj-half {
        grid-column: span 6;
    }

    .connect-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .paw-live-strip {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .paw-latest-link {
        grid-column: 1 / -1;
    }
}

@media (max-width: 860px) {
    html {
        scroll-padding-top: 88px;
    }

    .site-header-inner {
        padding: 10px 16px 16px;
        gap: 16px;
    }

    .site-nav {
        display: none;
    }

    .mobile-menu-btn {
        display: inline-flex;
    }

    .tablet-span-1 {
        grid-column: span 2;
    }
}

@media (max-width: 720px) {
    html {
        scroll-padding-top: 86px;
    }

    .site-header {
        padding: 12px 16px 0;
    }

    .site-header-inner {
        padding: 10px 14px 16px;
        gap: 14px;
    }

    .gh-metrics-3 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .gh-metric-cell {
        padding: 10px 8px;
    }

    .gh-metric-val {
        font-size: 1.25rem;
    }

    .paw-live-strip {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .paw-latest-link {
        grid-column: 1 / -1;
    }

    .stack-tabbar {
        display: flex;
        width: 100%;
    }

    .stack-tab {
        flex: 1 1 auto;
        justify-content: center;
        padding: 7px 10px;
    }

    .modal-head,
    .modal-body,
    .modal-foot {
        padding: 16px 18px;
    }

    .modal-live-strip,
    .modal-specs-grid {
        grid-template-columns: 1fr;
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

    .projects-card {
        padding: 0;
    }

    .snake-card {
        padding: 16px;
    }

    .projects-header-band,
    .project-cell,
    .pawjects-band {
        padding: 20px;
    }

    .intro-identity {
        flex-direction: column;
        align-items: flex-start;
    }

    .stack-groups-grid,
    .stack-groups-grid[data-mode='single'] .stack-matrix,
    .connect-grid {
        grid-template-columns: 1fr;
    }

    .proj-wide,
    .proj-narrow,
    .proj-half {
        grid-column: span 12;
    }
}

@media (max-width: 480px) {
    .connect-header .nb-button {
        width: 100%;
        white-space: normal;
        overflow-wrap: anywhere;
        text-align: center;
    }

    .intro-actions {
        width: 100%;
    }

    .intro-actions .nb-button {
        flex: 1 1 100%;
        text-align: center;
    }

    .modal-foot .nb-button {
        flex: 1 1 calc(50% - 6px);
        min-width: 0;
        padding: 8px 10px;
        font-size: 0.74rem;
    }

    .modal-foot .nb-button > span:not([aria-hidden]) {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .gh-metric-cell {
        padding: 10px 6px;
    }

    .gh-metric-val {
        font-size: 1.15rem;
    }

    .gh-metric-label {
        font-size: 0.65rem;
        line-height: 1.25;
        overflow-wrap: anywhere;
    }

    .paw-live-stat {
        padding: 10px 6px;
    }

    .paw-live-val {
        font-size: 1.02rem;
    }

    .paw-live-lang {
        font-size: 0.86rem;
        overflow-wrap: anywhere;
    }

    .paw-live-label {
        font-size: 0.65rem;
        line-height: 1.25;
        overflow-wrap: anywhere;
    }

    .site-header-inner {
        gap: 10px;
    }

    .header-actions {
        gap: 6px;
    }

    .header-actions .nb-button {
        min-height: 36px;
        padding: 6px 10px;
        font-size: 0.74rem;
        gap: 4px;
    }

    .np-controls {
        gap: 4px;
    }

    .np-skip-btn {
        width: 32px;
        min-height: 32px;
    }

    .np-toggle-btn {
        min-height: 32px;
        padding: 4px 10px;
        font-size: 0.72rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    .np-eq.is-playing .np-eq-bar {
        animation: none;
    }

    .stack-group.is-switching,
    .modal-dialog,
    .mobile-menu-panel {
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
