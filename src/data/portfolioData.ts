/**
 * skye | Portfolio Data
 * Preserves full profile details, live personal & Pawjects org GitHub endpoints, curated playlist, and all 6 Pawjects entries.
 */

import type {
  ConnectLink,
  ContributionSnakeConfig,
  ProjectItem,
  StackGroup,
  TrackItem
} from '../types.js';

export const PORTFOLIO_DATA = {
  githubUsername: 'skykoderhere',
  githubOrgName: 'pawjects',
  contributionSnake: {
    darkSvgUrl:
      'https://raw.githubusercontent.com/skykoderhere/skykoderhere/output/github-contribution-grid-snake-dark.svg',
    aspectWidth: 880,
    aspectHeight: 192
  } as ContributionSnakeConfig,
  profile: {
    fullName: 'Biswanath Das',
    alias: 'sky',
    handle: '@skykoderhere',
    location: 'West Bengal, India',
    availability: 'Open to remote work and collaborations.',
    role: 'Founder & Lead Developer · Pawjects',
    summary:
      '19yo developer building Android mods, web apps, PWAs, and Telegram bots under Pawjects.',
    motto: 'Code hard. Live slow.',
    avatar: 'assets/avatar.png',
    telegramUrl: 'https://t.me/skykoderhere',
    email: 'skykoderhere@gmail.com',
    portfolioUrl: 'https://skye.is-a.dev',
    githubUrl: 'https://github.com/skykoderhere'
  },
  playlist: [
    {
      track: 'Gone, Gone, Gone',
      artist: 'Phillip Phillips',
      durationSeconds: 209,
      initialElapsedSeconds: 98
    },
    {
      track: 'Midnight City',
      artist: 'M83',
      durationSeconds: 243
    },
    {
      track: 'Sunflower',
      artist: 'Post Malone & Swae Lee',
      durationSeconds: 158
    },
    {
      track: 'Feel Good Inc.',
      artist: 'Gorillaz',
      durationSeconds: 222
    }
  ] as TrackItem[],
  pawjects: {
    name: 'Pawjects',
    role: 'Founder & Lead Developer · est. 2025',
    description:
      'Open-source org founded in 2025, formerly PawDevs.',
    hubUrl: 'https://pawjects.github.io/',
    orgUrl: 'https://github.com/pawjects'
  },
  stackGroups: [
    {
      id: 'languages',
      label: 'Languages',
      shortLabel: 'Languages',
      items: ['Java', 'Kotlin', 'JavaScript', 'Python', 'HTML', 'CSS']
    },
    {
      id: 'android',
      label: 'Android & Reverse Engineering',
      shortLabel: 'Android & RE',
      items: ['Android SDK', 'Smali', 'Material You']
    },
    {
      id: 'web-bots',
      label: 'Web, Backend & Bots',
      shortLabel: 'Web & Bots',
      items: ['Node.js', 'Express', 'Firebase', 'PWA', 'Telegram API']
    },
    {
      id: 'environment',
      label: 'Environment & Tooling',
      shortLabel: 'Environment',
      items: ['Linux', 'Termux', 'Git']
    }
  ] as StackGroup[],
  projects: [
    {
      id: 'pawjects',
      index: '01',
      title: 'Pawjects',
      category: 'Core',
      description:
        'Open-source ecosystem founded in 2025 (formerly PawDevs).',
      overview:
        'Pawjects is the umbrella organisation founded in 2025 (formerly PawDevs) that consolidates open-source Android client modifications, lightweight web applications, PWAs, and Telegram automation bots under one roof.',
      tags: ['Open Source', 'Est. 2025'],
      specs: [
        { label: 'Name history', value: 'PawDevs -> Pawjects (2025)' },
        { label: 'Scope', value: 'Android mods, web apps, PWAs, Telegram bots' },
        { label: 'Organisation', value: 'github.com/pawjects' },
        { label: 'Telegram', value: '@pawjects' }
      ],
      liveUrl: 'https://pawjects.github.io',
      liveLabel: 'Site',
      repoUrl: 'https://github.com/pawjects',
      repoLabel: 'GitHub',
      handleLabel: 'Telegram: @pawjects',
      spanClass: 'proj-narrow',
      surface: 'paper'
    },
    {
      id: 'pawgram',
      index: '02',
      title: 'PawGram',
      category: 'Android & Bots',
      description:
        'Modified Android Instagram forks (PawGram, PawGram CI, PawGram X) built on Instafel patcher core.',
      overview:
        'A family of modified Android Instagram client forks (PawGram, PawGram CI, and PawGram X). PawGram CI builds unclone armeabi-v7a and arm64-v8a APKs on top of the Instafel patcher core, exposing Developer Options and Metaconfig overrides via an injected Document Provider.',
      tags: ['Android', 'Smali', 'Instafel'],
      specs: [
        { label: 'Variants', value: 'PawGram, PawGram CI, PawGram X' },
        { label: 'Build type', value: 'Unclone APK (armeabi-v7a / arm64-v8a)' },
        { label: 'Patcher core', value: 'Instafel patcher core' },
        { label: 'Overrides', value: 'Developer Options & Metaconfig via injected Document Provider' },
        { label: 'Telegram', value: '@pawgramapp' }
      ],
      liveUrl: 'https://pawgram-meow.vercel.app',
      liveLabel: 'Site',
      repoUrl: 'https://github.com/pawjects/PawGram',
      repoLabel: 'Releases',
      githubRepoName: 'PawGram',
      handleLabel: 'Telegram: @pawgramapp',
      spanClass: 'proj-wide',
      surface: 'yellow'
    },
    {
      id: 'pawtify',
      index: '03',
      title: 'Pawtify',
      category: 'Web & PWA',
      description:
        'AMOLED-dark music PWA with Material 3 UI, synced lyrics, gestures, and a Python CLI client.',
      overview:
        'A compact AMOLED-dark music PWA featuring Material 3 styling, Spotify-inspired green accents, synced lyrics, and touch gestures. Ships alongside a Python CLI client distributed through pawtify.py and install.sh.',
      tags: ['PWA', 'Material 3', 'Python CLI'],
      specs: [
        { label: 'Format', value: 'Progressive Web App + Python CLI client' },
        { label: 'UI design', value: 'Compact AMOLED-dark Material 3' },
        { label: 'Features', value: 'Synced lyrics, gestures, Spotify-inspired accents' },
        { label: 'CLI files', value: 'pawtify.py, install.sh' }
      ],
      liveUrl: 'https://pawtify-meow.vercel.app',
      liveLabel: 'Live App',
      githubRepoName: 'Pawtify',
      spanClass: 'proj-wide',
      surface: 'white'
    },
    {
      id: 'pawdownloader',
      index: '04',
      title: 'PawDownloader',
      category: 'Android & Bots',
      description:
        'Integrated Telegram bot inside PawGram for downloading posts and reels. No standalone repo.',
      overview:
        'Companion Telegram bot integrated directly into PawGram workflows for fetching Instagram and PawGram posts and reels. Distributed as part of the PawGram experience rather than a standalone public repository.',
      tags: ['Telegram Bot', 'Companion'],
      specs: [
        { label: 'Integration', value: 'Built directly into PawGram workflows' },
        { label: 'Purpose', value: 'Download Instagram and PawGram posts and reels' },
        { label: 'Repository', value: 'No standalone repository' },
        { label: 'Bot handle', value: '@PawDownloaderRobot' }
      ],
      handleLabel: 'Bot: @PawDownloaderRobot',
      spanClass: 'proj-narrow',
      surface: 'paper'
    },
    {
      id: 'pawtube',
      index: '05',
      title: 'PawTube',
      category: 'Web & PWA',
      description:
        'Web app in the Pawjects ecosystem.',
      overview:
        'Web application published as part of the Pawjects open-source ecosystem and hosted at pawtube-meow.vercel.app.',
      tags: ['Web App', 'Pawjects'],
      specs: [
        { label: 'Category', value: 'Web & PWA' },
        { label: 'Ecosystem', value: 'Pawjects' },
        { label: 'Live URL', value: 'pawtube-meow.vercel.app' }
      ],
      liveUrl: 'https://pawtube-meow.vercel.app',
      liveLabel: 'Live App',
      githubRepoName: 'PawTube',
      spanClass: 'proj-half',
      surface: 'white'
    },
    {
      id: 'pawide',
      index: '06',
      title: 'PawIDE',
      category: 'Web & PWA',
      description:
        'Web IDE in the Pawjects ecosystem.',
      overview:
        'Browser-based Web IDE project in the Pawjects ecosystem, deployed at pawide-meow.vercel.app.',
      tags: ['Web IDE', 'Pawjects'],
      specs: [
        { label: 'Category', value: 'Web & PWA' },
        { label: 'Ecosystem', value: 'Pawjects' },
        { label: 'Live URL', value: 'pawide-meow.vercel.app' }
      ],
      liveUrl: 'https://pawide-meow.vercel.app',
      liveLabel: 'Open IDE',
      githubRepoName: 'PawIDE',
      spanClass: 'proj-half',
      surface: 'paper'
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
      id: 'google-dev',
      name: 'Google Dev',
      detail: 'me.developers.google.com/u/skye',
      url: 'https://me.developers.google.com/u/skye',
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
    note: 'Email or Telegram is the fastest way to reach me.',
    copyright: '© 2026 Biswanath Das · skye.is-a.dev'
  }
};
