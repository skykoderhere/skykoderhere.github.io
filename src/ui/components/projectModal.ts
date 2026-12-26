/**
 * Neo-Brutalist Project Detail Modal
 * Opens on clicking any project card or its Details button.
 * Supports ESC close, backdrop click, focus restoration, live GitHub repo stats, and Prev/Next traversal.
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';
import { formatPushDate, getCachedOrgRepo } from '../../githubTelemetry.js';
import { triggerHaptic } from '../../haptics.js';
import type { ProjectItem } from '../../types.js';

let modalOverlay: HTMLElement | null = null;
let activeProjectId: string | null = null;
let lastTriggerEl: HTMLElement | null = null;

function renderModalLiveStats(project: ProjectItem): string {
  const repo = getCachedOrgRepo(project.githubRepoName);
  if (!repo) return '';

  const stars = typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0;
  const forks = typeof repo.forks_count === 'number' ? repo.forks_count : 0;
  const lang = repo.language || '—';

  return `
    <div class="modal-live-strip" aria-label="Live GitHub repository statistics">
        <div class="modal-live-cell">
            <span class="modal-live-val">${stars}</span>
            <span class="modal-live-key">Stars</span>
        </div>
        <div class="modal-live-cell">
            <span class="modal-live-val">${forks}</span>
            <span class="modal-live-key">Forks</span>
        </div>
        <div class="modal-live-cell">
            <span class="modal-live-val">${lang}</span>
            <span class="modal-live-key">Language</span>
        </div>
        <div class="modal-live-cell modal-live-cell-wide">
            <span class="modal-live-val modal-live-date">${formatPushDate(repo.pushed_at)}</span>
            <span class="modal-live-key">Last push</span>
        </div>
    </div>
  `;
}

function renderModalContent(project: ProjectItem): string {
  const idx = PORTFOLIO_DATA.projects.findIndex((item) => item.id === project.id);
  const prevProject = PORTFOLIO_DATA.projects[(idx - 1 + PORTFOLIO_DATA.projects.length) % PORTFOLIO_DATA.projects.length];
  const nextProject = PORTFOLIO_DATA.projects[(idx + 1) % PORTFOLIO_DATA.projects.length];

  const specsHtml = project.specs
    .map(
      (spec) => `
        <div class="modal-spec-row">
            <dt>${spec.label}</dt>
            <dd>${spec.value}</dd>
        </div>
      `
    )
    .join('');

  const liveStatsHtml = renderModalLiveStats(project);

  const liveBtn =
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

  const repoBtn = project.repoUrl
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

  const handleNote = project.handleLabel
    ? `<span class="modal-handle">${project.handleLabel}</span>`
    : '';

  return `
    <div class="modal-dialog modal-surface-${project.surface}" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
        <div class="modal-head">
            <div class="modal-head-copy">
                <p class="modal-kicker"><span class="project-idx">${project.index}</span> · ${project.category} · ${project.tags.join(' · ')}</p>
                <h2 id="modal-project-title" class="modal-title">${project.title}</h2>
            </div>
            <button type="button" class="nb-button nb-button-white nb-button-sm modal-close-btn" id="modal-close-btn" aria-label="Close project details">
                <span>Close</span>
                <span aria-hidden="true">✕</span>
            </button>
        </div>

        <div class="modal-body">
            <p class="modal-overview">${project.overview}</p>
            ${liveStatsHtml}
            <dl class="modal-specs-grid">
                ${specsHtml}
            </dl>
            <div class="modal-links-row">
                ${liveBtn}
                ${repoBtn}
                ${handleNote}
            </div>
        </div>

        <div class="modal-foot">
            <button type="button" class="nb-button nb-button-white nb-button-sm" data-modal-jump="${prevProject.id}">
                <span aria-hidden="true">←</span>
                <span>${prevProject.title}</span>
            </button>
            <button type="button" class="nb-button nb-button-yellow nb-button-sm" data-modal-jump="${nextProject.id}">
                <span>${nextProject.title}</span>
                <span aria-hidden="true">→</span>
            </button>
        </div>
    </div>
  `;
}

function bindModalInnerEvents(): void {
  if (!modalOverlay) return;
  const closeBtn = modalOverlay.querySelector<HTMLButtonElement>('#modal-close-btn');
  closeBtn?.addEventListener('click', () => {
    closeProjectModal();
  });

  const jumpBtns = Array.from(modalOverlay.querySelectorAll<HTMLButtonElement>('[data-modal-jump]'));
  for (const btn of jumpBtns) {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.modalJump;
      if (targetId) {
        triggerHaptic(8);
        openProjectModal(targetId, false);
      }
    });
  }
}

export function openProjectModal(projectId: string, captureTrigger: boolean = true): void {
  const project = PORTFOLIO_DATA.projects.find((item) => item.id === projectId);
  if (!project || !modalOverlay) return;

  if (captureTrigger) {
    lastTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  activeProjectId = projectId;
  modalOverlay.innerHTML = renderModalContent(project);
  modalOverlay.hidden = false;
  document.body.classList.add('modal-open');

  bindModalInnerEvents();

  const closeBtn = modalOverlay.querySelector<HTMLButtonElement>('#modal-close-btn');
  closeBtn?.focus();
}

export function closeProjectModal(): void {
  if (!modalOverlay || modalOverlay.hidden) return;
  modalOverlay.hidden = true;
  modalOverlay.innerHTML = '';
  document.body.classList.remove('modal-open');
  activeProjectId = null;

  if (lastTriggerEl) {
    lastTriggerEl.focus();
    lastTriggerEl = null;
  }
}

export function initProjectModal(): void {
  if (document.getElementById('project-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'project-modal-overlay';
  overlay.className = 'modal-overlay';
  overlay.hidden = true;
  document.body.appendChild(overlay);
  modalOverlay = overlay;

  // Click backdrop to close
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      closeProjectModal();
    }
  });

  // ESC and Left/Right arrow navigation while modal is open
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (!activeProjectId || !modalOverlay || modalOverlay.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeProjectModal();
      return;
    }

    const idx = PORTFOLIO_DATA.projects.findIndex((item) => item.id === activeProjectId);
    if (idx < 0) return;

    if (event.key === 'ArrowRight') {
      const next = PORTFOLIO_DATA.projects[(idx + 1) % PORTFOLIO_DATA.projects.length];
      openProjectModal(next.id, false);
    } else if (event.key === 'ArrowLeft') {
      const prev =
        PORTFOLIO_DATA.projects[(idx - 1 + PORTFOLIO_DATA.projects.length) % PORTFOLIO_DATA.projects.length];
      openProjectModal(prev.id, false);
    }
  });

  // Refresh live repo telemetry inside modal if GitHub fetch completes while modal is open
  document.addEventListener('github:data-updated', () => {
    if (!activeProjectId || !modalOverlay || modalOverlay.hidden) return;
    const project = PORTFOLIO_DATA.projects.find((item) => item.id === activeProjectId);
    if (!project) return;
    modalOverlay.innerHTML = renderModalContent(project);
    bindModalInnerEvents();
  });

  // Card click & explicit Details button handlers
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-cell[data-project-id]'));
  for (const card of cards) {
    card.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a')) return;
      const projectId = card.dataset.projectId;
      if (projectId) {
        triggerHaptic(8);
        openProjectModal(projectId, true);
      }
    });
  }
}
