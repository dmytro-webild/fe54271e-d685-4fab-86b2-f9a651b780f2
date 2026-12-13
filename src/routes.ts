export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Spray Shop & Services', pageFile: 'ServicesPage' },
  { path: '/contact', label: 'Directions & Contact', pageFile: 'ContactPage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
];
