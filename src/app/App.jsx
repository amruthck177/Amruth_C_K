import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { ThemeProvider } from '../components/theme/ThemeProvider.jsx';
import { FloatingNavbar } from '../components/layout/FloatingNavbar.jsx';
import { Container } from '../components/ui/index.js';
import { HomePage } from '../pages/HomePage.jsx';
import { ProjectsPage } from '../pages/ProjectsPage.jsx';
import { ProjectDetailPage } from '../pages/ProjectDetailPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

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
        <ScrollManager />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <FloatingNavbar />

        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <Container>Amruth C K · Portfolio</Container>
        </footer>
      </ThemeProvider>
    </BrowserRouter>
  );
}
