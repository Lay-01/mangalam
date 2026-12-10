import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PageLayout from './components/layout/PageLayout.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const ServiceDetailsPage = lazy(() => import('./pages/ServiceDetailsPage.jsx'));
const CoursesPage = lazy(() => import('./pages/CoursesPage.jsx'));
const CourseDetailsPage = lazy(() => import('./pages/CourseDetailsPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="shell py-24" aria-busy="true" aria-label="Loading page">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <p className="eyebrow">Mangalam</p>
        <div className="h-4 w-2/3 animate-pulse rounded-full bg-beige" />
        <div className="h-4 w-1/2 animate-pulse rounded-full bg-beige" />
        <div className="mt-6 aspect-[4/5] w-full max-w-sm animate-pulse rounded-t-full rounded-b-3xl bg-beige" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<PageLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<PageFallback />}>
                <HomePage />
              </Suspense>
            }
          />
          <Route
            path="services"
            element={
              <Suspense fallback={<PageFallback />}>
                <ServicesPage />
              </Suspense>
            }
          />
          <Route
            path="services/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <ServiceDetailsPage />
              </Suspense>
            }
          />
          <Route
            path="courses"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursesPage />
              </Suspense>
            }
          />
          <Route
            path="courses/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <CourseDetailsPage />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="gallery"
            element={
              <Suspense fallback={<PageFallback />}>
                <GalleryPage />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  );
}
