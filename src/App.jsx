import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MyTamilDate from './pages/MyTamilDate';
import Kanhalo from './pages/Kanhalo';
import Vision from './pages/Vision';
import GrowMore from './pages/GrowMore';
import Transact from './pages/Transact';
import ProjectDetail from './pages/ProjectDetail';
import Admin from './pages/Admin';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppLayout = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-background-light text-ink font-display">
      {/* Top Navigation */}
      {!isAdmin && (
        <header className="w-full bg-background-light/90 backdrop-blur-md sticky top-0 z-50">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-[15px]">
            <Link to="/" className="text-[21px] font-semibold tracking-tight text-ink hover:text-primary transition-colors">
              ✦ Manthan Pithadia
            </Link>
            <nav className="hidden items-center gap-8 md:flex">
              <a className="text-ink hover:text-primary transition-colors" href="/#services">Services</a>
              <a className="text-ink hover:text-primary transition-colors" href="/#work">Work</a>
              <a className="text-ink hover:text-primary transition-colors" href="/#process">Process</a>
              <a className="text-ink hover:text-primary transition-colors" href="/#about">About</a>
            </nav>
            <a
              href="https://wa.me/+918780572995"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-primary"
            >
              Book a call
            </a>
          </div>
        </header>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mytamildate" element={<MyTamilDate />} />
        <Route path="/kanhalo" element={<Kanhalo />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/growmore" element={<GrowMore />} />
        <Route path="/transact" element={<Transact />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {/* Universal Footer */}
      <footer className="mx-auto max-w-[1120px] px-6 mt-[104px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle py-7 text-[15px]">
          <strong className="font-semibold text-ink">✦ Manthan Pithadia</strong>
          <span className="text-sub-text">Senior Product Developer &amp; MVP Architect</span>
          <div className="flex items-center gap-3 text-ink">
            <a className="hover:text-primary transition-colors" href="https://www.linkedin.com/in/manthanpithadia" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span className="text-muted-text">·</span>
            <a className="hover:text-primary transition-colors" href="https://github.com/manthanpithadia" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className="text-muted-text">·</span>
            <a className="hover:text-primary transition-colors" href="https://wa.me/+918780572995" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;
