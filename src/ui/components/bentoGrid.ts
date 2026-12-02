/**
 * Hand-Crafted Neo-Brutalist Bento Grid Portfolio
 * Asymmetric 4-column CSS Bento Grid — zero floating pills, zero AI-slop copy, 100% real repo data.
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';
import type { ConnectLink, ProjectItem, StackGroup } from '../../types.js';

function renderStackGroup(group: StackGroup): string {
  const tagsHtml = group.items
    .map((item) => `<span class="stack-cell">${item}</span>`)
    .join('');

  return `
    <div class="stack-group">
        <h3 class="stack-group-title">${group.label}</h3>
        <div class="stack-matrix">${tagsHtml}</div>
    </div>
  `;
}

function renderProjectBlock(project: ProjectItem): string {
  const stackLine = project.tags.join(' · ');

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

  return `
    <article class="project-cell ${project.spanClass} cell-${project.surface}">
        <div class="project-cell-top">
            <p class="project-meta">${project.category} · ${stackLine}</p>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
        </div>

        <div class="project-actions">
            ${liveLinkHtml}
            <a
                href="${project.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="nb-button nb-button-dark nb-button-sm"
            >
                <span>Repository</span>
                <span aria-hidden="true">↗</span>
            </a>
        </div>
    </article>
  `;
}

function renderConnectButton(link: ConnectLink): string {
  return `
    <a
        href="${link.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="connect-btn connect-${link.variant}"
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
    connectLinks,
    footer,
    githubUsername,
    contributionSnake
  } = PORTFOLIO_DATA;

  const stackHtml = stackGroups.map((group) => renderStackGroup(group)).join('');
  const projectsHtml = projects.map((project) => renderProjectBlock(project)).join('');
  const connectHtml = connectLinks.map((link) => renderConnectButton(link)).join('');

  main.innerHTML = `
    <div class="bento-grid">
        <!-- 1. INTRO / BIO TILE (md:col-span-2 md:row-span-2) -->
        <section class="bento-card card-white span-2 row-span-2 intro-card" aria-label="Introduction">
            <div class="intro-top">
                <div class="intro-identity">
                    <div class="intro-avatar-frame">
                        <img
                            src="${profile.avatar}"
                            alt="${profile.fullName} (${profile.alias})"
                            class="intro-avatar-img"
                            width="80"
                            height="80"
                            referrerpolicy="no-referrer"
                            loading="eager"
                        />
                    </div>
                    <div class="intro-name-block">
                        <h1 class="intro-name">${profile.fullName}</h1>
                        <p class="intro-handle">${profile.alias} · ${profile.handle} · ${profile.location}</p>
                    </div>
                </div>

                <div class="intro-status-line">
                    <span class="intro-status-key">Status:</span>
                    <span>${profile.availability}</span>
                </div>

                <p class="intro-summary">${profile.summary}</p>
            </div>

            <div class="intro-footer">
                <div class="intro-role-row">
                    <span class="intro-role-text">${profile.role}</span>
                    <span class="intro-motto">${profile.motto}</span>
                </div>

                <div class="intro-actions">
                    <a href="#projects" class="nb-button nb-button-yellow">
                        <span>Selected Projects</span>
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

        <!-- 2. NOW PLAYING TILE (md:col-span-2) -->
        <section class="bento-card card-blue span-2 tablet-span-1 now-playing-card" aria-label="Now Playing">
            <div class="card-header-line">
                <span class="mono-kicker kicker-light">Now playing · Spotify</span>
                <button type="button" class="np-toggle-btn" id="np-play-btn" aria-pressed="true">Pause</button>
            </div>

            <div class="np-body">
                <div class="np-track-meta">
                    <h2 class="np-title">${nowPlaying.track}</h2>
                    <p class="np-artist">${nowPlaying.artist}</p>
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
                <div class="np-progress-rail" id="np-progress-track" role="presentation" title="Click to seek">
                    <div class="np-progress-bar" id="np-progress-fill"></div>
                </div>
                <div class="np-clock-row">
                    <span id="np-elapsed">1:38</span>
                    <span id="np-total">3:29</span>
                </div>
            </div>
        </section>

        <!-- 3. LIVE GITHUB ACTIVITY TILE (md:col-span-2, Matte Charcoal #141414) -->
        <section class="bento-card card-charcoal span-2 tablet-span-1 github-card" aria-label="Live GitHub Activity">
            <div class="card-header-line">
                <div class="gh-title-cluster">
                    <h2 class="gh-heading">GitHub Activity</h2>
                    <span class="gh-username">@${githubUsername}</span>
                </div>
                <div class="gh-controls">
                    <span class="gh-status-text" id="gh-api-status" data-state="loading">Fetching</span>
                    <button type="button" class="gh-refresh-btn" id="gh-refresh-btn" aria-label="Refresh GitHub activity">Refresh</button>
                </div>
            </div>

            <div class="gh-metrics-grid">
                <div class="gh-metric-cell">
                    <span class="gh-metric-val" id="gh-repos-val">—</span>
                    <span class="gh-metric-label">Public repositories</span>
                </div>
                <div class="gh-metric-cell">
                    <span class="gh-metric-val" id="gh-followers-val">—</span>
                    <span class="gh-metric-label">Followers</span>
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
                    <span class="gh-latest-label">Latest pushed repository</span>
                    <span class="gh-latest-name" id="gh-latest-repo-name">Querying api.github.com…</span>
                    <span class="gh-latest-meta" id="gh-latest-repo-meta">Fetching public push timestamp</span>
                </div>
                <span class="gh-latest-arrow" aria-hidden="true">↗</span>
            </a>
        </section>

        <!-- 4. LIVE GITHUB CONTRIBUTION SNAKE CHART (md:col-span-4, Divided Neo-Brutalist Band) -->
        <section
            id="contributions"
            class="bento-card card-white span-4 snake-card"
            aria-label="GitHub Contribution Snake Graph"
        >
            <div class="snake-header-band">
                <div class="snake-heading-group">
                    <h2 class="section-heading">Contribution Graph</h2>
                    <p class="section-meta">@${githubUsername} · ${contributionSnake.scheduleNote}</p>
                </div>

                <div class="snake-controls">
                    <div class="snake-theme-switch" role="group" aria-label="Snake chart theme">
                        <button
                            type="button"
                            class="snake-switch-btn is-active"
                            id="snake-theme-dark"
                            data-snake-theme="dark"
                            aria-pressed="true"
                        >
                            Dark
                        </button>
                        <button
                            type="button"
                            class="snake-switch-btn"
                            id="snake-theme-light"
                            data-snake-theme="light"
                            aria-pressed="false"
                        >
                            Light
                        </button>
                    </div>

                    <button
                        type="button"
                        class="nb-button nb-button-white nb-button-sm"
                        id="snake-replay-btn"
                        aria-label="Replay contribution snake animation"
                    >
                        <span>Replay</span>
                    </button>

                    <a
                        href="${contributionSnake.workflowUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="nb-button nb-button-dark nb-button-sm"
                    >
                        <span>Workflow</span>
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>

            <div class="snake-stage" id="snake-stage" data-theme="dark" data-state="loading">
                <div class="snake-stage-scroll">
                    <div class="snake-viewport">
                        <img
                            id="gh-snake-img"
                            class="snake-img"
                            src="${contributionSnake.darkSvgUrl}"
                            width="${contributionSnake.aspectWidth}"
                            height="${contributionSnake.aspectHeight}"
                            alt="Animated GitHub contribution snake graph for @${githubUsername} generated by ${contributionSnake.workflowPath}"
                            referrerpolicy="no-referrer"
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                </div>

                <div class="snake-loading" id="snake-loading" aria-live="polite">
                    <span>Loading live contribution snake from ${contributionSnake.branch} branch…</span>
                </div>

                <div class="snake-fallback" id="snake-fallback" hidden>
                    <p class="snake-fallback-title">Contribution snake SVG could not be loaded.</p>
                    <p class="snake-fallback-desc">
                        The live chart is published by ${contributionSnake.workflowPath} to the ${contributionSnake.branch} branch.
                    </p>
                    <div class="snake-fallback-actions">
                        <button
                            type="button"
                            class="nb-button nb-button-yellow nb-button-sm"
                            id="snake-retry-btn"
                        >
                            <span>Retry</span>
                        </button>
                        <a
                            href="${profile.githubUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="nb-button nb-button-white nb-button-sm"
                        >
                            <span>Open GitHub</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>
            </div>

            <div class="snake-footer-band" id="snake-footer-band" data-theme="dark">
                <div class="snake-legend" aria-label="Contribution intensity scale">
                    <span class="snake-legend-label">Less</span>
                    <span class="snake-swatch swatch-0" aria-hidden="true"></span>
                    <span class="snake-swatch swatch-1" aria-hidden="true"></span>
                    <span class="snake-swatch swatch-2" aria-hidden="true"></span>
                    <span class="snake-swatch swatch-3" aria-hidden="true"></span>
                    <span class="snake-swatch swatch-4" aria-hidden="true"></span>
                    <span class="snake-legend-label">More</span>
                    <span class="snake-legend-sep" aria-hidden="true">·</span>
                    <span class="snake-swatch swatch-snake" aria-hidden="true"></span>
                    <span class="snake-legend-label">Snake</span>
                </div>

                <a
                    href="${contributionSnake.workflowFileUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="snake-source-link"
                >
                    <span>${contributionSnake.branch} branch · ${contributionSnake.workflowPath}</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </section>

        <!-- 5. TECHNICAL STACK TILE (md:col-span-4, Acid Lime #84CC16) -->
        <section id="stack" class="bento-card card-lime span-4 stack-card" aria-label="Technical Stack">
            <div class="stack-header">
                <h2 class="section-heading">Technical Stack</h2>
                <p class="section-meta">Languages, Android reverse engineering, web tooling, and local environment</p>
            </div>

            <div class="stack-groups-grid">
                ${stackHtml}
            </div>
        </section>

        <!-- 5. SELECTED PROJECTS BENTO (md:col-span-4, Asymmetric Divided Architecture) -->
        <section id="projects" class="bento-card card-white span-4 projects-card" aria-label="Selected Projects">
            <div class="projects-header-band">
                <div>
                    <h2 class="section-heading">Selected Projects</h2>
                    <p class="section-meta">Open-source Android modifications, media clients, and browser utilities</p>
                </div>
                <a
                    href="${pawjects.orgUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="nb-button nb-button-white nb-button-sm"
                >
                    <span>All Pawjects Repos</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>

            <div class="projects-asymmetric-grid">
                ${projectsHtml}
            </div>

            <div id="pawjects" class="pawjects-band">
                <div class="pawjects-copy">
                    <p class="pawjects-kicker">${pawjects.role}</p>
                    <h3 class="pawjects-title">${pawjects.name}</h3>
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
        </section>

        <!-- 6. FOOTER / CONNECT BAR (md:col-span-4, Signal Yellow #FACC15) -->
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
