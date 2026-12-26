import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  User,
  FolderOpen,
  Wrench,
  Briefcase,
  Award,
  Map,
  FileText,
  Inbox,
  KeyRound,
} from 'lucide-react';

/**
 * NAVIGATION CONFIG — single source of truth for the admin panel's route
 * tree. Sidebar, breadcrumbs, and page metadata read from this file.
 *
 * To add a page: add one entry here. No other file needs to change.
 */

export interface RouteConfig {
  /** Exact pathname, e.g. '/admin/projects'. */
  path: string;
  /** Sidebar + breadcrumb label. */
  label: string;
  description?: string;
  icon: LucideIcon;
  /** Show in the sidebar. Omit for pages reachable elsewhere (e.g. Change Password from the user menu). */
  inSidebar?: boolean;
  /** Sidebar active-state matches only this exact path (dashboard root). */
  exact?: boolean;
}

export const ROUTES: RouteConfig[] = [
  {
    path: '/admin',
    label: 'Dashboard',
    description: 'Overview of your portfolio content.',
    icon: LayoutDashboard,
    inSidebar: true,
    exact: true,
  },
  {
    path: '/admin/profile',
    label: 'Profile',
    description: 'Your public-facing bio, headline, and contact details.',
    icon: User,
    inSidebar: true,
  },
  {
    path: '/admin/projects',
    label: 'Projects',
    description: 'Case studies and project entries shown on your site.',
    icon: FolderOpen,
    inSidebar: true,
  },
  {
    path: '/admin/skills',
    label: 'Skills',
    description: 'Technologies and competencies you want to highlight.',
    icon: Wrench,
    inSidebar: true,
  },
  {
    path: '/admin/experience',
    label: 'Experience',
    description: 'Work history and roles.',
    icon: Briefcase,
    inSidebar: true,
  },
  {
    path: '/admin/certifications',
    label: 'Certifications',
    description: 'Credentials and certificates.',
    icon: Award,
    inSidebar: true,
  },
  {
    path: '/admin/roadmap',
    label: 'Roadmap',
    description: 'What you\u2019re planning to build or learn next.',
    icon: Map,
    inSidebar: true,
  },
  {
    path: '/admin/blogs',
    label: 'Blog',
    description: 'Write, preview, and publish blog posts.',
    icon: FileText,
    inSidebar: true,
  },
  {
    path: '/admin/messages',
    label: 'Messages',
    description: 'Contact form submissions from your site.',
    icon: Inbox,
    inSidebar: true,
  },
  {
    path: '/admin/change-password',
    label: 'Change Password',
    description: 'Update your admin account credentials.',
    icon: KeyRound,
  },
];

/** Segment-level labels for path pieces that are not full routes in ROUTES. */
export const SEGMENT_LABELS: Record<string, string> = {
  new: 'New',
  edit: 'Edit',
};
