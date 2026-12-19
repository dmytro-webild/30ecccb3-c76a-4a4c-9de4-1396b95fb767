export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/blog', label: 'Blog', pageFile: 'BlogPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
