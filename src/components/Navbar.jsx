import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import ThemeColorSelector from './theme/ThemeColorSelector';

const STORAGE_KEY = 'faiz-color-scheme';

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveScheme(metaContent) {
  if (metaContent === 'light' || metaContent === 'dark') {
    return metaContent;
  }
  return getSystemScheme();
}

export default function Navbar({ activePage, activeTab, onNavigate }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const [isWide, setIsWide] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync cross-tab theme storage without clearing stored preference on OS changes
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const syncFromStorage = () => {
      if (!meta) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        meta.content = stored === 'light' || stored === 'dark' ? stored : 'light dark';
      } catch {
        meta.content = 'light dark';
      }
    };

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        syncFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggleTheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;

    const currentEffective = getEffectiveScheme(meta.content);
    const target = currentEffective === 'dark' ? 'light' : 'dark';
    const systemScheme = getSystemScheme();

    if (target === systemScheme) {
      meta.content = 'light dark';
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Selected theme still applies for current page
      }
    } else {
      meta.content = target;
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Selected theme still applies for current page
      }
    }
  };

  // Measure inline fit dynamically using ResizeObserver + popover attribute synchronization
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    let prevHeaderWidth = header.getBoundingClientRect().width;
    let wideState = true;

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.getBoundingClientRect().width;
      const grew = currentWidth > prevHeaderWidth;
      prevHeaderWidth = currentWidth;

      if (!forceMeasure && !wideState && !grew) {
        return;
      }

      const wasOpen = supportsPopover && menu.matches(':popover-open');
      if (supportsPopover && wasOpen) {
        try {
          menu.hidePopover();
        } catch {
          // Ignore if already closed
        }
      }

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      wideState = fitsInline;
      setIsWide(fitsInline);

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
        setMenuOpen(false);
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (supportsPopover && wasOpen) {
          try {
            menu.showPopover();
            setMenuOpen(true);
          } catch {
            setMenuOpen(false);
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout(true);

    const observer = new ResizeObserver(() => {
      syncLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    const handleToggleEvent = (event) => {
      setMenuOpen(event.newState === 'open');
    };
    menu.addEventListener('toggle', handleToggleEvent);

    return () => {
      observer.disconnect();
      menu.removeEventListener('toggle', handleToggleEvent);
    };
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (Object.hasOwn(HTMLElement.prototype, 'popover')) {
      try {
        if (menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      } catch {
        // Ignore
      }
    } else {
      menu.classList.remove(':popover-open');
    }
    setMenuOpen(false);
  };

  const handleFallbackPopoverToggle = () => {
    const menu = menuRef.current;
    if (!menu || Object.hasOwn(HTMLElement.prototype, 'popover')) return;
    const nextOpen = !menuOpen;
    menu.classList.toggle(':popover-open', nextOpen);
    setMenuOpen(nextOpen);
  };

  const handleNavClick = (event, targetPage, hash) => {
    closeMenu();
    if (onNavigate) {
      onNavigate(event, targetPage, hash);
    }
  };

  const resolvedTab = activeTab || (activePage === 'projects' ? 'projects' : 'overview');

  const navItems = [
    {
      id: 'overview',
      label: 'Overview',
      page: 'home',
      href: activePage === 'projects' ? '/index.html#top' : '#top',
      hash: '#top',
      current: activePage === 'home' ? 'page' : undefined,
    },
    {
      id: 'work',
      label: 'Work',
      page: 'home',
      href: activePage === 'projects' ? '/index.html#work' : '#work',
      hash: '#work',
    },
    {
      id: 'projects',
      label: 'Case studies',
      page: 'projects',
      href: '/projects.html',
      hash: '',
      current: activePage === 'projects' ? 'page' : undefined,
    },
    {
      id: 'about',
      label: 'About',
      page: 'home',
      href: activePage === 'projects' ? '/index.html#about' : '#about',
      hash: '#about',
    },
    {
      id: 'journey',
      label: 'Journey',
      page: 'home',
      href: activePage === 'projects' ? '/index.html#journey' : '#journey',
      hash: '#journey',
    },
  ];

  return (
    <header ref={headerRef} className={`site-header ${isWide ? 'is-wide' : ''}`}>
      <div ref={innerRef} className="header-inner mx-auto w-[min(100%-2rem,76rem)]">
        <a
          href={activePage === 'projects' ? '/index.html#top' : '#top'}
          onClick={(e) => handleNavClick(e, 'home', '#top')}
          className="inline-flex items-center gap-2.5 min-h-11 text-[var(--text)] no-underline group"
          aria-label={`${SITE_META.name} home`}
        >
          <span className="inline-flex items-baseline text-2xl font-black tracking-[-0.08em]">
            <span>{SITE_META.brandMark}</span>
            <span className="text-[var(--accent-bright)]">.</span>
          </span>
          <span className="hidden sm:inline-flex flex-col leading-tight border-l border-[var(--line)] pl-2.5">
            <span className="text-xs font-bold tracking-tight text-[var(--text)]">
              {SITE_META.name}
            </span>
            <span className="text-[0.68rem] font-medium text-[var(--muted)]">
              {SITE_META.role}
            </span>
          </span>
        </a>

        <nav className="site-nav flex items-center" aria-label="Primary">
          <ul id="site-menu" ref={menuRef} className="site-menu list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={item.current}
                  data-active={resolvedTab === item.id ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, item.page, item.hash)}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a
                href={activePage === 'projects' ? '/index.html#contact' : '#contact'}
                data-active={resolvedTab === 'contact' ? 'true' : undefined}
                onClick={(e) => handleNavClick(e, 'home', '#contact')}
                className="nav-link"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeColorSelector />

          <button
            type="button"
            onClick={handleToggleTheme}
            className="theme-toggle inline-flex items-center gap-1.5 min-h-11 px-2.5 sm:px-3.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] text-xs sm:text-sm font-semibold hover:border-[var(--accent-bright)] transition-colors cursor-pointer"
          >
            <span className="icon-to-light items-center" aria-hidden="true">
              <Sun className="size-4 text-[var(--accent-bright)]" />
            </span>
            <span className="icon-to-dark items-center" aria-hidden="true">
              <Moon className="size-4 text-[var(--accent-bright)]" />
            </span>
            <span className="label-to-light">Light mode</span>
            <span className="label-to-dark">Dark mode</span>
          </button>

          <a
            href={activePage === 'projects' ? '/index.html#contact' : '#contact'}
            onClick={(e) => handleNavClick(e, 'home', '#contact')}
            className="btn-primary hidden sm:inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full bg-[var(--button)] text-[var(--button-text)] text-sm font-bold no-underline hover:brightness-110 transition-all"
          >
            <span>Let’s talk</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button inline-flex items-center gap-1.5 min-h-11 px-2.5 sm:px-3.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] text-sm font-semibold hover:border-[var(--accent-bright)] transition-colors cursor-pointer"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={handleFallbackPopoverToggle}
          >
            <span aria-hidden="true">
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
