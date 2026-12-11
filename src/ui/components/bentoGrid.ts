/**
 * skye | Raw Swiss / Developer Neo-Brutalist Ledger Portfolio
 * Unified max-width 960px dark editorial grid divided by 1px architectural borders.
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';
import type { ConnectLink, ProjectItem, StackGroup } from '../../types.js';

function renderStackRow(group: StackGroup): string {
  const itemsHtml = group.items
    .map((item) => `<span class="spec-tag">${item}</span>`)
    .join('');

  return `
    <div class="spec-row">
        <div class="spec-key">${group.label}</div>
        <div class="spec-values">${itemsHtml}</div>
    </div>
  `;
}

function renderProjectCell(project: ProjectItem): string {
  const stackLine = project.tags.join(' · ');

  const liveLinkHtml =
    project.liveUrl && project.liveLabel
      ? `
        <a
            href="${project.liveUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="proj-link proj-link-primary"
        >
            <span>${project.liveLabel}</span>
            <span aria-hidden="true">↗</span>
        </a>
      `
      : '';

  return `
    <article class="project-cell">
        <div class="project-cell-body">
            <div class="project-meta-row">
                <span class="project-category">${project.category}</span>
                <span class="project-stack-line">${stackLine}</span>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
        </div>

        <div class="project-links">
            ${liveLinkHtml}
            <a
                href="${project.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="proj-link"
            >
                <span>Source</span>
                <span aria-hidden="true">↗</span>
            </a>
        </div>
    </article>
  `;
}

function renderContactCell(link: ConnectLink): string {
  return `
    <a
        href="${link.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="index-cell"
        aria-label="${link.name}: ${link.detail}"
    >
        <div class="index-cell-main">
            <span class="index-cell-name">${link.name}</span>
            <span class="index-cell-detail">${link.detail}</span>
        </div>
        <span class="index-cell-arrow" aria-hidden="true">↗</span>
    </a>
  `;
}

export function renderBentoPortfolio(): HTMLElement {
  const main = document.createElement('main');
  main.id = 'top';
  main.className = 'ledger-shell';

  const {
    profile,
    nowPlaying,
    pawjects,
    stackGroups,
    projects,
    connectLinks,
    footer,
    githubUsername,
    contributionSnake
  } = PORTFOLIO_DATA;

  const stackHtml = stackGroups.map((group) => renderStackRow(group)).join('');
  const projectsHtml = projects.map((project) => renderProjectCell(project)).join('');
  const contactHtml = connectLinks.map((link) => renderContactCell(link)).join('');

  main.innerHTML = `
    <div class="ledger-frame">
        <!-- 1. HERO LEDGER BLOCK -->
        <section class="ledger-section hero-section" aria-label="Introduction">
            <div class="hero-status-bar">
                <div class="live-status-inline">
                    <span class="live-dot" aria-hidden="true"></span>
                    <span>${profile.availability}</span>
                </div>
                <span class="hero-role-inline">${profile.role}</span>
            </div>

            <div class="hero-grid">
                <div class="hero-copy">
                    <h1 class="hero-name">${profile.fullName}</h1>
                    <p class="hero-subtitle">${profile.alias} (${profile.handle}) — ${profile.location}</p>
                    <p class="hero-bio">${profile.summary}</p>

                    <div class="hero-actions">
                        <a href="#projects" class="btn-rect btn-rect-solid">
                            <span>Selected Projects</span>
                            <span aria-hidden="true">↓</span>
                        </a>
                        <a
                            href="${profile.githubUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="btn-rect btn-rect-outline"
                        >
                            <span>GitHub</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>

                <div class="hero-avatar-col">
                    <div class="avatar-slot" id="hero-avatar-slot">
                        <img
                            id="hero-avatar-img"
                            src="${profile.avatar}"
                            alt="${profile.fullName} (${profile.alias})"
                            class="avatar-photo"
                            width="112"
                            height="112"
                            referrerpolicy="no-referrer"
                            loading="eager"
                        />
                        <div class="avatar-monogram" id="hero-avatar-fallback" hidden>
                            <span>${profile.monogram}</span>
                        </div>
                    </div>
                    <span class="avatar-caption">${profile.monogram}</span>
                </div>
            </div>
        </section>

        <!-- 2. LIVE TELEMETRY SPLIT STRIP (SPOTIFY + GITHUB ACTIVITY) -->
        <section class="telemetry-split" aria-label="Live Activity">
            <!-- Spotify Now Playing Strip -->
            <div class="telemetry-strip spotify-strip" aria-label="Spotify Now Playing">
                <div class="strip-top-row">
                    <div class="strip-label-group">
                        <span class="live-dot live-dot-sm" id="np-live-dot" aria-hidden="true"></span>
                        <span class="strip-kicker">NOW PLAYING · SPOTIFY</span>
                    </div>
                    <button
                        type="button"
                        class="strip-action-btn"
                        id="np-play-btn"
                        aria-pressed="true"
                    >
                        PAUSE
                    </button>
                </div>

                <div class="spotify-track-row">
                    <div class="spotify-meta">
                        <span class="spotify-title">${nowPlaying.track}</span>
                        <span class="spotify-sep" aria-hidden="true">—</span>
                        <span class="spotify-artist">${nowPlaying.artist}</span>
                    </div>

                    <div class="spotify-eq is-playing" id="np-equalizer" aria-hidden="true">
                        <span class="spotify-eq-bar" style="--bar-delay: 0ms;"></span>
                        <span class="spotify-eq-bar" style="--bar-delay: 140ms;"></span>
                        <span class="spotify-eq-bar" style="--bar-delay: 260ms;"></span>
                        <span class="spotify-eq-bar" style="--bar-delay: 90ms;"></span>
                        <span class="spotify-eq-bar" style="--bar-delay: 210ms;"></span>
                    </div>
                </div>

                <div class="spotify-progress-row">
                    <div
                        class="spotify-progress-rail"
                        id="np-progress-track"
                        role="presentation"
                        title="Click to seek"
                    >
                        <div class="spotify-progress-fill" id="np-progress-fill"></div>
                    </div>
                    <div class="spotify-clocks">
                        <span id="np-elapsed">1:38</span>
                        <span aria-hidden="true">/</span>
                        <span id="np-total">3:29</span>
                    </div>
                </div>
            </div>

            <!-- Live GitHub Activity Strip -->
            <div class="telemetry-strip github-strip" aria-label="GitHub Activity">
                <div class="strip-top-row">
                    <div class="strip-label-group">
                        <span class="live-dot live-dot-sm" id="gh-live-dot" data-state="loading" aria-hidden="true"></span>
                        <span class="strip-kicker">GITHUB · @${githubUsername}</span>
                    </div>
                    <div class="gh-strip-controls">
                        <span class="gh-status-label" id="gh-api-status" data-state="loading">FETCHING</span>
                        <button
                            type="button"
                            class="strip-action-btn"
                            id="gh-refresh-btn"
                            aria-label="Refresh GitHub activity"
                        >
                            REFRESH
                        </button>
                    </div>
                </div>

                <div class="gh-inline-stats">
                    <span class="gh-stat-item"><strong id="gh-repos-val">—</strong> repos</span>
                    <span class="gh-stat-sep" aria-hidden="true">·</span>
                    <span class="gh-stat-item"><strong id="gh-followers-val">—</strong> followers</span>
                </div>

                <a
                    href="https://github.com/${githubUsername}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="gh-latest-inline"
                    id="gh-latest-repo-link"
                >
                    <span class="gh-latest-prefix">latest:</span>
                    <span class="gh-latest-name" id="gh-latest-repo-name">querying api.github.com…</span>
                    <span class="gh-latest-meta" id="gh-latest-repo-meta"></span>
                    <span class="gh-latest-arrow" aria-hidden="true">↗</span>
                </a>
            </div>
        </section>

        <!-- 3. CONTRIBUTION SNAKE VISUALIZATION (MINIMAL CHART ONLY) -->
        <section
            id="contributions"
            class="ledger-section snake-section"
            aria-label="GitHub Contribution Graph"
        >
            <div class="snake-stage" id="snake-stage" data-state="ready">
                <div class="snake-viewport">
                    <img
                        id="gh-snake-img"
                        class="snake-img"
                        src="${contributionSnake.darkSvgUrl}"
                        width="${contributionSnake.aspectWidth}"
                        height="${contributionSnake.aspectHeight}"
                        alt="GitHub contribution snake graph for @${githubUsername}"
                        referrerpolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                    />
                </div>

                <div class="snake-fallback" id="snake-fallback" hidden>
                    <p class="snake-fallback-title">Contribution graph unavailable</p>
                    <button
                        type="button"
                        class="btn-rect btn-rect-outline"
                        id="snake-retry-btn"
                    >
                        <span>Retry</span>
                    </button>
                </div>
            </div>
        </section>

        <!-- 4. TECHNICAL STACK (SPECIFICATION TABLE / MATRIX) -->
        <section id="stack" class="ledger-section stack-section" aria-label="Technical Stack">
            <div class="section-bar">
                <h2 class="section-label">TECHNICAL STACK</h2>
                <span class="section-index">01</span>
            </div>

            <div class="spec-table">
                ${stackHtml}
            </div>
        </section>

        <!-- 5. SELECTED PROJECTS (2x2 ARCHITECTURAL GRID) -->
        <section id="projects" class="ledger-section projects-section" aria-label="Selected Projects">
            <div class="section-bar">
                <h2 class="section-label">SELECTED PROJECTS</h2>
                <a
                    href="${pawjects.orgUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="section-bar-link"
                >
                    <span>ALL REPOS</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>

            <div class="projects-grid">
                ${projectsHtml}
            </div>
        </section>

        <!-- 6. PAWJECTS ORG CALLOUT STRIP -->
        <section id="pawjects" class="ledger-section pawjects-strip" aria-label="Pawjects Organisation">
            <div class="pawjects-info">
                <h2 class="pawjects-heading">${pawjects.role} — ${pawjects.name}</h2>
                <p class="pawjects-desc">${pawjects.description}</p>
            </div>

            <div class="pawjects-links">
                <a
                    href="${pawjects.hubUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-rect btn-rect-outline"
                >
                    <span>pawjects.github.io</span>
                    <span aria-hidden="true">↗</span>
                </a>
                <a
                    href="${pawjects.orgUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-rect btn-rect-outline"
                >
                    <span>GitHub Org</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </section>

        <!-- 7. CONTACT & ARCHITECTURAL INDEX GRID -->
        <section id="contact" class="ledger-section contact-section" aria-label="Contact and Links">
            <div class="section-bar">
                <h2 class="section-label">${footer.heading}</h2>
                <a href="mailto:${profile.email}" class="section-bar-link">
                    <span>${profile.email}</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>

            <div class="contact-index-grid">
                ${contactHtml}
                <div class="index-cell index-cell-motto" aria-label="Motto">
                    <div class="index-cell-main">
                        <span class="index-cell-name">${profile.motto}</span>
                        <span class="index-cell-detail">${profile.location}</span>
                    </div>
                    <span class="index-motto-mark" aria-hidden="true">■</span>
                </div>
            </div>

            <footer class="ledger-footer">
                <span>${footer.copyright}</span>
                <span>${profile.handle}</span>
            </footer>
        </section>
    </div>
  `;

  return main;
}
