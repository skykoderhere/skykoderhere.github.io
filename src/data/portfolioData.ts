/**
 * skye | Strictly Extracted Repository Data
 * Zero invented metrics, zero hype copy, zero placeholder links.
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
    repo: 'skykoderhere/skykoderhere',
    branch: 'output',
    workflowName: 'Generate Contribution Snake',
    workflowPath: '.github/workflows/snake.yml',
    workflowUrl: 'https://github.com/skykoderhere/skykoderhere/actions/workflows/snake.yml',
    workflowFileUrl:
      'https://github.com/skykoderhere/skykoderhere/blob/main/.github/workflows/snake.yml',
    darkSvgUrl:
      'https://raw.githubusercontent.com/skykoderhere/skykoderhere/output/github-contribution-grid-snake-dark.svg',
    lightSvgUrl:
      'https://raw.githubusercontent.com/skykoderhere/skykoderhere/output/github-contribution-grid-snake.svg',
    scheduleNote: 'Updated every 12h via snake.yml',
    aspectWidth: 880,
    aspectHeight: 192
  } as ContributionSnakeConfig,
  profile: {
    fullName: 'Biswanath Das',
    alias: 'Sky',
    handle: '@skykoderhere',
    location: 'West Bengal, India',
    availability: 'Available for remote development and collaborations',
    role: 'Founder & Lead Developer at Pawjects',
    summary:
      '19-year-old developer working on Android app modifications, lightweight web applications, PWAs, and Telegram automation bots. I maintain open-source tools and media clients under the Pawjects organisation.',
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
    name: 'Pawjects Organisation',
    role: 'Founder & Lead Developer',
    description:
      'Open-source group hosting my Android mods, media players, and browser-based developer tools.',
    hubUrl: 'https://pawjects.github.io/',
    orgUrl: 'https://github.com/pawjects'
  },
  stackGroups: [
    {
      label: 'Languages',
      items: ['Java', 'Kotlin', 'JavaScript', 'Python', 'HTML', 'CSS']
    },
    {
      label: 'Android & Reverse Engineering',
      items: ['Android SDK', 'Smali', 'Material You']
    },
    {
      label: 'Web, Backend & Bots',
      items: ['Node.js', 'Express', 'Firebase', 'PWA', 'Telegram API']
    },
    {
      label: 'Environment & Tooling',
      items: ['Linux', 'Termux', 'Git']
    }
  ] as StackGroup[],
  projects: [
    {
      id: 'pawgram',
      title: 'PawGram',
      category: 'Android Mod',
      description:
        'Modified Instagram client for Android adding iOS emoji rendering, cleaner typography overrides, and Material You theming.',
      tags: ['Android', 'Smali', 'Material You'],
      repoUrl: 'https://github.com/pawjects/PawGram',
      spanClass: 'proj-wide',
      surface: 'yellow'
    },
    {
      id: 'pawtify',
      title: 'Pawtify',
      category: 'Web Audio Client',
      description:
        'Browser music player backed by PipedAPI with a dark Spotify-style playback interface.',
      tags: ['JavaScript', 'PipedAPI', 'Web App'],
      repoUrl: 'https://github.com/pawjects/Pawtify',
      liveUrl: 'https://pawtify-meow.vercel.app',
      liveLabel: 'Live App',
      spanClass: 'proj-narrow',
      surface: 'white'
    },
    {
      id: 'pawtube',
      title: 'PawTube',
      category: 'Media Player',
      description:
        'Lightweight, distraction-free Android video player focused on direct playback without feed clutter.',
      tags: ['Android', 'Video', 'Streaming'],
      repoUrl: 'https://github.com/pawjects/PawTube',
      spanClass: 'proj-narrow',
      surface: 'paper'
    },
    {
      id: 'pawide',
      title: 'PawIDE',
      category: 'In-Browser Sandbox',
      description:
        'Client-side HTML, CSS, and JavaScript editor and live preview sandbox running directly in the browser.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      repoUrl: 'https://github.com/pawjects/PawIDE',
      liveUrl: 'https://pawjects.github.io/PawIDE/',
      liveLabel: 'Open IDE',
      spanClass: 'proj-wide',
      surface: 'white'
    }
  ] as ProjectItem[],
  connectLinks: [
    {
      id: 'github',
      name: 'GitHub',
      detail: 'github.com/skykoderhere',
      url: 'https://github.com/skykoderhere',
      variant: 'dark'
    },
    {
      id: 'telegram',
      name: 'Telegram',
      detail: 't.me/skykoderhere',
      url: 'https://t.me/skykoderhere',
      variant: 'blue'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      detail: 'linkedin.com/in/skykoderhere',
      url: 'https://linkedin.com/in/skykoderhere',
      variant: 'white'
    },
    {
      id: 'email',
      name: 'Email',
      detail: 'skykoderhere@gmail.com',
      url: 'mailto:skykoderhere@gmail.com',
      variant: 'yellow'
    },
    {
      id: 'pawjects-org',
      name: 'Pawjects Org',
      detail: 'github.com/pawjects',
      url: 'https://github.com/pawjects',
      variant: 'white'
    },
    {
      id: 'pawjects-hub',
      name: 'Pawjects Hub',
      detail: 'pawjects.github.io',
      url: 'https://pawjects.github.io/',
      variant: 'white'
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      detail: 'skye.is-a.dev',
      url: 'https://skye.is-a.dev',
      variant: 'white'
    },
    {
      id: 'twitter',
      name: 'Twitter / X',
      detail: 'x.com/skykoderhere',
      url: 'https://x.com/skykoderhere',
      variant: 'white'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      detail: 'instagram.com/skykoderhere',
      url: 'https://www.instagram.com/skykoderhere',
      variant: 'white'
    },
    {
      id: 'linktree',
      name: 'Linktree',
      detail: 'linktr.ee/skykoderhere',
      url: 'https://linktr.ee/skykoderhere',
      variant: 'white'
    },
    {
      id: 'buymeacoffee',
      name: 'Buy Me a Coffee',
      detail: 'buymeacoffee.com/skykoderhere',
      url: 'https://buymeacoffee.com/skykoderhere',
      variant: 'white'
    }
  ] as ConnectLink[],
  footer: {
    heading: 'Links & Contact',
    note: 'Direct messages on Telegram or email are the fastest way to reach me regarding remote work, Android engineering, or open-source projects.',
    copyright: '© 2026 Biswanath Das (Sky) · skye.is-a.dev'
  }
};
