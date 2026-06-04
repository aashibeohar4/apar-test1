"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

import { navLinks } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/wordmark";
import { ScrollProgress } from "@/components/gsap/scroll-progress";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Split the nav either side of the centered wordmark.
  const mid = Math.ceil(navLinks.length / 2);
  const leftLinks = navLinks.slice(0, mid);
  const rightLinks = navLinks.slice(mid);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href.startsWith("/") && !href.includes("#") && pathname === href;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <ScrollProgress />
      <nav
        aria-label="Primary"
        className="wrap flex h-16 items-center justify-between gap-4 md:h-20"
      >
        {/* Left links (desktop) */}
        <ul className="hidden flex-1 items-center gap-8 lg:flex">
          {leftLinks.map((link) => (
            <li key={link.href}>
              <NavItem href={link.href} active={isActive(link.href)}>
                {link.label}
              </NavItem>
            </li>
          ))}
        </ul>

        {/* Wordmark */}
        <Link
          href="/"
          className="rounded-sm lg:flex-none"
          aria-label={`APAR — home`}
        >
          <Wordmark className="text-2xl md:text-[1.75rem]" />
        </Link>

        {/* Right links (desktop) */}
        <ul className="hidden flex-1 items-center justify-end gap-8 lg:flex">
          {rightLinks.map((link) => (
            <li key={link.href}>
              <NavItem href={link.href} active={isActive(link.href)}>
                {link.label}
              </NavItem>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-foreground lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-haspopup="dialog"
        >
          <Menu className="size-6" aria-hidden />
        </button>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:text-foreground",
        active && "text-foreground",
      )}
    >
      {children}
      <span
        className={cn(
          "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100",
          active && "scale-x-100",
        )}
        aria-hidden
      />
    </Link>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Focus the close button on open; restore focus to the opener on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, [open]);

  // Escape to close + a simple focus trap.
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="theme-invert fixed inset-0 z-[60] flex flex-col bg-background text-foreground lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          ref={panelRef}
          onKeyDown={onKeyDown}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="wrap flex h-16 items-center justify-between md:h-20">
            <Wordmark className="text-2xl" />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-md"
              aria-label="Close menu"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.08 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block py-2 font-display text-5xl tracking-tight text-foreground sm:text-6xl"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wrap pb-10">
            <p className="eyebrow">Say hello</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block font-display text-xl text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
