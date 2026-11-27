import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import AboutSkills from './components/AboutSkills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import ProjectsPage from './components/ProjectsPage';
import InteractiveBackground from './components/background/InteractiveBackground';
import { PAGE_METADATA, SITE_META } from './data/portfolio';

function detectInitialPage() {
  if (document.body.dataset.page === 'projects') {
    return 'projects';
  }
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('/projects.html') || path.endsWith('/projects')) {
    return 'projects';
  }
  return 'home';
}

function detectInitialTab(initialPage) {
  if (initialPage === 'projects') return 'projects';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#work') return 'work';
  if (hash === '#about') return 'about';
  if (hash === '#journey') return 'journey';
  return 'overview';
}

export default function App() {
  const [page, setPage] = useState(detectInitialPage);
  const [activeTab, setActiveTab] = useState(() => detectInitialTab(detectInitialPage()));

  // Sync document title & description when route changes client-side
  useEffect(() => {
    const meta = PAGE_METADATA[page] || PAGE_METADATA.home;
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', meta.description);
    }
  }, [page]);

  // Handle browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      const nextPage = path.endsWith('/projects.html') || path.endsWith('/projects') ? 'projects' : 'home';
      setPage(nextPage);
      setActiveTab(detectInitialTab(nextPage));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (event, targetPage, hash = '') => {
      if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
        return;
      }
      if (event) {
        event.preventDefault();
      }

      const targetPath = targetPage === 'projects' ? '/projects.html' : '/index.html';
      const nextUrl = `${targetPath}${hash}`;
      const changingPage = targetPage !== page;

      if (targetPage === 'projects') {
        setActiveTab('projects');
      } else if (hash === '#work') {
        setActiveTab('work');
      } else if (hash === '#about') {
        setActiveTab('about');
      } else if (hash === '#journey') {
        setActiveTab('journey');
      } else if (hash === '#contact') {
        setActiveTab('contact');
      } else {
        setActiveTab('overview');
      }

      if (changingPage) {
        window.history.pushState({}, '', nextUrl);
        setPage(targetPage);
      } else if (hash) {
        window.history.replaceState({}, '', nextUrl);
      }

      requestAnimationFrame(() => {
        if (hash) {
          const targetEl = document.querySelector(hash);
          if (targetEl) {
            targetEl.scrollIntoView();
            return;
          }
        }
        window.scrollTo({ top: 0 });
        if (changingPage) {
          document.getElementById('main-heading')?.focus({ preventScroll: true });
        }
      });
    },
    [page],
  );

  return (
    <div className="min-h-dvh flex flex-col relative">
      <InteractiveBackground />

      <a className="skip-link" href="#main-heading">
        Skip to content
      </a>

      <Navbar activePage={page} activeTab={activeTab} onNavigate={handleNavigate} />

      <main id="main" className="flex-1 relative z-10">
        {page === 'projects' ? (
          <ProjectsPage onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <SelectedWork onNavigate={handleNavigate} />
            <AboutSkills />
            <Journey />
            <Contact />
          </>
        )}
      </main>

      <footer className="border-t border-[var(--line)] relative z-10">
        <div className="mx-auto w-[min(100%-2rem,74rem)] py-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <span>{SITE_META.copyright}</span>
          <a
            href={page === 'projects' ? '/index.html#contact' : '#top'}
            onClick={(e) =>
              handleNavigate(e, page === 'projects' ? 'home' : 'home', page === 'projects' ? '#contact' : '#top')
            }
            className="inline-flex items-center min-h-11 font-semibold text-[var(--muted)] hover:text-[var(--accent)] no-underline hover:underline underline-offset-4"
          >
            {page === 'projects' ? 'Get in touch' : 'Back to top'}
          </a>
        </div>
      </footer>
    </div>
  );
}

