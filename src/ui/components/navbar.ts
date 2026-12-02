/**
 * Standalone 3-Zone Top Bar
 * [Brand wordmark] — [4 single-line links] — [1 primary action]
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';

export function renderNavbar(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'site-header';

  header.innerHTML = `
    <div class="site-header-inner">
        <a href="#top" class="brand-mark" aria-label="Biswanath Das homepage">skye.</a>

        <nav class="site-nav" aria-label="Primary navigation">
            <a href="#contributions" class="site-nav-link">Activity</a>
            <a href="#stack" class="site-nav-link">Stack</a>
            <a href="#projects" class="site-nav-link">Projects</a>
            <a href="#pawjects" class="site-nav-link">Pawjects</a>
            <a href="#connect" class="site-nav-link">Connect</a>
        </nav>

        <a
            href="${PORTFOLIO_DATA.profile.telegramUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="nb-button nb-button-yellow nb-button-sm"
        >
            <span>Telegram</span>
            <span aria-hidden="true">↗</span>
        </a>
    </div>
  `;

  return header;
}
