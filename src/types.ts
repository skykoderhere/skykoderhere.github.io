/**
 * skye | Portfolio Type Definitions
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  spanClass: 'proj-wide' | 'proj-narrow';
  surface: 'yellow' | 'white' | 'paper';
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ConnectLink {
  id: string;
  name: string;
  detail: string;
  url: string;
  variant: 'dark' | 'blue' | 'yellow' | 'white';
}

export interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  following?: number;
  updated_at?: string;
}

export interface GitHubRepoResponse {
  name: string;
  html_url: string;
  pushed_at: string;
  language: string | null;
  description: string | null;
}

export interface ContributionSnakeConfig {
  repo: string;
  branch: string;
  workflowName: string;
  workflowPath: string;
  workflowUrl: string;
  workflowFileUrl: string;
  darkSvgUrl: string;
  lightSvgUrl: string;
  scheduleNote: string;
  aspectWidth: number;
  aspectHeight: number;
}

