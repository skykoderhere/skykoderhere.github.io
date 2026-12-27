/**
 * Sticky 3-Zone Top Bar with Embedded Scroll Progress Ruler & Mobile Dropdown Menu
 * [Brand wordmark] — [5 single-line links] — [1 primary action + compact mobile menu toggle]
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';

export function renderNavbar(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'site-header';

  header.innerHTML = `
    <div class="site-header-inner">
        <a href="#top" class="brand-mark" aria-label="Biswanath Das homepage">sky.</a>

        <nav class="site-nav" aria-label="Primary navigation">
            <a href="#contributions" class="site-nav-link">Activity</a>
            <a href="#stack" class="site-nav-link">Stack</a>
            <a href="#pawjects" class="site-nav-link">Pawjects</a>
            <a href="#certificates" class="site-nav-link">Certificates</a>
            <a href="#connect" class="site-nav-link">Connect</a>
        </nav>

        <div class="header-actions">
            <a
                href="${PORTFOLIO_DATA.profile.telegramUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="nb-button nb-button-yellow nb-button-sm"
            >
                <span>Telegram</span>
                <span aria-hidden="true">↗</span>
            </a>

            <button
                type="button"
                class="nb-button nb-button-white nb-button-sm mobile-menu-btn"
                id="mobile-menu-btn"
                aria-expanded="false"
                aria-controls="mobile-menu-panel"
                aria-label="Open navigation menu"
            >
                <span class="mobile-menu-btn-label">Menu</span>
            </button>
        </div>

        <div class="scroll-ruler" aria-hidden="true">
            <div class="scroll-ruler-fill" id="scroll-ruler-fill"></div>
        </div>
    </div>

    <nav class="mobile-menu-panel" id="mobile-menu-panel" aria-label="Mobile navigation" hidden>
        <a href="#contributions" class="mobile-menu-link" data-mobile-nav>Activity</a>
        <a href="#stack" class="mobile-menu-link" data-mobile-nav>Stack</a>
        <a href="#pawjects" class="mobile-menu-link" data-mobile-nav>Pawjects</a>
        <a href="#certificates" class="mobile-menu-link" data-mobile-nav>Certificates</a>
        <a href="#connect" class="mobile-menu-link" data-mobile-nav>Connect</a>
    </nav>
  `;

  return header;
}
