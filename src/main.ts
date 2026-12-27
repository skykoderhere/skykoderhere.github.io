/**
 * sky | Neo-Brutalist Bento Grid Portfolio
 * Main TypeScript Entry Point
 */

import { injectStyles } from './ui/styles.js';
import { mountApplication } from './ui/layout.js';
import {
  initContributionSnake,
  initGitHubTelemetry,
  initNowPlayingWidget
} from './githubTelemetry.js';
import {
  initActiveNavTracking,
  initExpandableProjects,
  initMobileMenu,
  initScrollProgressRuler
} from './ui/interactions.js';
import { initHaptics } from './haptics.js';

export function initApp(): void {
  injectStyles();
  mountApplication('app');
  initNowPlayingWidget();
  initGitHubTelemetry();
  initContributionSnake();
  initScrollProgressRuler();
  initActiveNavTracking();
  initMobileMenu();
  initExpandableProjects();
  initHaptics();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
