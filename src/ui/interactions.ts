/**
 * Interactive Portfolio Controllers
 * - Scroll Progress Ruler (rAF + transform: scaleX)
 * - Active Navigation Highlighting (desktop + mobile links)
 * - Compact Mobile Dropdown Menu (outside click, ESC, link click)
 * - Expandable Project Captions (inline disclosure with live repo stats)
 */

import { triggerHaptic } from '../haptics.js';

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initScrollProgressRuler(): void {
  const fill = document.getElementById('scroll-ruler-fill');
  if (!fill) return;

  let rafPending = false;

  const updateProgress = (): void => {
    rafPending = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
  };

  const scheduleUpdate = (): void => {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateProgress);
    }
  };

  updateProgress();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
}

export function initActiveNavTracking(): void {
  const allNavLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('.site-nav-link, .mobile-menu-link')
  );
  const sectionIds = Array.from(
    new Set(
      allNavLinks
        .map((link) => link.getAttribute('href')?.replace(/^#/, ''))
        .filter((id): id is string => Boolean(id))
    )
  );
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length === 0 || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeId = entry.target.id;
        for (const link of allNavLinks) {
          const isCurrent = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('is-active', isCurrent);
          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        }
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  );

  for (const section of sections) {
    observer.observe(section);
  }
}

export function initMobileMenu(): void {
  const menuBtn = document.getElementById('mobile-menu-btn') as HTMLButtonElement | null;
  const menuPanel = document.getElementById('mobile-menu-panel');
  const labelEl = menuBtn?.querySelector<HTMLElement>('.mobile-menu-btn-label');

  if (!menuBtn || !menuPanel) return;

  const setOpen = (isOpen: boolean): void => {
    menuPanel.hidden = !isOpen;
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (labelEl) {
      labelEl.textContent = isOpen ? 'Close' : 'Menu';
    }
  };

  menuBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const nextOpen = Boolean(menuPanel.hidden);
    setOpen(nextOpen);
    triggerHaptic(8);
  });

  menuPanel.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false);
    });
  });

  document.addEventListener('click', (event) => {
    if (menuPanel.hidden) return;
    const target = event.target as Node | null;
    if (target && !menuPanel.contains(target) && !menuBtn.contains(target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && !menuPanel.hidden) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && !menuPanel.hidden) {
      setOpen(false);
    }
  }, { passive: true });
}

export function initExpandableProjects(): void {
  const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-caption-toggle]'));

  for (const toggle of toggles) {
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    const card = toggle.closest<HTMLElement>('.project-cell');
    const wordEl = toggle.querySelector<HTMLElement>('.caption-state-word');

    if (!panel) continue;

    toggle.addEventListener('click', () => {
      const nextExpanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(nextExpanded));
      panel.hidden = !nextExpanded;
      card?.classList.toggle('is-expanded', nextExpanded);
      if (wordEl) {
        wordEl.textContent = nextExpanded ? 'Less' : 'More';
      }
      if (nextExpanded && !prefersReducedMotion()) {
        panel.classList.remove('is-opening');
        void panel.offsetWidth;
        panel.classList.add('is-opening');
      }
      triggerHaptic(8);
    });
  }
}
