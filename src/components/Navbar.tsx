"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/brand";
import { BrandWordmark } from "./BrandMark";

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const prevPathRef = useRef(pathname);

  // Instant top reset on SPA route change (preserving F5 browser scroll restoration)
  useLayoutEffect(() => {
    const isRouteChange = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;
    setDrawerOpen(false);
    if (isRouteChange && typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Zero-React-render subtle elevation shadow once scrolled past 12px
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!navRef.current) return;
      const scrolled = window.scrollY > 12 ? "true" : "false";
      if (navRef.current.getAttribute("data-scrolled") !== scrolled) {
        navRef.current.setAttribute("data-scrolled", scrolled);
      }
    };
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavActive = (href: string) => {
    if (href === "/rooms") return pathname === "/rooms" || pathname.startsWith("/rooms/");
    return pathname === href;
  };

  return (
    <>
      <header ref={navRef} data-scrolled="false" className="kandara-nav flex items-center">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link href="/" aria-label="KANDARA home" className="shrink-0">
            <BrandWordmark />
          </Link>

          {/* Desktop 6 Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Pill CTA */}
          <div className="hidden lg:block shrink-0">
            <Link href="/contact-us#booking" className="btn-pill btn-pill--primary">
              Book Your Stay
            </Link>
          </div>

          {/* Mobile Circular Sage Menu Toggle (44x44px matching Journova exactly) */}
          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex h-[44px] w-[44px] flex-col items-center justify-center gap-[5px] rounded-full bg-[var(--sage-soft)] text-[var(--ink)] transition-colors duration-200 hover:bg-[#dce1cf] cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-[18px] rounded-full bg-[var(--olive)] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerOpen ? "translate-y-[3.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-[18px] rounded-full bg-[var(--olive)] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerOpen ? "-translate-y-[3.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Click-outside Backdrop Scrim for Mobile Drawer */}
      <div
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 top-[84px] z-[38] bg-[#22261b]/25 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Smooth Mobile Drawer */}
      <div
        data-open={drawerOpen ? "true" : "false"}
        aria-hidden={!drawerOpen}
        className="mobile-drawer lg:hidden"
      >
        <div className="mobile-drawer-inner">
          <div className="px-5 py-6 space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={drawerOpen ? 0 : -1}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex min-h-[46px] items-center justify-between border-b border-[var(--line)] py-2.5 text-[18px] transition-colors duration-200 ${
                    active ? "text-[var(--olive)] font-medium" : "text-[var(--ink)]"
                  }`}
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact-us#booking"
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
                className="btn-pill btn-pill--primary w-full"
              >
                Book Your Stay
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
