/**
 * skye | Strictly Extracted Repository Data
 * Preserves every exact project, stat endpoint, and link.
 */

import type {
  ConnectLink,
  ContributionSnakeConfig,
  ProjectItem,
  StackGroup
} from '../types.js';

export const PORTFOLIO_DATA = {
  githubUsername: 'skykoderhere',
  contributionSnake: {
    darkSvgUrl:
      'https://raw.githubusercontent.com/skykoderhere/skykoderhere/output/github-contribution-grid-snake-dark.svg',
    aspectWidth: 880,
    aspectHeight: 192
  } as ContributionSnakeConfig,
  profile: {
    fullName: 'Biswanath Das',
    alias: 'Sky',
    handle: '@skykoderhere',
    monogram: 'BD // SKYE',
    location: 'West Bengal, India',
    availability: 'OPEN TO REMOTE WORK',
    role: 'Founder & Lead Developer at Pawjects',
    summary:
      '19-year-old developer building Android app modifications, lightweight web applications, PWAs, and Telegram automation bots under the Pawjects organisation.',
    motto: 'Code hard. Live slow.',
    avatar: 'assets/avatar.png',
    telegramUrl: 'https://t.me/skykoderhere',
    email: 'skykoderhere@gmail.com',
    portfolioUrl: 'https://skye.is-a.dev',
    githubUrl: 'https://github.com/skykoderhere'
  },
  nowPlaying: {
    track: 'Gone, Gone, Gone',
    artist: 'Phillip Phillips',
    durationSeconds: 209,
    initialElapsedSeconds: 98
  },
  pawjects: {
    name: 'PAWJECTS ORGANISATION',
    role: 'FOUNDER & LEAD DEV',
    description:
      'Open-source group hosting my Android mods, media players, and browser-based developer tools.',
    hubUrl: 'https://pawjects.github.io/',
    orgUrl: 'https://github.com/pawjects'
  },
  stackGroups: [
    {
      label: 'LANGUAGES',
      items: ['Java', 'Kotlin', 'JavaScript', 'Python', 'HTML', 'CSS']
    },
    {
      label: 'ANDROID / RE',
      items: ['Android SDK', 'Smali', 'Material You']
    },
    {
      label: 'WEB & BOTS',
      items: ['Node.js', 'Express', 'Firebase', 'PWA', 'Telegram API']
    },
    {
      label: 'ENV',
      items: ['Linux', 'Termux', 'Git']
    }
  ] as StackGroup[],
  projects: [
    {
      id: 'pawgram',
      title: 'PawGram',
      category: 'ANDROID MOD',
      description:
        'Modified Instagram client for Android adding iOS emoji rendering, cleaner typography overrides, and Material You theming.',
      tags: ['Android', 'Smali', 'Material You'],
      repoUrl: 'https://github.com/pawjects/PawGram'
    },
    {
      id: 'pawtify',
      title: 'Pawtify',
      category: 'WEB AUDIO CLIENT',
      description:
        'Browser music player backed by PipedAPI with a dark Spotify-style playback interface.',
      tags: ['JavaScript', 'PipedAPI', 'Web App'],
      repoUrl: 'https://github.com/pawjects/Pawtify',
      liveUrl: 'https://pawtify-meow.vercel.app',
      liveLabel: 'Live App'
    },
    {
      id: 'pawtube',
      title: 'PawTube',
      category: 'MEDIA PLAYER',
      description:
        'Lightweight, distraction-free Android video player focused on direct playback without feed clutter.',
      tags: ['Android', 'Video', 'Streaming'],
      repoUrl: 'https://github.com/pawjects/PawTube'
    },
    {
      id: 'pawide',
      title: 'PawIDE',
      category: 'IN-BROWSER SANDBOX',
      description:
        'Client-side HTML, CSS, and JavaScript editor and live preview sandbox running directly in the browser.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      repoUrl: 'https://github.com/pawjects/PawIDE',
      liveUrl: 'https://pawjects.github.io/PawIDE/',
      liveLabel: 'Open IDE'
    }
  ] as ProjectItem[],
  connectLinks: [
    {
      id: 'github',
      name: 'GitHub',
      detail: 'github.com/skykoderhere',
      url: 'https://github.com/skykoderhere'
    },
    {
      id: 'telegram',
      name: 'Telegram',
      detail: 't.me/skykoderhere',
      url: 'https://t.me/skykoderhere'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      detail: 'linkedin.com/in/skykoderhere',
      url: 'https://linkedin.com/in/skykoderhere'
    },
    {
      id: 'email',
      name: 'Email',
      detail: 'skykoderhere@gmail.com',
      url: 'mailto:skykoderhere@gmail.com'
    },
    {
      id: 'pawjects-org',
      name: 'Pawjects Org',
      detail: 'github.com/pawjects',
      url: 'https://github.com/pawjects'
    },
    {
      id: 'pawjects-hub',
      name: 'Pawjects Hub',
      detail: 'pawjects.github.io',
      url: 'https://pawjects.github.io/'
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      detail: 'skye.is-a.dev',
      url: 'https://skye.is-a.dev'
    },
    {
      id: 'twitter',
      name: 'Twitter / X',
      detail: 'x.com/skykoderhere',
      url: 'https://x.com/skykoderhere'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      detail: 'instagram.com/skykoderhere',
      url: 'https://www.instagram.com/skykoderhere'
    },
    {
      id: 'linktree',
      name: 'Linktree',
      detail: 'linktr.ee/skykoderhere',
      url: 'https://linktr.ee/skykoderhere'
    },
    {
      id: 'buymeacoffee',
      name: 'Buy Me a Coffee',
      detail: 'buymeacoffee.com/skykoderhere',
      url: 'https://buymeacoffee.com/skykoderhere'
    }
  ] as ConnectLink[],
  footer: {
    heading: 'CONTACT & INDEX',
    note: 'Direct messages on Telegram or email are the fastest way to reach me regarding remote work, Android engineering, or open-source projects.',
    copyright: '© 2026 Biswanath Das (Sky) · skye.is-a.dev'
  }
};
