'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Menu, X, ChevronDown, PhoneCall, Shield } from 'lucide-react';
import { MAIN_NAVIGATION } from '@/data/navigation';

const PREFETCH_ROUTES = [
  '/',
  '/products',
  '/solutions',
  '/industries',
  '/resources',
  '/about',
  '/ecosystem',
  '/work-with-us',
];

export default function Navigation() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Proactively warm up core routes when browser is idle so navigation feels instant
  useEffect(() => {
    const warmRoutes = () => {
      PREFETCH_ROUTES.forEach((route) => {
        try {
          router.prefetch(route);
        } catch {
          // Ignore prefetch errors in offline/dev transitions
        }
      });
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warmRoutes, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(warmRoutes, 180);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const rightAlignedMenus = new Set(['Who We Are']);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#05070B]/95 backdrop-blur-md border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.72)]'
          : 'bg-[#05070B]/75 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0A9CFF] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 xl:px-8 h-[76px] flex items-center justify-between gap-2 xl:gap-3">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="relative w-9 h-9 p-[1.5px] rounded-xl bg-gradient-to-br from-[#0A9CFF] via-[#8B5CF6] to-[#E11D48] shadow-[0_0_16px_rgba(10,156,255,0.28)]">
            <div className="w-full h-full bg-[#05070B] rounded-[10px] flex items-center justify-center p-1">
              <Image
                src="/anexgate-symbol.png"
                alt="AnexGATE logo mark"
                width={26}
                height={26}
                className="object-contain brightness-110 group-hover:scale-105 transition-transform"
                priority
              />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg xl:text-xl font-extrabold tracking-tight text-white">
              Anex<span className="text-gradient-tricolor">GATE</span>
            </span>
            <span className="hidden xl:block text-[9px] font-mono tracking-[0.14em] text-[#38BDF8] uppercase mt-0.5">
              Security &amp; SD-WAN
            </span>
          </div>
        </Link>

        {/* Desktop 8-Item Enterprise Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0 xl:gap-1 text-slate-200"
        >
          {MAIN_NAVIGATION.map((group) => {
            const hasItems = Boolean(group.items && group.items.length > 0);
            const isOpen = openDropdown === group.label;
            const alignRight = rightAlignedMenus.has(group.label);

            return (
              <div
                key={group.label}
                className="relative py-2"
                onMouseEnter={() => hasItems && setOpenDropdown(group.label)}
                onMouseLeave={() => hasItems && setOpenDropdown(null)}
              >
                <div className="flex items-center">
                  {group.external ? (
                    <a
                      href={group.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenDropdown(null)}
                      className="inline-flex items-center gap-1 px-1.5 xl:px-2.5 py-2 rounded-lg whitespace-nowrap text-[11px] xl:text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <span>{group.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={group.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`inline-flex items-center gap-1 px-1.5 xl:px-2.5 py-2 rounded-lg whitespace-nowrap text-[11px] xl:text-xs font-semibold transition-colors ${
                        isOpen
                          ? 'text-[#38BDF8] bg-white/10'
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{group.label}</span>
                    </Link>
                  )}
                  {hasItems && (
                    <button
                      type="button"
                      aria-label={`${group.label} submenu`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                      className="p-1 -ml-1 rounded text-slate-400 hover:text-[#38BDF8] transition-colors"
                    >
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasItems && isOpen && (
                  <div
                    className={`absolute top-full pt-1.5 z-50 ${
                      alignRight ? 'right-0' : 'left-0'
                    } ${group.items!.length > 4 ? 'w-[540px]' : 'w-[360px]'}`}
                  >
                    <div className="relative rounded-2xl bg-[#0A101F] border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_24px_rgba(10,156,255,0.18)] overflow-hidden">
                      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0A9CFF] via-[#8B5CF6] to-[#E11D48]" />
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10 px-1">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] font-semibold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                          {group.label}
                        </span>
                        <Link
                          href={group.href}
                          onClick={() => setOpenDropdown(null)}
                          className="text-[11px] font-mono text-slate-300 hover:text-[#38BDF8] transition-colors"
                        >
                          View All →
                        </Link>
                      </div>

                      <div
                        className={`grid gap-2 ${
                          group.items!.length > 4 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {group.items!.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onMouseEnter={() => router.prefetch(item.href)}
                            onFocus={() => router.prefetch(item.href)}
                            onClick={() => setOpenDropdown(null)}
                            className="p-3 rounded-xl bg-[#10182B] hover:bg-[#17233C] border border-white/10 hover:border-[#0A9CFF]/60 transition-colors group/sub flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-xs font-bold text-white group-hover/sub:text-[#38BDF8] transition-colors">
                                {item.label}
                              </span>
                              <span className="text-[#38BDF8] text-xs opacity-70 group-hover/sub:opacity-100 transition-opacity">
                                ↗
                              </span>
                            </div>
                            {item.description && (
                              <p className="text-[11px] text-slate-300 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/work-with-us"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white text-[11px] xl:text-xs font-bold tracking-wide hover:brightness-110 transition-all shadow-[0_0_20px_rgba(10,156,255,0.28)] whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" />
            <span>Collaborate With Us</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-slate-200 hover:text-white rounded-lg bg-white/5 border border-white/10"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          data-lenis-prevent
          className="lg:hidden bg-[#070B14]/98 backdrop-blur-md border-t border-white/10 px-5 py-5 space-y-3 max-h-[82vh] overflow-y-auto shadow-2xl"
        >
          {MAIN_NAVIGATION.map((group) => (
            <div key={group.label} className="border-b border-white/10 pb-3">
              {group.external ? (
                <a
                  href={group.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-sm font-bold text-white hover:text-[#38BDF8]"
                >
                  <span>{group.label}</span>
                  <span className="text-xs text-[#38BDF8]">↗</span>
                </a>
              ) : (
                <Link
                  href={group.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-sm font-bold text-white hover:text-[#38BDF8]"
                >
                  <span>{group.label}</span>
                  <span className="text-xs text-[#38BDF8]">↗</span>
                </Link>
              )}
              {group.items && (
                <div className="pl-3 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {group.items.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-xs text-slate-300 hover:text-[#38BDF8] py-1"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href="/work-with-us"
            onClick={() => setMobileOpen(false)}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0A9CFF] via-[#6D28D9] to-[#E11D48] text-white text-xs font-bold flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4" />
            <span>Collaborate With Us</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
