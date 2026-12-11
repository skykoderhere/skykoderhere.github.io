/**
 * Compact 48px Sticky Swiss Top Bar
 * Left: skye. — Right: [PROJECTS] [STACK] [CONTACT] + @skykoderhere Telegram link
 */

import { PORTFOLIO_DATA } from '../../data/portfolioData.js';

export function renderNavbar(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'site-header';

  header.innerHTML = `
    <div class="site-header-inner">
        <a href="#top" class="brand-mark" aria-label="Biswanath Das homepage">skye.</a>

        <div class="header-right">
            <nav class="site-nav" aria-label="Primary navigation">
                <a href="#projects" class="site-nav-link">[PROJECTS]</a>
                <a href="#stack" class="site-nav-link">[STACK]</a>
                <a href="#contact" class="site-nav-link">[CONTACT]</a>
            </nav>

            <span class="header-divider" aria-hidden="true"></span>

            <a
                href="${PORTFOLIO_DATA.profile.telegramUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="header-handle-link"
                aria-label="Message @skykoderhere on Telegram"
            >
                <span>${PORTFOLIO_DATA.profile.handle}</span>
                <span aria-hidden="true">↗</span>
            </a>
        </div>
    </div>
  `;

  return header;
}
