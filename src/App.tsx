/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EmergencyFloatingBar } from './components/EmergencyFloatingBar';
import { CLINIC_SERVICES } from './data/clinicData';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import { AboutPage, BookAppointmentPage, ContactPage, GalleryPage, PricingPage } from './pages/StaticPages';
import { BlogCategoryPage, BlogPage, BlogPostPage } from './pages/BlogPages';
import NotFoundPage from './pages/NotFoundPage';
import { DoctorsPage, EmergencyPage, FaqPage, MicrobiologyPage } from './pages/ContentPages';
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const LoginPage = lazy(() => import('./pages/admin/LoginPage'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const PostsPage = lazy(() => import('./pages/admin/PostsPage'));
const PostEditorPage = lazy(() => import('./pages/admin/PostEditorPage'));
const PreviewPage = lazy(() => import('./pages/admin/PreviewPage'));
const TaxonomyPage = lazy(() => import('./pages/admin/TaxonomyPage'));
const AppointmentsPage = lazy(() => import('./pages/admin/AppointmentsPage'));
const MediaPage = lazy(() => import('./pages/admin/MediaPage'));

/** Scroll to top on route change, honour in-page hashes, redirect legacy #service/<id> links. */
function ScrollManager() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hash = location.hash;
    if (hash && (hash.startsWith('#service/') || hash.startsWith('#services/'))) {
      const id = hash.replace('#service/', '').replace('#services/', '');
      const service = CLINIC_SERVICES.find((s) => s.id === id);
      if (service) {
        navigate(`/services/${service.id}`, { replace: true });
        return;
      }
    }
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }),
          60,
        );
        return () => clearTimeout(t);
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash, navigate]);

  return null;
}

function PublicLayout() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pastFold, setPastFold] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  // Back-to-top: only after scrolling, and never while the footer is
  // on screen (so it can never cover footer text, links or socials).
  const showScrollTop = pastFold && scrollingUp && !footerVisible;

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      // Only offer back-to-top while scrolling up, so it does not sit
      // over card text while the visitor is reading downwards.
      if (Math.abs(window.scrollY - lastY) > 6) {
        setScrollingUp(window.scrollY < lastY);
        lastY = window.scrollY;
      }
      setPastFold(window.scrollY > 800);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const footer = document.getElementById('site-footer');
    const observer = footer
      ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
          rootMargin: '0px 0px -40px 0px',
        })
      : null;
    if (footer && observer) observer.observe(footer);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#92140C] selection:text-white relative">
      {/* Scroll Progress Bar at Top */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-200/50 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#0F2C59] via-[#92140C] to-amber-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />

      {showScrollTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
            })
          }
          className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] left-3 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0F2C59]/92 text-white shadow-xl backdrop-blur-md transition hover:bg-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:left-6"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <EmergencyFloatingBar />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" aria-label="Loading" />}>
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/microbiology" element={<MicrobiologyPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/category/:slug" element={<BlogCategoryPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin */}
        <Route
          path="/admin/login"
          element={
            <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
              <LoginPage />
            </div>
          }
        />
        <Route
          path="/admin"
          element={
            <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
              <AdminLayout />
            </div>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="posts" element={<PostsPage />} />
          <Route path="posts/new" element={<PostEditorPage />} />
          <Route path="posts/:id/edit" element={<PostEditorPage />} />
          <Route path="posts/:id/preview" element={<PreviewPage />} />
          <Route path="categories" element={<TaxonomyPage kind="categories" />} />
          <Route path="tags" element={<TaxonomyPage kind="tags" />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
      </Suspense>
    </>
  );
}
