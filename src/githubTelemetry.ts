/**
 * Live GitHub REST API Client & Now Playing Widget Controller
 * Endpoints:
 *  - https://api.github.com/users/skykoderhere
 *  - https://api.github.com/users/skykoderhere/repos?sort=pushed&per_page=1
 */

import { PORTFOLIO_DATA } from './data/portfolioData.js';
import { triggerHaptic } from './haptics.js';
import type { GitHubRepoResponse, GitHubUserResponse } from './types.js';

function formatPushDate(isoDate: string): string {
  const ts = Date.parse(isoDate);
  if (Number.isNaN(ts)) return 'Date unavailable';

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(ts));

  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return `${formattedDate} · just now`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${formattedDate} · ${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${formattedDate} · ${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${formattedDate} · ${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  return `${formattedDate} · ${diffMonths}mo ago`;
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function initGitHubTelemetry(): void {
  const username = PORTFOLIO_DATA.githubUsername;
  const reposVal = document.getElementById('gh-repos-val');
  const followersVal = document.getElementById('gh-followers-val');
  const statusEl = document.getElementById('gh-api-status');
  const latestRepoLink = document.getElementById('gh-latest-repo-link') as HTMLAnchorElement | null;
  const latestRepoName = document.getElementById('gh-latest-repo-name');
  const latestRepoMeta = document.getElementById('gh-latest-repo-meta');
  const refreshBtn = document.getElementById('gh-refresh-btn') as HTMLButtonElement | null;

  async function fetchGitHubData(): Promise<void> {
    if (statusEl) {
      statusEl.textContent = 'Fetching';
      statusEl.dataset.state = 'loading';
    }
    if (refreshBtn) refreshBtn.disabled = true;

    try {
      const [userRes, pushedRepoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, {
          headers: { Accept: 'application/vnd.github+json' }
        }),
        fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=1`, {
          headers: { Accept: 'application/vnd.github+json' }
        })
      ]);

      if (!userRes.ok) {
        const isRateLimit = userRes.status === 403 || userRes.status === 429;
        throw new Error(isRateLimit ? 'rate-limited' : `http-${userRes.status}`);
      }

      const userData = (await userRes.json()) as GitHubUserResponse;
      const pushedRepos = pushedRepoRes.ok
        ? ((await pushedRepoRes.json()) as GitHubRepoResponse[])
        : [];

      if (reposVal) {
        reposVal.textContent =
          typeof userData.public_repos === 'number' ? String(userData.public_repos) : '—';
      }
      if (followersVal) {
        followersVal.textContent =
          typeof userData.followers === 'number' ? String(userData.followers) : '—';
      }

      const latestRepo = pushedRepos[0];
      if (latestRepo && latestRepoName && latestRepoMeta && latestRepoLink) {
        latestRepoLink.href = latestRepo.html_url;
        latestRepoName.textContent = latestRepo.name;
        const lang = latestRepo.language ? `${latestRepo.language} · ` : '';
        latestRepoMeta.textContent = `${lang}Pushed ${formatPushDate(latestRepo.pushed_at)}`;
      } else if (latestRepoName && latestRepoMeta && latestRepoLink) {
        latestRepoLink.href = `https://github.com/${username}`;
        latestRepoName.textContent = `${username}`;
        latestRepoMeta.textContent = 'No public repository push timestamp returned.';
      }

      if (statusEl) {
        statusEl.textContent = 'Live';
        statusEl.dataset.state = 'live';
      }
    } catch (err) {
      const rateLimited = err instanceof Error && err.message === 'rate-limited';
      if (reposVal) reposVal.textContent = '—';
      if (followersVal) followersVal.textContent = '—';
      if (latestRepoLink) latestRepoLink.href = `https://github.com/${username}`;
      if (latestRepoName) {
        latestRepoName.textContent = rateLimited
          ? 'GitHub API rate limit reached'
          : 'GitHub API unreachable';
      }
      if (latestRepoMeta) {
        latestRepoMeta.textContent = `Open github.com/${username} directly or retry shortly.`;
      }
      if (statusEl) {
        statusEl.textContent = rateLimited ? 'Rate-limited' : 'Offline';
        statusEl.dataset.state = 'offline';
      }
    } finally {
      if (refreshBtn) refreshBtn.disabled = false;
    }
  }

  refreshBtn?.addEventListener('click', () => {
    triggerHaptic(8);
    void fetchGitHubData();
  });

  void fetchGitHubData();
}

export function initNowPlayingWidget(): void {
  const playBtn = document.getElementById('np-play-btn');
  const eqWrap = document.getElementById('np-equalizer');
  const progressFill = document.getElementById('np-progress-fill');
  const elapsedEl = document.getElementById('np-elapsed');
  const totalEl = document.getElementById('np-total');
  const progressTrack = document.getElementById('np-progress-track');

  const duration = PORTFOLIO_DATA.nowPlaying.durationSeconds;
  let elapsed = PORTFOLIO_DATA.nowPlaying.initialElapsedSeconds;
  let isPlaying = true;

  if (totalEl) totalEl.textContent = formatClock(duration);

  function syncUI(): void {
    const pct = Math.min(100, Math.max(0, (elapsed / duration) * 100));
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (elapsedEl) elapsedEl.textContent = formatClock(elapsed);
    if (playBtn) {
      playBtn.textContent = isPlaying ? 'Pause' : 'Play';
      playBtn.setAttribute('aria-pressed', String(isPlaying));
    }
    eqWrap?.classList.toggle('is-playing', isPlaying);
  }

  playBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    syncUI();
    triggerHaptic(8);
  });

  progressTrack?.addEventListener('click', (e: MouseEvent) => {
    const rect = progressTrack.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    elapsed = Math.floor(ratio * duration);
    syncUI();
  });

  syncUI();

  window.setInterval(() => {
    if (!isPlaying) return;
    elapsed = elapsed + 1 >= duration ? 0 : elapsed + 1;
    syncUI();
  }, 1000);
}

export function initContributionSnake(): void {
  const { darkSvgUrl } = PORTFOLIO_DATA.contributionSnake;
  const stage = document.getElementById('snake-stage');
  const img = document.getElementById('gh-snake-img') as HTMLImageElement | null;
  const fallbackEl = document.getElementById('snake-fallback');
  const retryBtn = document.getElementById('snake-retry-btn') as HTMLButtonElement | null;

  if (!stage || !img) return;

  function setVisualState(state: 'loading' | 'ready' | 'error'): void {
    if (!stage) return;
    stage.dataset.state = state;
    if (fallbackEl) {
      fallbackEl.hidden = state !== 'error';
    }
  }

  img.addEventListener('load', () => {
    setVisualState('ready');
  });

  img.addEventListener('error', () => {
    setVisualState('error');
  });

  if (img.complete) {
    setVisualState(img.naturalWidth > 0 ? 'ready' : 'error');
  }

  retryBtn?.addEventListener('click', () => {
    triggerHaptic(8);
    setVisualState('loading');
    img.src = `${darkSvgUrl}?t=${Date.now()}`;
  });
}


