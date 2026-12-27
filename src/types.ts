/**
 * sky | Portfolio Type Definitions
 */

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  tags: string[];
  specs: ProjectSpec[];
  repoUrl?: string;
  repoLabel?: string;
  githubRepoName?: string;
  liveUrl?: string;
  liveLabel?: string;
  handleLabel?: string;
  spanClass: 'proj-wide' | 'proj-narrow' | 'proj-third';
  surface: 'yellow' | 'white' | 'paper';
}

export interface TrackItem {
  track: string;
  artist: string;
  durationSeconds: number;
  initialElapsedSeconds?: number;
}

export interface StackGroup {
  id: string;
  label: string;
  items: string[];
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  domain: string;
  skills: string[];
  credentialId: string;
}

export interface ConnectLink {
  id: string;
  name: string;
  detail: string;
  url: string;
  variant: 'dark' | 'blue' | 'yellow' | 'white';
  spanWide?: boolean;
}

export interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  following?: number;
  updated_at?: string;
}

export interface GitHubOrgResponse {
  public_repos?: number;
  description?: string | null;
  html_url?: string;
}

export interface GitHubRepoResponse {
  name: string;
  html_url: string;
  pushed_at: string;
  language: string | null;
  description: string | null;
  stargazers_count?: number;
  forks_count?: number;
  fork?: boolean;
}

export interface ContributionSnakeConfig {
  darkSvgUrl: string;
  aspectWidth: number;
  aspectHeight: number;
}
