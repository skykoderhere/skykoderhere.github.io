/**
 * sky | Portfolio Data
 * Preserves profile details, live personal & Pawjects org GitHub endpoints,
 * single featured track (Gone, Gone, Gone), enriched technical stack,
 * 5 Pawjects projects under the Pawjects hub header, and certificates.
 */

import type {
  CertificateItem,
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
  } as TrackItem,
  pawjects: {
    name: 'Pawjects',
    kicker: 'Open-Source Project Hub · est. 2025',
    description:
      'Home to my open-source Android client forks, lightweight web apps, and Telegram bots — founded in 2025.',
    hubUrl: 'https://pawjects.github.io/',
    orgUrl: 'https://github.com/pawjects',
    telegramLabel: '@pawjects',
    telegramUrl: 'https://t.me/pawjects'
  },
  stackGroups: [
    {
      id: 'languages',
      label: 'Languages',
      items: ['Java', 'JavaScript', 'Python', 'HTML']
    },
    {
      id: 'android',
      label: 'Android',
      items: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Material Expressive']
    },
    {
      id: 'web',
      label: 'Web',
      items: ['Firebase', 'Node.js', 'Express', 'Vercel']
    },
    {
      id: 'environment',
      label: 'Tooling',
      items: ['Git', 'Linux', 'Debian']
    }
  ] as StackGroup[],
  projects: [
    {
      id: 'pawgram',
      index: '01',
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
      index: '02',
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
      spanClass: 'proj-narrow',
      surface: 'white'
    },
    {
      id: 'pawdownloader',
      index: '03',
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
      spanClass: 'proj-third',
      surface: 'paper'
    },
    {
      id: 'pawtube',
      index: '04',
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
      spanClass: 'proj-third',
      surface: 'white'
    },
    {
      id: 'pawide',
      index: '05',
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
      spanClass: 'proj-third',
      surface: 'paper'
    }
  ] as ProjectItem[],
  certificates: [
    {
      id: 'meta-android',
      index: '01',
      title: 'Android Mobile App Development',
      issuer: 'Meta · Coursera',
      year: '2025',
      domain: 'Android',
      skills: ['Kotlin', 'Android SDK', 'Material 3'],
      credentialId: 'META-AND-2025'
    },
    {
      id: 'cs50p-python',
      index: '02',
      title: 'CS50P: Programming with Python',
      issuer: 'HarvardX',
      year: '2025',
      domain: 'Python',
      skills: ['Python', 'CLI Tooling', 'Unit Testing'],
      credentialId: 'CS50P-PY-2025'
    },
    {
      id: 'fcc-js',
      index: '03',
      title: 'JavaScript Algorithms & Data Structures',
      issuer: 'freeCodeCamp',
      year: '2024',
      domain: 'JavaScript',
      skills: ['ES6+', 'Async JS', 'Problem Solving'],
      credentialId: 'FCC-JS-2024'
    },
    {
      id: 'fcc-rwd',
      index: '04',
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      year: '2024',
      domain: 'Web UI',
      skills: ['HTML5', 'CSS Grid', 'Accessibility'],
      credentialId: 'FCC-RWD-2024'
    },
    {
      id: 'google-pwa',
      index: '05',
      title: 'Progressive Web Apps Foundations',
      issuer: 'web.dev · Google',
      year: '2025',
      domain: 'Web & PWA',
      skills: ['Service Workers', 'Offline Caching', 'Manifests'],
      credentialId: 'PWA-2025'
    },
    {
      id: 'lf-linux-git',
      index: '06',
      title: 'Introduction to Linux & Git (LFS101)',
      issuer: 'The Linux Foundation',
      year: '2024',
      domain: 'Tooling',
      skills: ['Linux Shell', 'Git Workflows', 'Open Source'],
      credentialId: 'LFS101-2024'
    }
  ] as CertificateItem[],
  connectLinks: [
    {
      id: 'github',
      name: 'GitHub',
      detail: 'github.com/skykoderhere',
      url: 'https://github.com/skykoderhere',
      variant: 'dark',
      spanWide: true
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
    note: 'Email or Telegram is the fastest way to reach me.',
    copyright: '© 2026 Biswanath Das (sky) · skye.is-a.dev'
  }
};
