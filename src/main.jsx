import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './styles/global.css';
import Layout from './components/Layout';
import AppErrorBoundary from './components/AppErrorBoundary';
import { services } from './data/siteData';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const WhyGPA = lazy(() => import('./pages/WhyGPA'));
const Specialties = lazy(() => import('./pages/Specialties'));
const SpecialtyDetail = lazy(() => import('./pages/SpecialtyDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const Legal = lazy(() => import('./pages/Legal'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const Services = lazy(() => import('./pages/Services'));

function AppRoutes() {
  return (
    <Suspense fallback={<div className="route-loading" role="status" aria-label="Loading page" />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/about-gpa" element={<About />} />
      <Route path="/why-gpa" element={<WhyGPA />} />
      <Route path="/services" element={<Services />} />
      <Route path="/solutions" element={<Navigate to="/services" replace />} />
      <Route path="/specialties" element={<Specialties />} />
      <Route path="/specialties/:slug" element={<SpecialtyDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/resources" element={<Navigate to="/blog" replace />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Legal />} />
      <Route path="/terms" element={<Legal terms />} />
      {services.map((service) => (
        <Route key={service.slug} path={`/services/${service.slug}`} element={<ServicePage service={service} />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
}

function RoutedApp() {
  const location = useLocation();
  return (
    <Layout key={location.pathname}>
      <AppErrorBoundary key={location.pathname}>
        <AppRoutes />
      </AppErrorBoundary>
    </Layout>
  );
}

window.addEventListener('error', (event) => {
  console.error('GPA runtime error:', event.error || event.message);
});
window.addEventListener('unhandledrejection', (event) => {
  console.error('GPA unhandled promise rejection:', event.reason);
});

const root = document.getElementById('root');
if (!root) throw new Error('GPA root element was not found.');

createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppErrorBoundary>
        <RoutedApp />
      </AppErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
