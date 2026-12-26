/**
 * Interactive Portfolio Controllers
 * - Scroll Progress Ruler (rAF + transform: scaleX)
 * - Active Navigation Highlighting (desktop + mobile links)
 * - Compact Mobile Dropdown Menu (outside click, ESC, link click)
 * - Tabbed Stack Section (tablist with keyboard navigation & live count)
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

export function initStackTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-stack-tab]'));
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-stack-group]'));
  const grid = document.getElementById('stack-panel-grid');
  const countEl = document.getElementById('stack-count-readout');

  if (tabs.length === 0 || groups.length === 0) return;

  const animateReveal = (el: HTMLElement): void => {
    if (prefersReducedMotion()) return;
    el.classList.remove('is-switching');
    void el.offsetWidth;
    el.classList.add('is-switching');
  };

  const applyTab = (tabId: string, shouldFocus: boolean, animate: boolean): void => {
    let visibleItems = 0;

    for (const tab of tabs) {
      const selected = tab.dataset.stackTab === tabId;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && shouldFocus) {
        tab.focus();
      }
    }

    if (grid) {
      grid.dataset.mode = tabId === 'all' ? 'all' : 'single';
    }

    for (const group of groups) {
      const show = tabId === 'all' || group.dataset.stackGroup === tabId;
      group.hidden = !show;
      if (show) {
        visibleItems += group.querySelectorAll('.stack-cell').length;
        if (animate) animateReveal(group);
      }
    }

    if (countEl) {
      countEl.textContent =
        tabId === 'all'
          ? `Showing all ${visibleItems} items`
          : `Showing ${visibleItems} items`;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.stackTab;
      if (!id) return;
      applyTab(id, false, true);
      triggerHaptic(8);
    });

    tab.addEventListener('keydown', (event: KeyboardEvent) => {
      let nextIndex = -1;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex >= 0) {
        event.preventDefault();
        const nextId = tabs[nextIndex].dataset.stackTab;
        if (nextId) {
          applyTab(nextId, true, true);
        }
      }
    });
  });

  applyTab('all', false, false);
}

