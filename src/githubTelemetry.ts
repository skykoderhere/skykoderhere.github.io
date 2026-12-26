/**
 * Live GitHub REST API Client (Personal + Pawjects Org) & Playlist Controller
 * Endpoints:
 *  - https://api.github.com/users/skykoderhere
 *  - https://api.github.com/users/skykoderhere/repos?sort=pushed&per_page=1
 *  - https://api.github.com/orgs/pawjects
 *  - https://api.github.com/orgs/pawjects/repos?sort=pushed&per_page=100
 */

import { PORTFOLIO_DATA } from './data/portfolioData.js';
import { triggerHaptic } from './haptics.js';
import type {
  GitHubOrgResponse,
  GitHubRepoResponse,
  GitHubUserResponse
} from './types.js';

const orgRepoCache = new Map<string, GitHubRepoResponse>();

export function getCachedOrgRepo(repoName?: string): GitHubRepoResponse | null {
  if (!repoName) return null;
  return orgRepoCache.get(repoName.toLowerCase()) ?? null;
}

export function formatPushDate(isoDate: string): string {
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

function getTopLanguage(repos: GitHubRepoResponse[]): string {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  let topLang = '';
  let topCount = 0;
  counts.forEach((count, lang) => {
    if (count > topCount) {
      topLang = lang;
      topCount = count;
    }
  });
  return topLang || '—';
}

export function initGitHubTelemetry(): void {
  const username = PORTFOLIO_DATA.githubUsername;
  const orgName = PORTFOLIO_DATA.githubOrgName;

  const reposVal = document.getElementById('gh-repos-val');
  const followersVal = document.getElementById('gh-followers-val');
  const orgReposVal = document.getElementById('gh-org-repos-val');
  const statusEl = document.getElementById('gh-api-status');
  const latestRepoLink = document.getElementById('gh-latest-repo-link') as HTMLAnchorElement | null;
  const latestRepoName = document.getElementById('gh-latest-repo-name');
  const latestRepoMeta = document.getElementById('gh-latest-repo-meta');
  const refreshBtn = document.getElementById('gh-refresh-btn') as HTMLButtonElement | null;

  // Pawjects org live strip elements
  const pawReposEl = document.getElementById('paw-org-repos');
  const pawStarsEl = document.getElementById('paw-org-stars');
  const pawLangEl = document.getElementById('paw-org-lang');
  const pawLatestLink = document.getElementById('paw-latest-repo-link') as HTMLAnchorElement | null;
  const pawLatestText = document.getElementById('paw-latest-repo-text');

  async function fetchGitHubData(): Promise<void> {
    if (statusEl) {
      statusEl.textContent = 'Fetching';
      statusEl.dataset.state = 'loading';
    }
    if (refreshBtn) refreshBtn.disabled = true;

    const headers = { Accept: 'application/vnd.github+json' };

    try {
      const [userRes, pushedRepoRes, orgRes, orgReposRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${username}`, { headers }),
        fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=1`, { headers }),
        fetch(`https://api.github.com/orgs/${orgName}`, { headers }),
        fetch(`https://api.github.com/orgs/${orgName}/repos?sort=pushed&per_page=100`, { headers })
      ]);

      let anyOk = false;
      let rateLimited = false;

      // Personal user profile
      if (userRes.status === 'fulfilled') {
        if (userRes.value.ok) {
          anyOk = true;
          const userData = (await userRes.value.json()) as GitHubUserResponse;
          if (reposVal) {
            reposVal.textContent =
              typeof userData.public_repos === 'number' ? String(userData.public_repos) : '—';
          }
          if (followersVal) {
            followersVal.textContent =
              typeof userData.followers === 'number' ? String(userData.followers) : '—';
          }
        } else if (userRes.value.status === 403 || userRes.value.status === 429) {
          rateLimited = true;
        }
      }

      // Personal latest pushed repo
      if (pushedRepoRes.status === 'fulfilled' && pushedRepoRes.value.ok) {
        anyOk = true;
        const pushedRepos = (await pushedRepoRes.value.json()) as GitHubRepoResponse[];
        const latestRepo = pushedRepos[0];
        if (latestRepo && latestRepoName && latestRepoMeta && latestRepoLink) {
          latestRepoLink.href = latestRepo.html_url;
          latestRepoName.textContent = latestRepo.name;
          const lang = latestRepo.language ? `${latestRepo.language} · ` : '';
          latestRepoMeta.textContent = `${lang}Pushed ${formatPushDate(latestRepo.pushed_at)}`;
        }
      }

      // Pawjects org summary
      let orgRepoCount: number | null = null;
      if (orgRes.status === 'fulfilled') {
        if (orgRes.value.ok) {
          anyOk = true;
          const orgData = (await orgRes.value.json()) as GitHubOrgResponse;
          if (typeof orgData.public_repos === 'number') {
            orgRepoCount = orgData.public_repos;
          }
        } else if (orgRes.value.status === 403 || orgRes.value.status === 429) {
          rateLimited = true;
        }
      }

      // Pawjects org repos list (stars, top language, latest pushed, modal cache)
      if (orgReposRes.status === 'fulfilled') {
        if (orgReposRes.value.ok) {
          anyOk = true;
          const orgRepos = (await orgReposRes.value.json()) as GitHubRepoResponse[];
          orgRepoCache.clear();
          let totalStars = 0;

          for (const repo of orgRepos) {
            orgRepoCache.set(repo.name.toLowerCase(), repo);
            totalStars += typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0;
          }

          if (orgRepoCount === null) {
            orgRepoCount = orgRepos.length;
          }

          const topLang = getTopLanguage(orgRepos);
          const latestOrgRepo = orgRepos[0];

          if (pawStarsEl) pawStarsEl.textContent = String(totalStars);
          if (pawLangEl) pawLangEl.textContent = topLang;
          if (latestOrgRepo && pawLatestLink && pawLatestText) {
            pawLatestLink.href = latestOrgRepo.html_url;
            const langPrefix = latestOrgRepo.language ? `${latestOrgRepo.language} · ` : '';
            pawLatestText.textContent = `${latestOrgRepo.name} (${langPrefix}${formatPushDate(latestOrgRepo.pushed_at)})`;
          }
        } else if (orgReposRes.value.status === 403 || orgReposRes.value.status === 429) {
          rateLimited = true;
        }
      }

      const orgCountText = orgRepoCount !== null ? String(orgRepoCount) : '—';
      if (orgReposVal) orgReposVal.textContent = orgCountText;
      if (pawReposEl) pawReposEl.textContent = orgCountText;

      if (!anyOk) {
        if (reposVal) reposVal.textContent = '—';
        if (followersVal) followersVal.textContent = '—';
        if (orgReposVal) orgReposVal.textContent = '—';
        if (pawReposEl) pawReposEl.textContent = '—';
        if (pawStarsEl) pawStarsEl.textContent = '—';
        if (pawLangEl) pawLangEl.textContent = '—';
        if (latestRepoLink) latestRepoLink.href = `https://github.com/${username}`;
        if (latestRepoName) {
          latestRepoName.textContent = rateLimited
            ? 'Rate limit reached'
            : 'Unable to load right now';
        }
        if (latestRepoMeta) {
          latestRepoMeta.textContent = `Open github.com/${username} or retry.`;
        }
        if (pawLatestText) {
          pawLatestText.textContent = rateLimited ? 'Rate limit reached' : 'Unavailable right now';
        }
        if (statusEl) {
          statusEl.textContent = rateLimited ? 'Rate-limited' : 'Offline';
          statusEl.dataset.state = 'offline';
        }
      } else {
        if (statusEl) {
          statusEl.textContent = rateLimited ? 'Partial' : 'Live';
          statusEl.dataset.state = rateLimited ? 'offline' : 'live';
        }
        document.dispatchEvent(new CustomEvent('github:data-updated'));
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = 'Offline';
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
  const tracks = PORTFOLIO_DATA.playlist;
  if (tracks.length === 0) return;

  const titleEl = document.getElementById('np-track-title');
  const artistEl = document.getElementById('np-track-artist');
  const indexEl = document.getElementById('np-track-index');
  const prevBtn = document.getElementById('np-prev-btn');
  const nextBtn = document.getElementById('np-next-btn');
  const playBtn = document.getElementById('np-play-btn');
  const eqWrap = document.getElementById('np-equalizer');
  const progressFill = document.getElementById('np-progress-fill');
  const elapsedEl = document.getElementById('np-elapsed');
  const totalEl = document.getElementById('np-total');
  const progressTrack = document.getElementById('np-progress-track');

  let currentIndex = 0;
  let elapsed = tracks[0].initialElapsedSeconds ?? 0;
  let isPlaying = true;

  function renderTrackMeta(): void {
    const active = tracks[currentIndex];
    if (titleEl) titleEl.textContent = active.track;
    if (artistEl) artistEl.textContent = active.artist;
    if (indexEl) {
      indexEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(tracks.length).padStart(2, '0')}`;
    }
    if (totalEl) totalEl.textContent = formatClock(active.durationSeconds);
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuemax', String(active.durationSeconds));
    }
  }

  function syncUI(): void {
    const duration = tracks[currentIndex].durationSeconds;
    const ratio = Math.min(1, Math.max(0, elapsed / duration));
    if (progressFill) progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (elapsedEl) elapsedEl.textContent = formatClock(elapsed);
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuenow', String(elapsed));
      progressTrack.setAttribute('aria-valuetext', `${formatClock(elapsed)} of ${formatClock(duration)}`);
    }
    if (playBtn) {
      playBtn.textContent = isPlaying ? 'Pause' : 'Play';
      playBtn.setAttribute('aria-pressed', String(isPlaying));
    }
    eqWrap?.classList.toggle('is-playing', isPlaying);
  }

  function switchTrack(delta: number): void {
    currentIndex = (currentIndex + delta + tracks.length) % tracks.length;
    elapsed = 0;
    isPlaying = true;
    renderTrackMeta();
    syncUI();
    triggerHaptic(8);
  }

  prevBtn?.addEventListener('click', () => switchTrack(-1));
  nextBtn?.addEventListener('click', () => switchTrack(1));

  playBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    syncUI();
    triggerHaptic(8);
  });

  progressTrack?.addEventListener('click', (e: MouseEvent) => {
    const rect = progressTrack.getBoundingClientRect();
    if (rect.width <= 0) return;
    const duration = tracks[currentIndex].durationSeconds;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    elapsed = Math.floor(ratio * duration);
    syncUI();
  });

  progressTrack?.addEventListener('keydown', (e: KeyboardEvent) => {
    const duration = tracks[currentIndex].durationSeconds;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      elapsed = Math.min(duration, elapsed + 5);
      syncUI();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      elapsed = Math.max(0, elapsed - 5);
      syncUI();
    }
  });

  renderTrackMeta();
  syncUI();

  window.setInterval(() => {
    if (!isPlaying) return;
    const duration = tracks[currentIndex].durationSeconds;
    if (elapsed + 1 >= duration) {
      currentIndex = (currentIndex + 1) % tracks.length;
      elapsed = 0;
      renderTrackMeta();
    } else {
      elapsed += 1;
    }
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

  function setVisualState(state: 'ready' | 'error'): void {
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

  if (img.complete && img.naturalWidth === 0) {
    setVisualState('error');
  }

  retryBtn?.addEventListener('click', () => {
    triggerHaptic(8);
    setVisualState('ready');
    img.src = `${darkSvgUrl}?t=${Date.now()}`;
  });
}
