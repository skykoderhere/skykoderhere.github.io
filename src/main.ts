/**
 * skye | Neo-Brutalist Bento Grid Portfolio
 * Main TypeScript Entry Point
 */

import { injectStyles } from './ui/styles.js';
import { mountApplication } from './ui/layout.js';
import {
  initContributionSnake,
  initGitHubTelemetry,
  initNowPlayingWidget
} from './githubTelemetry.js';
import { initHaptics } from './haptics.js';

export function initApp(): void {
  injectStyles();
  mountApplication('app');
  initNowPlayingWidget();
  initGitHubTelemetry();
  initContributionSnake();
  initHaptics();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
