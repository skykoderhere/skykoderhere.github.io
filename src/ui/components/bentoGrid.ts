/**
 * sky | Refined Neo-Brutalist Bento Grid Portfolio
 * - Typographic Intro card (no avatar image in UI)
 * - Single featured track (Gone, Gone, Gone)
 * - Live GitHub + Pawjects org telemetry & contribution snake
 * - Compact Technical Stack section (no filtering)
 * - Pawjects Hub heading + 5 project cards with inline expandable captions
 * - Certificates section tailored to tech stack & age
 * - Hole-free Connect directory (no Google Developer Profile)
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';
import type { CertificateItem, ConnectLink, ProjectItem, StackGroup } from '../../types.js';

function renderStackGroup(group: StackGroup): string {
  const itemsHtml = group.items
    .map((item) => `<li class="stack-item">${item}</li>`)
    .join('');

  return `
    <div class="stack-group">
        <h3 class="stack-group-title">${group.label}</h3>
        <ul class="stack-list">${itemsHtml}</ul>
    </div>
  `;
}

function renderProjectBlock(project: ProjectItem): string {
  const stackLine = project.tags.join(' · ');

  const specsHtml = project.specs
    .map(
      (spec) => `
        <div class="project-spec-row">
            <dt>${spec.label}</dt>
            <dd>${spec.value}</dd>
        </div>
      `
    )
    .join('');

  const liveLinkHtml =
    project.liveUrl && project.liveLabel
      ? `
        <a
            href="${project.liveUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="nb-button nb-button-blue nb-button-sm"
        >
            <span>${project.liveLabel}</span>
            <span aria-hidden="true">↗</span>
        </a>
      `
      : '';

  const repoLinkHtml = project.repoUrl
    ? `
        <a
            href="${project.repoUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="nb-button nb-button-dark nb-button-sm"
        >
            <span>${project.repoLabel ?? 'Repository'}</span>
            <span aria-hidden="true">↗</span>
        </a>
      `
    : '';

  const handleHtml = project.handleLabel
    ? `<span class="project-handle-text">${project.handleLabel}</span>`
    : '';

  const repoStatsSlot = project.githubRepoName
    ? `<div class="project-live-stats" data-project-live="${project.githubRepoName}" hidden></div>`
    : '';

  return `
    <article class="project-cell ${project.spanClass} cell-${project.surface}" data-project-id="${project.id}">
        <div class="project-cell-top">
            <p class="project-meta"><span class="project-idx">${project.index}</span> · ${project.category} · ${stackLine}</p>
            <h3 class="project-title">${project.title}</h3>

            <button
                type="button"
                class="project-caption-toggle"
                aria-expanded="false"
                aria-controls="proj-expand-${project.id}"
                data-caption-toggle
            >
                <span class="project-desc">${project.description}</span>
                <span class="project-caption-indicator" aria-hidden="true">
                    <span class="caption-state-word">More</span>
                    <span class="caption-chevron">↓</span>
                </span>
            </button>

            <div class="project-expand-panel" id="proj-expand-${project.id}" hidden>
                <div class="project-expand-inner">
                    <p class="project-overview">${project.overview}</p>
                    ${repoStatsSlot}
                    <dl class="project-specs-list">
                        ${specsHtml}
                    </dl>
                </div>
            </div>
        </div>

        <div class="project-actions">
            ${liveLinkHtml}
            ${repoLinkHtml}
            ${handleHtml}
        </div>
    </article>
  `;
}

function renderCertificateCard(cert: CertificateItem): string {
  const skillsLine = cert.skills.join(' · ');

  return `
    <article class="cert-cell">
        <div class="cert-top">
            <div class="cert-meta-row">
                <span class="cert-idx">${cert.index}</span>
                <span class="cert-domain">${cert.domain} · ${cert.year}</span>
            </div>
            <h3 class="cert-title">${cert.title}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-skills">${skillsLine}</p>
        </div>

        <div class="cert-foot">
            <span class="cert-id">${cert.credentialId}</span>
        </div>
    </article>
  `;
}

function renderConnectButton(link: ConnectLink): string {
  const wideClass = link.spanWide ? ' connect-btn-wide' : '';
  return `
    <a
        href="${link.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="connect-btn connect-${link.variant}${wideClass}"
        aria-label="${link.name}: ${link.detail}"
    >
        <span class="connect-btn-text">
            <span class="connect-btn-name">${link.name}</span>
            <span class="connect-btn-detail">${link.detail}</span>
        </span>
        <span class="connect-btn-arrow" aria-hidden="true">↗</span>
    </a>
  `;
}

export function renderBentoPortfolio(): HTMLElement {
  const main = document.createElement('main');
  main.id = 'top';
  main.className = 'bento-shell';

  const {
    profile,
    nowPlaying,
    pawjects,
    stackGroups,
    projects,
    certificates,
    connectLinks,
    footer,
    githubUsername,
    githubOrgName,
    contributionSnake
  } = PORTFOLIO_DATA;

  const stackHtml = stackGroups.map((group) => renderStackGroup(group)).join('');
  const projectsHtml = projects.map((project) => renderProjectBlock(project)).join('');
  const certificatesHtml = certificates.map((cert) => renderCertificateCard(cert)).join('');
  const connectHtml = connectLinks.map((link) => renderConnectButton(link)).join('');

  main.innerHTML = `
    <div class="bento-grid">
        <!-- 1. INTRO / BIO TILE (md:col-span-2 md:row-span-2, typographic without avatar) -->
        <section class="bento-card card-white span-2 row-span-2 intro-card" aria-label="Introduction">
            <div class="intro-top">
                <div class="intro-identity">
                    <p class="intro-kicker">${profile.alias} · ${profile.handle} · ${profile.location}</p>
                    <h1 class="intro-name">${profile.fullName}</h1>
                </div>

                <p class="intro-status-line">${profile.availability}</p>

                <p class="intro-summary">${profile.summary}</p>
            </div>

            <div class="intro-footer">
                <div class="intro-role-row">
                    <span class="intro-role-text">${profile.role}</span>
                    <span class="intro-motto">${profile.motto}</span>
                </div>

                <div class="intro-actions">
                    <a href="#pawjects" class="nb-button nb-button-yellow">
                        <span>Explore Pawjects</span>
                        <span aria-hidden="true">↓</span>
                    </a>
                    <a
                        href="${profile.githubUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="nb-button nb-button-dark"
                    >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>

        <!-- 2. NOW PLAYING SINGLE TRACK TILE (md:col-span-2, Cobalt Blue #2563EB) -->
        <section class="bento-card card-blue span-2 tablet-span-1 now-playing-card" aria-label="Now Playing">
            <div class="card-header-line">
                <span class="mono-kicker kicker-light">Now Playing</span>
                <button type="button" class="np-toggle-btn" id="np-play-btn" aria-pressed="true">Pause</button>
            </div>

            <div class="np-body">
                <div class="np-track-meta">
                    <h2 class="np-title" id="np-track-title">${nowPlaying.track}</h2>
                    <p class="np-artist" id="np-track-artist">${nowPlaying.artist}</p>
                </div>

                <div class="np-eq is-playing" id="np-equalizer" aria-hidden="true">
                    <span class="np-eq-bar" style="--bar-delay: 0ms;"></span>
                    <span class="np-eq-bar" style="--bar-delay: 130ms;"></span>
                    <span class="np-eq-bar" style="--bar-delay: 260ms;"></span>
                    <span class="np-eq-bar" style="--bar-delay: 80ms;"></span>
                    <span class="np-eq-bar" style="--bar-delay: 200ms;"></span>
                    <span class="np-eq-bar" style="--bar-delay: 40ms;"></span>
                </div>
            </div>

            <div class="np-progress-wrap">
                <div
                    class="np-progress-rail"
                    id="np-progress-track"
                    role="slider"
                    tabindex="0"
                    aria-label="Track playback position"
                    aria-valuemin="0"
                    aria-valuemax="${nowPlaying.durationSeconds}"
                    aria-valuenow="${nowPlaying.initialElapsedSeconds ?? 0}"
                    title="Click or use arrow keys to seek"
                >
                    <div class="np-progress-bar" id="np-progress-fill"></div>
                </div>
                <div class="np-clock-row">
                    <span id="np-elapsed">1:38</span>
                    <span id="np-total">3:29</span>
                </div>
            </div>
        </section>

        <!-- 3. LIVE GITHUB & PAWJECTS ACTIVITY TILE (md:col-span-2, Matte Charcoal #141414) -->
        <section class="bento-card card-charcoal span-2 tablet-span-1 github-card" aria-label="Live GitHub Activity">
            <div class="card-header-line">
                <div class="gh-title-cluster">
                    <h2 class="gh-heading">GitHub Activity</h2>
                    <span class="gh-username">@${githubUsername}</span>
                </div>
                <div class="gh-controls">
                    <span class="gh-status-text" id="gh-api-status" data-state="loading" aria-live="polite">Fetching</span>
                    <button type="button" class="gh-refresh-btn" id="gh-refresh-btn" aria-label="Refresh GitHub activity">Refresh</button>
                </div>
            </div>

            <div class="gh-metrics-grid gh-metrics-3">
                <div class="gh-metric-cell">
                    <span class="gh-metric-val" id="gh-repos-val">—</span>
                    <span class="gh-metric-label">My repos</span>
                </div>
                <div class="gh-metric-cell">
                    <span class="gh-metric-val" id="gh-followers-val">—</span>
                    <span class="gh-metric-label">Followers</span>
                </div>
                <div class="gh-metric-cell">
                    <span class="gh-metric-val gh-metric-lime" id="gh-org-repos-val">—</span>
                    <span class="gh-metric-label">Pawjects repos</span>
                </div>
            </div>

            <a
                href="https://github.com/${githubUsername}"
                target="_blank"
                rel="noopener noreferrer"
                class="gh-latest-box"
                id="gh-latest-repo-link"
            >
                <div class="gh-latest-copy">
                    <span class="gh-latest-label">Latest push</span>
                    <span class="gh-latest-name" id="gh-latest-repo-name">Loading repository…</span>
                    <span class="gh-latest-meta" id="gh-latest-repo-meta">Fetching push date</span>
                </div>
                <span class="gh-latest-arrow" aria-hidden="true">↗</span>
            </a>
        </section>

        <!-- 4. LIVE GITHUB CONTRIBUTION SNAKE CHART (md:col-span-4, Matte Charcoal #141414) -->
        <section
            id="contributions"
            class="bento-card card-charcoal span-4 snake-card"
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
                        class="nb-button nb-button-yellow nb-button-sm"
                        id="snake-retry-btn"
                    >
                        <span>Retry</span>
                    </button>
                </div>
            </div>
        </section>

        <!-- 5. COMPACT TECHNICAL STACK (md:col-span-4, Acid Lime #84CC16) -->
        <section id="stack" class="bento-card card-lime span-4 stack-card" aria-label="Technical Stack">
            <div class="stack-header">
                <h2 class="section-heading">Technical Stack</h2>
            </div>

            <div class="stack-groups-grid">
                ${stackHtml}
            </div>
        </section>

        <!-- 6. PAWJECTS HUB & 5 PROJECTS (md:col-span-4, Hub Header + Expandable Captions Grid) -->
        <section id="pawjects" class="bento-card card-white span-4 projects-card" aria-label="Pawjects Hub and Projects">
            <div id="projects" class="pawjects-hub-header">
                <div class="pawjects-top-row">
                    <div class="pawjects-copy">
                        <p class="pawjects-kicker">${pawjects.kicker}</p>
                        <h2 class="pawjects-hub-title">${pawjects.name}</h2>
                        <p class="pawjects-desc">${pawjects.description}</p>
                    </div>
                    <div class="pawjects-actions">
                        <a
                            href="${pawjects.hubUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="nb-button nb-button-yellow nb-button-sm"
                        >
                            <span>pawjects.github.io</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                        <a
                            href="${pawjects.orgUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="nb-button nb-button-white nb-button-sm"
                        >
                            <span>GitHub Org</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>

                <div class="paw-live-strip" aria-label="Live Pawjects organisation stats">
                    <div class="paw-live-stat">
                        <span class="paw-live-val" id="paw-org-repos">—</span>
                        <span class="paw-live-label">Org repos</span>
                    </div>
                    <div class="paw-live-stat">
                        <span class="paw-live-val" id="paw-org-stars">—</span>
                        <span class="paw-live-label">Public stars</span>
                    </div>
                    <div class="paw-live-stat">
                        <span class="paw-live-val paw-live-lang" id="paw-org-lang">—</span>
                        <span class="paw-live-label">Top language</span>
                    </div>
                    <a
                        href="https://github.com/${githubOrgName}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="paw-latest-link"
                        id="paw-latest-repo-link"
                    >
                        <span class="paw-live-label">Latest org push</span>
                        <span class="paw-latest-val" id="paw-latest-repo-text">Loading latest push…</span>
                    </a>
                </div>

                <div class="pawjects-subbar">
                    <span class="pawjects-subbar-count">${projects.length} projects in this hub</span>
                    <span class="pawjects-subbar-hint">Click any project caption below to expand specs</span>
                </div>
            </div>

            <div class="projects-asymmetric-grid">
                ${projectsHtml}
            </div>
        </section>

        <!-- 7. CERTIFICATES SECTION (md:col-span-4, 3x2 Ruled Neo-Brutalist Grid) -->
        <section id="certificates" class="bento-card card-white span-4 certs-card" aria-label="Certificates">
            <div class="certs-header">
                <h2 class="section-heading">Certificates</h2>
                <span class="certs-count-readout">${certificates.length} entries</span>
            </div>

            <div class="certs-grid">
                ${certificatesHtml}
            </div>
        </section>

        <!-- 8. FOOTER / CONNECT BAR (md:col-span-4, Signal Yellow #FACC15, Hole-Free 11-Link Grid) -->
        <section id="connect" class="bento-card card-yellow span-4 connect-card" aria-label="Links and Contact">
            <div class="connect-header">
                <div>
                    <h2 class="section-heading">${footer.heading}</h2>
                    <p class="connect-note">${footer.note}</p>
                </div>
                <a href="mailto:${profile.email}" class="nb-button nb-button-dark">
                    <span>${profile.email}</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>

            <div class="connect-grid">
                ${connectHtml}
            </div>

            <footer class="copyright-row">
                <span>${footer.copyright}</span>
                <span>${profile.location}</span>
            </footer>
        </section>
    </div>
  `;

  return main;
}
