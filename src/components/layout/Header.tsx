"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { NAV_LINKS } from "@/lib/constants";

const subscribeMounted = () => () => {};
const getMountedClient = () => true;
const getMountedServer = () => false;

export function Header() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeMounted,
    getMountedClient,
    getMountedServer,
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const menu = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden"
          initial="closed"
          animate="open"
          exit="closed"
        >
          <motion.div
            variants={{
              closed: { opacity: 0 },
              open: { opacity: 1 },
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <motion.aside
            variants={
              reduce
                ? {
                    closed: { opacity: 0 },
                    open: { opacity: 1 },
                  }
                : {
                    closed: { x: "100%" },
                    open: { x: 0 },
                  }
            }
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }
            }
            className="absolute right-0 top-0 flex h-full w-full max-w-[88vw] sm:max-w-xs flex-col bg-white p-6 shadow-2xl"
            role="dialog"
            aria-label="Меню навигации"
            aria-modal="true"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Навигация</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрыть меню"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-violet-50"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            <nav
              aria-label="Мобильная навигация"
              className="mt-6 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? {} : { opacity: 0, x: 12 }}
                  animate={reduce ? {} : { opacity: 1, x: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          duration: 0.25,
                          delay: 0.05 + idx * 0.03,
                          ease: [0.21, 0.47, 0.32, 0.98],
                        }
                  }
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-700"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl xl:max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 text-slate-900"
          aria-label="DevProfile Hub — на главную"
        >
          <motion.span
            whileHover={reduce ? {} : { rotate: 8, scale: 1.05 }}
            transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white shadow-sm shadow-violet-500/30"
          >
            <Code2 size={20} aria-hidden />
          </motion.span>
          <span className="font-semibold">DevProfile Hub</span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden gap-3 text-sm font-medium text-slate-600 lg:flex xl:gap-5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-violet-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Открыть меню навигации"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-violet-50 lg:hidden"
        >
          <Menu size={20} aria-hidden />
        </button>
      </div>

      {mounted && createPortal(menu, document.body)}
    </header>
  );
}
