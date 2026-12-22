import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { ThemeProvider } from '../components/theme/ThemeProvider.jsx';
import { FloatingNavbar } from '../components/layout/FloatingNavbar.jsx';
import { HorizonFooter } from '../components/layout/HorizonFooter.jsx';
import { Container } from '../components/ui/index.js';
import { HomePage } from '../pages/HomePage.jsx';
import { getProjectBySlug } from '../data/projects.js';

const ProjectsPage = lazy(() =>
  import('../pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('../pages/ProjectDetailPage.jsx').then((m) => ({ default: m.ProjectDetailPage }))
);
const ResumePage = lazy(() =>
  import('../pages/ResumePage.jsx').then((m) => ({ default: m.ResumePage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage }))
);

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = 'ACK | Amruth C K — Portfolio';
    if (pathname === '/projects') {
      title = 'Projects | ACK — Amruth C K';
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '');
      const project = getProjectBySlug(slug);
      title = project ? `${project.title} | Case Study — ACK` : 'Case Study Not Found | ACK';
    } else if (pathname === '/resume') {
      title = 'Resume | ACK — Amruth C K';
    } else if (pathname !== '/') {
      title = 'Page Not Found | ACK';
    }
    document.title = title;
  }, [pathname]);

  return null;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <RouteMetadata />
        <ScrollManager />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <FloatingNavbar />

        <main id="main-content">
          <Suspense
            fallback={
              <Container style={{ paddingBlock: 'var(--space-16)' }}>
                <p>Loading…</p>
              </Container>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <HorizonFooter />
      </ThemeProvider>
    </BrowserRouter>
  );
}
