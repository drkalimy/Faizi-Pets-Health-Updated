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
        // Wait a tick so the target section has rendered.
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }),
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
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setShowScrollTop(window.scrollY > 800 && window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 240);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900 font-sans selection:bg-sky-600 selection:text-white relative">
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
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 sm:left-6 z-40 p-2 rounded-full bg-slate-900/85 text-white shadow-xl hover:bg-[#92140C] backdrop-blur-md transition-all duration-300 border border-slate-700/50 hover:scale-110 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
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
