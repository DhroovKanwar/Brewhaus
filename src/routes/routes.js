import { lazy } from 'react';

// Lazy-loaded so each page ships its own chunk — keeps the initial bundle lean.
export const routeComponents = {
  Home: lazy(() => import('../pages/Home')),
  About: lazy(() => import('../pages/About')),
  Menu: lazy(() => import('../pages/Menu')),
  MenuDetails: lazy(() => import('../pages/MenuDetails')),
  Gallery: lazy(() => import('../pages/Gallery')),
  Testimonials: lazy(() => import('../pages/Testimonials')),
  FAQ: lazy(() => import('../pages/FAQ')),
  Blog: lazy(() => import('../pages/Blog')),
  BlogDetails: lazy(() => import('../pages/BlogDetails')),
  Contact: lazy(() => import('../pages/Contact')),
  Reservation: lazy(() => import('../pages/Reservation')),
  NotFound: lazy(() => import('../pages/NotFound')),
};

export const routes = [
  { path: '/', component: 'Home' },
  { path: '/about', component: 'About' },
  { path: '/menu', component: 'Menu' },
  { path: '/menu/:slug', component: 'MenuDetails' },
  { path: '/gallery', component: 'Gallery' },
  { path: '/testimonials', component: 'Testimonials' },
  { path: '/faq', component: 'FAQ' },
  { path: '/blog', component: 'Blog' },
  { path: '/blog/:slug', component: 'BlogDetails' },
  { path: '/contact', component: 'Contact' },
  { path: '/reservation', component: 'Reservation' },
  { path: '*', component: 'NotFound' },
];
