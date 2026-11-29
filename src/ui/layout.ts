/**
 * App Layout Assembler
 * Standalone full-bleed website directly on the viewport — zero wrappers or mockups
 */

import { renderNavbar } from './components/navbar.js';
import { renderBentoPortfolio } from './components/bentoGrid.js';

export function mountApplication(rootId: string = 'app'): void {
  const root = document.getElementById(rootId) || document.body;
  root.innerHTML = '';

  root.appendChild(renderNavbar());
  root.appendChild(renderBentoPortfolio());
}
