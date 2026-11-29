/**
 * Haptic Feedback Engine
 * Leverages the mobile Vibration API for crisp micro-tactile responses
 */

export function triggerHaptic(intensity: number = 8): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(intensity);
    } catch {
      // Ignore vibration error on unsupported hardware
    }
  }
}

export function initHaptics(): void {
  const interactiveElements = document.querySelectorAll<HTMLElement>(
    'a, button'
  );

  interactiveElements.forEach((el) => {
    el.addEventListener('click', () => triggerHaptic(8));
  });
}
