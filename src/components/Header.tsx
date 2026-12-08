import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { site } from '@/config/site';

type NavItem = {
  label: string;
  to: string;
  children?: { to: string; label: string }[];
};

const nav: NavItem[] = [
  {
    label: 'The Resort',
    to: '/about',
    children: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Modi Miracle Resort' },
      { to: '/our-story', label: 'Our Story' },
      { to: '/experiences', label: 'Luxury Wedding Experiences' },
      { to: '/amenities', label: 'Amenities & Facilities' },
    ],
  },
  {
    label: 'Venues',
    to: '/wedding-venues',
    children: [
      { to: '/wedding-venues', label: 'All Wedding Venues' },
      { to: '/venues/banquet-hall', label: 'Banquet Hall (₹99,000)' },
      { to: '/venues/wedding-garden', label: 'Wedding Garden (~₹1,50,000)' },
      { to: '/venue-capacity', label: 'Venue Capacity & Layout' },
      { to: '/decor-ambience', label: 'Decorations & Ambience' },
    ],
  },
  {
    label: 'Celebrations',
    to: '/weddings',
    children: [
      { to: '/weddings', label: 'Wedding Celebrations' },
      { to: '/destination-weddings', label: 'Destination Weddings' },
      { to: '/corporate-events', label: 'Corporate Events' },
      { to: '/private-celebrations', label: 'Birthday & Private Celebrations' },
    ],
  },
  {
    label: 'Packages',
    to: '/wedding-packages',
    children: [
      { to: '/wedding-packages', label: 'Wedding Packages' },
      { to: '/pricing', label: 'Pricing & Cost Information' },
      { to: '/faq', label: 'Frequently Asked Questions' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Enquiry', to: '/enquiry' },
  { label: 'Contact', to: '/contact' },
];

const DESKTOP_QUERY = '(min-width: 1024px)';

const menuIdFor = (label: string) => `nav-menu-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [disclosedMenu, setDisclosedMenu] = useState<string | null>(null);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const disclosureRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const location = useLocation();
  const openMenu = disclosedMenu ?? hoveredMenu;

  // Any navigation closes both navigations. A link to the current route does not
  // change pathname, so links also close the drawer explicitly on click.
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
    setDisclosedMenu(null);
    setHoveredMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(window.scrollY, document.documentElement.scrollTop || 0);
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Crossing the desktop breakpoint while the drawer is open must close it,
  // otherwise a full-screen overlay survives a resize/orientation change.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
        setExpanded(null);
      } else {
        setDisclosedMenu(null);
        setHoveredMenu(null);
      }
    };
    if (mq.matches) setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lock scrolling only while the drawer is actually open, and restore whatever
  // the page had before instead of assuming the default.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // `visibility: hidden` alone still allows keyboard focus, so the closed drawer
  // is made inert as well.
  useEffect(() => {
    const drawer = drawerRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (!drawer) return;
    if ('inert' in drawer) drawer.inert = !open;
  }, [open]);

  // Focus can be left inside the drawer when it closes without navigating
  // (current-route link, breakpoint resize). Move it somewhere visible instead
  // of leaving it on a hidden control.
  useEffect(() => {
    if (open) return;
    const drawer = drawerRef.current;
    const active = document.activeElement;
    if (drawer && active instanceof HTMLElement && drawer.contains(active)) {
      brandRef.current?.focus();
    }
  }, [open]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap font-body text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
      isActive ? 'text-champagne-400' : 'text-ivory-100/90 hover:text-champagne-400'
    }`;

  const closeDrawer = () => {
    setOpen(false);
    setExpanded(null);
  };

  const closeDesktopMenu = () => {
    setDisclosedMenu(null);
    setHoveredMenu(null);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-luxe ${
          scrolled || open
            ? 'bg-charcoal-950/95 shadow-[0_1px_0_rgba(201,169,106,0.28)] backdrop-blur-md'
            : 'bg-gradient-to-b from-charcoal-950/85 via-charcoal-950/45 to-transparent'
        }`}
      >
        {/* Scroll progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] origin-left bg-gradient-to-r from-champagne-600 via-champagne-300 to-champagne-500 transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />

        <div className="container-luxe flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            ref={brandRef}
            className="group flex shrink-0 flex-col whitespace-nowrap"
            aria-label={site.name}
          >
            <span className="font-crest text-lg tracking-[0.14em] text-ivory-100 transition-colors duration-300 group-hover:text-champagne-400 sm:text-xl">
              Modi Miracle
            </span>
            <span className="font-body text-[9px] uppercase tracking-widest2 text-champagne-400">
              Resort · Jaipur
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary navigation">
            {nav.map((item) => {
              if (!item.children) {
                return (
                  <NavLink key={item.to} to={item.to} className={linkCls}>
                    {item.label}
                  </NavLink>
                );
              }

              const menuId = menuIdFor(item.label);
              const isOpen = openMenu === item.label;
              const groupActive = item.children.some((c) => c.to === location.pathname);

              return (
                <div
                  key={item.label}
                  className="relative py-2"
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setHoveredMenu(item.label);
                  }}
                  onPointerLeave={() => {
                    setHoveredMenu((current) => (current === item.label ? null : current));
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setDisclosedMenu((current) => (current === item.label ? null : current));
                      setHoveredMenu((current) => (current === item.label ? null : current));
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape' || !isOpen) return;
                    event.preventDefault();
                    closeDesktopMenu();
                    disclosureRefs.current[item.label]?.focus();
                  }}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={item.to}
                      className={`inline-flex items-center whitespace-nowrap font-body text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                        groupActive ? 'text-champagne-400' : 'text-ivory-100/90 hover:text-champagne-400'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      ref={(el) => {
                        disclosureRefs.current[item.label] = el;
                      }}
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      aria-label={`${isOpen ? 'Hide' : 'Show'} ${item.label} menu`}
                      onClick={() => {
                        if (isOpen) closeDesktopMenu();
                        else setDisclosedMenu(item.label);
                      }}
                      className="inline-flex h-6 w-5 items-center justify-center text-ivory-100/80 transition-colors hover:text-champagne-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3 w-3 opacity-70 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <div
                    id={menuId}
                    onFocus={() => setDisclosedMenu(item.label)}
                    hidden={!isOpen}
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
                  >
                    <div className="w-72 border border-champagne-500/30 bg-charcoal-950/95 py-2.5 shadow-2xl backdrop-blur-md">
                      {item.children.map((c) => (
                        <NavLink
                          key={c.to}
                          to={c.to}
                          onClick={closeDesktopMenu}
                          className={({ isActive }) =>
                            `block px-5 py-2.5 font-body text-xs tracking-[0.12em] transition-colors duration-200 ${
                              isActive
                                ? 'bg-champagne-500/10 text-champagne-400'
                                : 'text-ivory-100/80 hover:bg-champagne-500/5 hover:text-champagne-300'
                            }`
                          }
                        >
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3.5 text-ivory-100 lg:flex">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              title={`Call ${site.phone}`}
              className="flex items-center gap-1.5 whitespace-nowrap font-body text-[11px] tracking-wide text-ivory-100/85 transition-colors hover:text-champagne-400"
            >
              <Phone className="h-3.5 w-3.5 text-champagne-400" />
              <span className="hidden 2xl:inline">{site.phone}</span>
            </a>
            <a
              href={site.emailHref}
              aria-label={`Email ${site.email}`}
              title={site.email}
              className="text-ivory-100/85 transition-colors hover:text-champagne-400"
            >
              <Mail className="h-4 w-4" />
            </a>
            <Link
              to="/enquiry"
              className="whitespace-nowrap border border-champagne-500 px-4 py-2 font-body text-[10px] uppercase tracking-[0.22em] text-champagne-400 transition-all duration-500 hover:bg-champagne-500 hover:text-charcoal-950"
            >
              Enquire
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center border border-champagne-500/30 text-ivory-100 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className={`fixed inset-0 z-40 bg-charcoal-950 transition-all duration-500 ease-luxe lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-12 pt-24">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-ivory-100/10">
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="flex w-full items-center justify-between py-4 font-display text-2xl text-ivory-100"
                    aria-expanded={expanded === item.label}
                    aria-controls={`mobile-group-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  >
                    {item.label}
                    <span className="text-champagne-400">{expanded === item.label ? '–' : '+'}</span>
                  </button>
                  {expanded === item.label && (
                    <div
                      id={`mobile-group-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="space-y-1 pb-4 pl-4"
                    >
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={closeDrawer}
                          className="block py-2 font-body text-xs uppercase tracking-widest2 text-ivory-100/75 hover:text-champagne-400"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeDrawer}
                  className="border-b border-ivory-100/10 py-4 font-display text-2xl text-ivory-100"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="mt-8 space-y-3">
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 border border-ivory-100/20 px-6 py-3 font-body text-xs uppercase tracking-widest2 text-ivory-100"
            >
              <Phone className="h-4 w-4 text-champagne-400" /> Call {site.phone}
            </a>
            <Link to="/enquiry" onClick={closeDrawer} className="btn-luxe w-full">
              Enquire & Book Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
