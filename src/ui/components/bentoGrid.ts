/**
 * Refined Neo-Brutalist Bento Grid Portfolio
 * Color-blocked 4-column asymmetric layout with live personal + Pawjects org stats,
 * clickable project cards opening a full detail modal, curated playlist controls,
 * tabbed stack workbench, and footer back-to-top button.
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';
import type { ConnectLink, ProjectItem, StackGroup } from '../../types.js';

function renderStackTabs(groups: StackGroup[]): string {
  const totalItems = groups.reduce((sum, group) => sum + group.items.length, 0);

  const allTab = `
    <button
        type="button"
        class="stack-tab is-active"
        role="tab"
        id="stack-tab-all"
        aria-selected="true"
        aria-controls="stack-panel-grid"
        data-stack-tab="all"
    >
        <span>All</span>
        <span class="stack-tab-count">(${totalItems})</span>
    </button>
  `;

  const groupTabs = groups
    .map(
      (group) => `
        <button
            type="button"
            class="stack-tab"
            role="tab"
            id="stack-tab-${group.id}"
            aria-selected="false"
            aria-controls="stack-panel-grid"
            data-stack-tab="${group.id}"
            tabindex="-1"
        >
            <span>${group.shortLabel}</span>
            <span class="stack-tab-count">(${group.items.length})</span>
        </button>
      `
    )
    .join('');

  return allTab + groupTabs;
}

function renderStackGroup(group: StackGroup): string {
  const tagsHtml = group.items
    .map((item) => `<span class="stack-cell">${item}</span>`)
    .join('');

  return `
    <div class="stack-group" data-stack-group="${group.id}">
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

  return `
    <article class="project-cell is-clickable ${project.spanClass} cell-${project.surface}" data-project-id="${project.id}">
        <div class="project-cell-top">
            <div class="project-meta-row">
                <p class="project-meta"><span class="project-idx">${project.index}</span> · ${project.category} · ${stackLine}</p>
                <button
                    type="button"
                    class="project-detail-trigger"
                    data-open-project="${project.id}"
                    aria-label="Open details for ${project.title}"
                >
                    Details +
                </button>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
        </div>

        <div class="project-actions">
            ${liveLinkHtml}
            ${repoLinkHtml}
            ${handleHtml}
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
    playlist,
    pawjects,
    stackGroups,
    projects,
    connectLinks,
    footer,
    githubUsername,
    githubOrgName,
    contributionSnake
  } = PORTFOLIO_DATA;

  const firstTrack = playlist[0];
  const totalStackItems = stackGroups.reduce((sum, group) => sum + group.items.length, 0);
  const stackTabsHtml = renderStackTabs(stackGroups);
  const stackHtml = stackGroups.map((group) => renderStackGroup(group)).join('');
  const projectsHtml = projects.map((project) => renderProjectBlock(project)).join('');
  const connectHtml = connectLinks.map((link) => renderConnectButton(link)).join('');

  main.innerHTML = `
    <div class="bento-grid">
        <!-- 1. INTRO / BIO TILE (md:col-span-2 md:row-span-2) -->
        <section class="bento-card card-white span-2 row-span-2 intro-card" aria-label="Introduction">
            <div class="intro-top">
                <div class="intro-identity">
                    <div class="intro-avatar-frame" data-fallback="BD">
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

                <p class="intro-status-line">${profile.availability}</p>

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

        <!-- 2. NOW PLAYING PLAYLIST TILE (md:col-span-2) -->
        <section class="bento-card card-blue span-2 tablet-span-1 now-playing-card" aria-label="Now Playing Playlist">
            <div class="card-header-line">
                <span class="mono-kicker kicker-light">Playlist · <span id="np-track-index">01 / ${String(playlist.length).padStart(2, '0')}</span></span>
                <div class="np-controls">
                    <button type="button" class="np-skip-btn" id="np-prev-btn" aria-label="Previous track">‹</button>
                    <button type="button" class="np-toggle-btn" id="np-play-btn" aria-pressed="true">Pause</button>
                    <button type="button" class="np-skip-btn" id="np-next-btn" aria-label="Next track">›</button>
                </div>
            </div>

            <div class="np-body">
                <div class="np-track-meta">
                    <h2 class="np-title" id="np-track-title">${firstTrack.track}</h2>
                    <p class="np-artist" id="np-track-artist">${firstTrack.artist}</p>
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
                    aria-valuemax="${firstTrack.durationSeconds}"
                    aria-valuenow="${firstTrack.initialElapsedSeconds ?? 0}"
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

        <!-- 5. TABBED TECHNICAL STACK TILE (md:col-span-4, Acid Lime #84CC16) -->
        <section id="stack" class="bento-card card-lime span-4 stack-card" aria-label="Technical Stack">
            <div class="stack-header">
                <h2 class="section-heading">Technical Stack</h2>
                <span class="stack-count-readout" id="stack-count-readout" aria-live="polite">Showing all ${totalStackItems} items</span>
            </div>

            <div class="stack-tabbar" role="tablist" aria-label="Filter technical stack">
                ${stackTabsHtml}
            </div>

            <div class="stack-groups-grid" id="stack-panel-grid" role="tabpanel" data-mode="all">
                ${stackHtml}
            </div>
        </section>

        <!-- 6. SELECTED PROJECTS BENTO (md:col-span-4, 6 Pawjects Entries + Live Org Strip) -->
        <section id="projects" class="bento-card card-white span-4 projects-card" aria-label="Selected Projects">
            <div class="projects-header-band">
                <div>
                    <h2 class="section-heading">Selected Projects</h2>
                    <p class="section-meta">${projects.length} projects · Click any card for specs</p>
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
                <div class="pawjects-top-row">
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
            </div>
        </section>

        <!-- 7. FOOTER / CONNECT BAR (md:col-span-4, Signal Yellow #FACC15, 3x4 Balanced Grid) -->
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

  // Graceful fallback if avatar fails to load
  const avatarImg = main.querySelector<HTMLImageElement>('.intro-avatar-img');
  const avatarFrame = main.querySelector<HTMLElement>('.intro-avatar-frame');
  if (avatarImg && avatarFrame) {
    avatarImg.addEventListener('error', () => {
      avatarFrame.classList.add('is-fallback');
      avatarImg.style.display = 'none';
    });
  }

  return main;
}
