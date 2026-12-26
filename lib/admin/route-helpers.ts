import { ROUTES, SEGMENT_LABELS, type RouteConfig } from './navigation.config';

/** Finds the RouteConfig whose `path` matches exactly, if any. */
export function findRouteConfig(pathname: string): RouteConfig | undefined {
  return ROUTES.find((r) => r.path === pathname);
}

/** Deepest registered route that owns the pathname (e.g. '/admin/projects/1' → Projects). */
export function matchRouteConfig(pathname: string): RouteConfig | undefined {
  const exact = findRouteConfig(pathname);
  if (exact) return exact;

  const candidates = ROUTES.filter(
    (r) => r.path !== '/admin' && (pathname === r.path || pathname.startsWith(r.path + '/'))
  );
  if (candidates.length === 0) return undefined;
  return candidates.reduce((longest, r) => (r.path.length > longest.path.length ? r : longest));
}

export interface Breadcrumb {
  label: string;
  href: string;
  isLast: boolean;
}

/** Builds the crumb trail for a pathname from NavigationConfig + SEGMENT_LABELS. */
export function generateBreadcrumbs(pathname: string): Breadcrumb[] {
  const segments = pathname.split('/').filter(Boolean);

  return segments.map((segment, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    const route = findRouteConfig(href);
    const label = route?.label ?? SEGMENT_LABELS[segment] ?? capitalize(segment);
    return { label, href, isLast: i === segments.length - 1 };
  });
}

function capitalize(segment: string): string {
  if (/^[0-9a-f-]{8,}$/i.test(segment) || /^\d+$/.test(segment)) return segment;
  return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
}

export interface PageMetadata {
  title: string;
  description?: string;
  icon?: RouteConfig['icon'];
}

export function getPageMetadata(pathname: string): PageMetadata {
  const route = matchRouteConfig(pathname);
  if (route) {
    return { title: route.label, description: route.description, icon: route.icon };
  }
  const crumbs = generateBreadcrumbs(pathname);
  const last = crumbs[crumbs.length - 1];
  return { title: last?.label ?? 'Admin' };
}
