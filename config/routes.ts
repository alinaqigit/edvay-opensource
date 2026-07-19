export interface RouteConfig {
  navbar: boolean;
  footer: boolean;
  noindex: boolean;
}

export const ROUTE_CONFIG: Record<string, RouteConfig> = {
  '/': { navbar: true, footer: true, noindex: false },
  '/b2b': { navbar: true, footer: false, noindex: false },
  '/land': { navbar: true, footer: false, noindex: false },
  '/chat': { navbar: false, footer: false, noindex: true },
  '/signup': { navbar: false, footer: false, noindex: true },
  '/careers': { navbar: true, footer: false, noindex: false },
  '/careers/apply': { navbar: false, footer: false, noindex: true },
};

export function getRouteConfig(pathname: string): RouteConfig {
  return ROUTE_CONFIG[pathname] ?? { navbar: true, footer: true, noindex: true };
}
