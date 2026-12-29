"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Ship,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];
const mobileNavItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];
const serviceItems = [
  {
    icon: Package,
    title: "Cargo Consolidation",
    text: "Multiple shipments are consolidated into efficient container movements, helping businesses optimize shipping costs from China to Dubai.",
    image: "/images/journey-operations.jpg",
    alt: "Warehouse team loading cartons into a shipping container",
  },
  {
    icon: Ship,
    title: "Sea Freight & Forwarding",
    text: "Tailored LCL and FCL sea freight solutions, coordinating the logistics process from origin to destination.",
    image: "/images/jh-cargo-hero.png",
    alt: "Container ship beside cranes at a busy port",
  },
  {
    icon: Warehouse,
    title: "JAFZA Warehousing",
    text: "Secure, flexible and accessible short-term or long-term storage for cargo arriving from China.",
    image: "/images/contact-operation.jpg",
    alt: "Large modern warehouse filled with organized cargo",
  },
  {
    icon: Truck,
    title: "Dubai Last-Mile Delivery",
    text: "Efficient delivery from our JAFZA facility to locations across Dubai, safely and on time.",
    image: "/images/home%20hero.jpeg",
    alt: "Dubai container terminal and delivery routes at sunset",
  },
];

const journeySteps = [
  {
    title: "Cargo Coordination",
    text: "We understand your cargo requirements and coordinate consolidation or sea freight at origin.",
    icon: Package,
    image: serviceItems[0].image,
    alt: serviceItems[0].alt,
  },
  {
    title: "Sea Freight",
    text: "Your cargo is prepared and arranged for efficient, dependable sea transportation.",
    icon: Ship,
    image: serviceItems[1].image,
    alt: serviceItems[1].alt,
  },
  {
    title: "JAFZA Warehousing",
    text: "Upon arrival, cargo can be securely stored at our Jebel Ali Free Zone facility.",
    icon: Warehouse,
    image: serviceItems[2].image,
    alt: serviceItems[2].alt,
  },
  {
    title: "Final-Mile Delivery",
    text: "We coordinate delivery from JAFZA to its final destination within Dubai.",
    icon: Truck,
    image: serviceItems[3].image,
    alt: serviceItems[3].alt,
  },
];

export function Logo({
  light = false,
  size = "md",
}: {
  light?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions =
    size === "lg"
      ? { box: "h-12 w-14", imgW: 64, imgH: 54, text: "text-[21px]", sub: "text-[10px]" }
      : size === "sm"
        ? { box: "h-9 w-11", imgW: 48, imgH: 40, text: "text-[16px]", sub: "text-[9px]" }
        : { box: "h-10 w-12", imgW: 54, imgH: 45, text: "text-[18px]", sub: "text-[9.5px]" };

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${light ? "text-white" : "text-[#0d2238]"}`}
      aria-label="JH Sea Cargo home"
    >
      <span
        className={`relative flex ${dimensions.box} shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105`}
      >
        <Image
          src="/images/jh-sea-cargo-logo.png"
          alt="JH Sea Cargo logo"
          width={dimensions.imgW}
          height={dimensions.imgH}
          priority
          className="h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(0,196,238,0.28)]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`${dimensions.text} font-extrabold tracking-[-0.03em]`}
          style={{ fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif" }}
        >
          JH{" "}
          <span
            className={
              light
                ? "bg-gradient-to-r from-[#5fd6f5] to-[#00c4ee] bg-clip-text text-transparent"
                : "text-[#0088cc]"
            }
          >
            SEA CARGO
          </span>
        </span>
        {size === "lg" && (
          <span
            className={`${dimensions.sub} mt-1.5 font-semibold uppercase tracking-[0.22em] ${
              light ? "text-slate-300/80" : "text-slate-500"
            }`}
          >
            China · Dubai Logistics
          </span>
        )}
      </span>
    </Link>
  );
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
          <Logo light />
          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00c4ee] to-[#63d4f2] px-5 py-2.5 text-sm font-bold text-[#071b2e] shadow-lg shadow-[#00a8e0]/20 transition-[transform,filter,box-shadow] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] md:inline-flex"
          >
            Request a quote <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl text-white transition-[background-color,transform] duration-150 hover:bg-white/10 active:scale-95 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu-drawer"
          >
            <Menu size={24} strokeWidth={2} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-drawer"
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, transform: "translate3d(0, -18px, 0)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, transform: "translate3d(0, 0px, 0)" }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, transform: "translate3d(0, -14px, 0)" }
            }
            transition={{
              duration: reduce ? 0.16 : 0.3,
              ease: EASE_DRAWER,
            }}
            className="fixed inset-0 z-[70] flex flex-col bg-white text-[#0d2238] md:hidden"
          >
            {/* Brand accent hairline drawing across the top */}
            <motion.div
              initial={reduce ? { opacity: 0 } : { transform: "scaleX(0)" }}
              animate={reduce ? { opacity: 1 } : { transform: "scaleX(1)" }}
              transition={{ duration: reduce ? 0.16 : 0.42, ease: EASE_OUT }}
              style={{ transformOrigin: "left" }}
              className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#0b3a6b] via-[#0099d8] to-[#00d1f2]"
            />

            {/* Top bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22, delay: 0.04, ease: EASE_OUT }}
              className="flex h-[74px] shrink-0 items-center justify-between border-b border-[#e4edf2] px-6"
            >
              <div onClick={() => setOpen(false)}>
                <Logo size="sm" />
              </div>
              <motion.button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                initial={reduce ? false : { transform: "rotate(-45deg) scale(0.9)" }}
                animate={reduce ? false : { transform: "rotate(0deg) scale(1)" }}
                transition={{ duration: 0.26, delay: 0.06, ease: EASE_OUT }}
                className="grid size-10 place-items-center rounded-full text-[#0d2238] transition-[background-color,transform] duration-150 hover:bg-[#eff6fa] active:scale-95"
              >
                <X size={24} strokeWidth={1.9} />
              </motion.button>
            </motion.div>

            {/* Scrollable drawer content */}
            <div className="flex flex-1 flex-col overflow-y-auto px-6 pt-3">
              <nav aria-label="Mobile navigation" className="divide-y divide-[#e6eff4]">
                {mobileNavItems.map((item, index) => {
                  const isActive = item.href !== "/#services" && pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, transform: "translate3d(-14px, 0, 0)" }
                      }
                      animate={
                        reduce
                          ? { opacity: 1 }
                          : { opacity: 1, transform: "translate3d(0, 0, 0)" }
                      }
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      transition={{
                        duration: reduce ? 0.16 : 0.28,
                        delay: reduce ? 0 : 0.07 + index * 0.045,
                        ease: EASE_OUT,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-5 transition-colors active:opacity-70"
                        style={{
                          fontFamily:
                            "var(--font-heading), 'Plus Jakarta Sans', system-ui, sans-serif",
                        }}
                      >
                        <span
                          className={`flex items-center gap-3 text-[18px] tracking-[-0.015em] transition-colors ${
                            isActive
                              ? "font-bold text-[#0088cc]"
                              : "font-medium text-[#0d2238] group-hover:text-[#0088cc]"
                          }`}
                        >
                          {isActive && (
                            <span className="size-1.5 rounded-full bg-[#00c4ee]" />
                          )}
                          {item.label}
                        </span>
                        <ChevronRight
                          size={19}
                          strokeWidth={1.75}
                          className={`transition-transform duration-200 group-hover:translate-x-1 ${
                            isActive ? "text-[#0088cc]" : "text-[#4a6478]"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Dual side-by-side pill actions */}
              <motion.div
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, transform: "translate3d(0, 12px, 0)" }
                }
                animate={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 1, transform: "translate3d(0, 0, 0)" }
                }
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{
                  duration: reduce ? 0.16 : 0.28,
                  delay: reduce ? 0 : 0.24,
                  ease: EASE_OUT,
                }}
                className="mt-8 grid grid-cols-2 gap-3"
              >
                <a
                  href="https://wa.me/971503265544"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0088cc] bg-white px-4 text-[14px] font-semibold text-[#0088cc] transition-[background-color,transform] duration-150 hover:bg-[#eff9fd] active:scale-[0.97]"
                  style={{
                    fontFamily:
                      "var(--font-heading), 'Plus Jakarta Sans', system-ui, sans-serif",
                  }}
                >
                  <MessageCircle size={16} strokeWidth={2} />
                  WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0088cc] to-[#00a8e0] px-4 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(0,136,204,0.24)] transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.97]"
                  style={{
                    fontFamily:
                      "var(--font-heading), 'Plus Jakarta Sans', system-ui, sans-serif",
                  }}
                >
                  Get a Quote
                  <ChevronRight size={16} strokeWidth={2.2} />
                </Link>
              </motion.div>

              {/* Subtle footer contact details */}
              <motion.div
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, transform: "translate3d(0, 10px, 0)" }
                }
                animate={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 1, transform: "translate3d(0, 0, 0)" }
                }
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{
                  duration: reduce ? 0.16 : 0.28,
                  delay: reduce ? 0 : 0.3,
                  ease: EASE_OUT,
                }}
                className="mt-auto border-t border-[#e6eff4] pb-8 pt-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0088cc]">
                  JH Sea Cargo · Dubai
                </p>
                <div className="mt-3 grid gap-2 text-[13.5px] text-slate-600">
                  <a
                    href="tel:+971503265544"
                    className="inline-flex items-center gap-2.5 font-medium text-[#0d2238] transition-colors hover:text-[#0088cc]"
                  >
                    <Phone size={15} className="text-[#0088cc]" />
                    +971 50 326 5544
                  </a>
                  <a
                    href="mailto:import.docs@jhseacargo.com"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#0088cc]"
                  >
                    <Mail size={15} className="text-[#0088cc]" />
                    import.docs@jhseacargo.com
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#061626] text-white">
      {/* Top brand gradient accent matching the uploaded logo */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0b3a6b] via-[#0099d8] to-[#00d1f2]" />

      {/* Ambient radial glow + subtle watermark logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-[#00a8e0]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#005f99]/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-3rem] top-1/2 -z-10 hidden w-[26rem] -translate-y-1/2 opacity-[0.06] lg:block"
      >
        <Image
          src="/images/jh-sea-cargo-logo.png"
          alt=""
          width={420}
          height={350}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Top banner uniting the logo & quick action */}
      <div className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00c4ee]/25 bg-white/[0.04] p-2 shadow-[0_0_28px_rgba(0,196,238,0.14)] backdrop-blur-sm">
              <Image
                src="/images/jh-sea-cargo-logo.png"
                alt="JH Sea Cargo emblem"
                width={52}
                height={44}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5fd6f5]">
                China ⇄ Dubai Sea Freight
              </p>
              <p className="mt-1 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                Ready to move your next shipment?
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/971503265544"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#00b8e6] to-[#0088cc] px-5 text-sm font-bold text-white shadow-lg shadow-[#0088cc]/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#5fd6f5]/60 hover:bg-white/[0.09]"
            >
              Request a Quote <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_.9fr_1.2fr] lg:gap-12 lg:px-8 lg:py-16">
        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light size="lg" />
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300/90">
            JH Sea Cargo Services Co. LLC delivers dependable sea freight, cargo consolidation,
            JAFZA warehousing, and Dubai last-mile delivery from China to the UAE.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#00c4ee]/20 bg-[#00c4ee]/[0.07] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#79d2ee]">
            <Globe2 size={14} className="text-[#00c4ee]" />
            Bur Dubai, United Arab Emirates
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <p className="footer-heading">Company</p>
          <ul className="mt-5 grid gap-3.5 text-sm text-slate-300">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="group inline-flex items-center gap-1.5 transition hover:text-white"
                  href={item.href}
                >
                  <span className="h-px w-0 bg-[#00c4ee] transition-all duration-200 group-hover:w-3" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav aria-label="Footer services">
          <p className="footer-heading">Services</p>
          <ul className="mt-5 grid gap-3.5 text-sm text-slate-300">
            {serviceItems.map((service) => (
              <li key={service.title}>
                <Link
                  className="group inline-flex items-center gap-1.5 transition hover:text-white"
                  href="/#services"
                >
                  <span className="h-px w-0 bg-[#00c4ee] transition-all duration-200 group-hover:w-3" />
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className="footer-heading">Get in Touch</p>
          <ul className="mt-5 grid gap-4 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#5fd6f5]">
                <Mail size={15} />
              </span>
              <a
                className="min-w-0 break-all pt-1 transition hover:text-white"
                href="mailto:import.docs@jhseacargo.com"
              >
                import.docs@jhseacargo.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#5fd6f5]">
                <Phone size={15} />
              </span>
              <a className="pt-1 transition hover:text-white" href="tel:+971503265544">
                +971 50 326 5544
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#5fd6f5]">
                <MapPin size={15} />
              </span>
              <span className="pt-0.5 leading-6">
                107, Toronto Building, Al Souq Al Kabeer, Bur Dubai, UAE
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#5fd6f5]">
                <Clock3 size={15} />
              </span>
              <span className="pt-1 leading-6">Mon – Sat · 9:00 AM – 6:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08] bg-[#04101d]/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} JH Sea Cargo Services Co. LLC. All rights reserved.</p>
          <p className="flex items-center gap-2 text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00c4ee]" />
            China → Dubai Sea Cargo &amp; Freight Forwarding
          </p>
        </div>
      </div>
    </footer>
  );
}


export function SectionIntro({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span className="eyebrow">{eyebrow || "JH Sea Cargo"}</span>
      <h2 className="section-title mt-4">{title}</h2>
      {text && (
        <p className="mt-5 text-base leading-8 text-slate-600">{text}</p>
      )}
    </div>
  );
}

export function Services() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollSlider = (direction: "next" | "prev") => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector<HTMLElement>("article");

    if (!card) return;

    const cardWidth = card.offsetWidth + 20;

    slider.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector<HTMLElement>("article");

    if (!card) return;

    const cardWidth = card.offsetWidth + 20;
    const index = Math.round(slider.scrollLeft / cardWidth);

    setActiveIndex(index);
  };

  const maxIndex = Math.max(0, serviceItems.length - 1);

  return (
    <div className="relative mx-auto max-w-6xl">
      {/* Slider */}
      <div
        ref={sliderRef}
        onScroll={handleScroll}
        className="
          flex
          snap-x
          snap-mandatory
          gap-5
          overflow-x-auto
          scroll-smooth
          pb-4
          [-ms-overflow-style:none]
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {serviceItems.map(({ icon: Icon, title, text, image, alt }, index) => (
          <article
            key={title}
            className="
                group
                flex
                w-[85%]
                shrink-0
                snap-center
                flex-col
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-[0_4px_20px_rgba(16,38,63,0.05)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#9bd9eb]
                hover:shadow-[0_14px_35px_rgba(16,38,63,0.10)]

                sm:w-[48%]
                lg:w-[31.5%]
              "
          >
            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="
                    (max-width: 640px) 85vw,
                    (max-width: 1024px) 48vw,
                    32vw
                  "
                className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
              />

              {/* Number */}
              <span
                className="
                    absolute
                    left-3
                    top-3
                    flex
                    size-9
                    items-center
                    justify-center
                    rounded-full
                    bg-white/95
                    text-xs
                    font-extrabold
                    text-[#0088cc]
                    shadow-sm
                    backdrop-blur-sm
                  "
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start gap-3.5 pb-6">
                {/* Icon */}
                <div
                  className="
                      flex
                      size-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-[#ebf8fc]
                      text-[#0088cc]
                      transition-all
                      duration-300
                      group-hover:bg-[#0088cc]
                      group-hover:text-white
                    "
                >
                  <Icon size={18} />
                </div>

                {/* Text */}
                <div className="min-w-0">
                  <h3
                    className="
                        text-lg
                        font-bold
                        leading-snug
                        tracking-[-0.02em]
                        text-[#0d2238]
                      "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                        mt-2
                        text-[14px]
                        leading-6
                        text-slate-500
                      "
                  >
                    {text}
                  </p>
                </div>
              </div>

              {/* Single clean CTA aligned at card bottom */}
              <div className="mt-auto border-t border-slate-100 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#0088cc] transition-colors group-hover:text-[#0d2238]"
                  aria-label={`Request a quote for ${title}`}
                >
                  Discuss this service
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {serviceItems.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to service ${index + 1}`}
              onClick={() => {
                if (!sliderRef.current) return;

                const card =
                  sliderRef.current.querySelector<HTMLElement>("article");

                if (!card) return;

                const cardWidth = card.offsetWidth + 20;

                sliderRef.current.scrollTo({
                  left: cardWidth * index,
                  behavior: "smooth",
                });
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-6 bg-[#2999cb]"
                  : "w-1.5 bg-slate-300 hover:bg-[#9bd9eb]"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous services"
            disabled={activeIndex === 0}
            onClick={() => scrollSlider("prev")}
            className="
              grid
              size-9
              place-items-center
              rounded-full
              border
              border-slate-200
              bg-white
              text-[#10263f]
              transition-all
              duration-200
              hover:border-[#2999cb]
              hover:text-[#2999cb]
              disabled:cursor-not-allowed
              disabled:opacity-30
            "
          >
            <ArrowLeft size={16} />
          </button>

          <button
            type="button"
            aria-label="Next services"
            disabled={activeIndex >= maxIndex}
            onClick={() => scrollSlider("next")}
            className="
              grid
              size-9
              place-items-center
              rounded-full
              border
              border-slate-200
              bg-white
              text-[#10263f]
              transition-all
              duration-200
              hover:border-[#2999cb]
              hover:text-[#2999cb]
              disabled:cursor-not-allowed
              disabled:opacity-30
            "
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const last = journeySteps.length - 1;
  const progress = last > 0 ? (active / last) * 100 : 0;

  // Active step = the one crossing the middle of the screen (works scrolling up AND down)
  useEffect(() => {
    const observers = stepRefs.current.map((node, index) => {
      if (!node) return null;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(index),
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      observer.observe(node);
      return observer;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const goTo = (index: number) =>
    stepRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

  return (
    <div className="relative mx-auto max-w-5xl pt-4">
      {/* Steps */}
      <div>
        {journeySteps.map(({ title, text, icon: Icon, image, alt }, index) => {
          const reached = index <= active;
          const current = index === active;
          const leftSide = index % 2 === 0;

          return (
            <article
              key={title}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              className="relative grid grid-cols-[48px_1fr] items-start gap-x-5 pb-14 md:grid-cols-[1fr_56px_1fr] md:gap-x-10 md:pb-20"
            >
              {/* Connector to next node — stops cleanly at top edge of the next/finish-line circle */}
              <span
                aria-hidden
                className="absolute bottom-0 left-6 top-12 w-0.5 -translate-x-1/2 bg-[#d4e7ee] md:left-1/2"
              >
                <span
                  className={`absolute left-0 top-0 w-full bg-[#0088cc] transition-[height] duration-700 ease-out motion-reduce:transition-none ${
                    index < active ? "h-full" : "h-0"
                  }`}
                />
              </span>

              {/* Node */}
              <button
                onClick={() => goTo(index)}
                aria-label={`Step ${index + 1}: ${title}`}
                aria-current={current ? "step" : undefined}
                className="relative z-10 col-start-1 row-span-2 row-start-1 grid size-12 place-items-center justify-self-center rounded-full md:col-start-2 md:row-span-1"
              >
                {current && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#2999cb]/25 motion-reduce:hidden" />
                )}
                <span
                  className={`relative grid size-12 place-items-center rounded-full border-4 transition-all duration-500 ${
                    current
                      ? "scale-110 border-[#2999cb] bg-[#10263f] text-[#a7e1f5]"
                      : reached
                        ? "border-[#2999cb] bg-[#2999cb] text-white"
                        : "border-[#e1eef2] bg-white text-[#8aa0aa]"
                  }`}
                >
                  {reached && !current ? (
                    <Check size={18} strokeWidth={3} />
                  ) : (
                    <span className="text-xs font-extrabold">{index + 1}</span>
                  )}
                </span>
              </button>

              {/* Text */}
              <div
                className={`col-start-2 row-start-1 transition-opacity duration-500 md:row-start-1 ${
                  leftSide ? "md:col-start-1 md:text-right" : "md:col-start-3"
                } ${reached ? "opacity-100" : "opacity-45"}`}
              >
                <div
                  className={`flex items-center gap-2 ${
                    leftSide ? "md:justify-end" : ""
                  }`}
                >
                  <span className="grid size-8 place-items-center rounded-lg bg-[#e7f5f9] text-[#2999cb]">
                    <Icon size={16} />
                  </span>
                  <span className="text-sm font-semibold text-[#2999cb]">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#10263f]">
                  {title}
                </h3>
                <p
                  className={`mt-2 max-w-sm text-[15px] leading-7 text-[#64748b] ${
                    leftSide ? "md:ml-auto" : ""
                  }`}
                >
                  {text}
                </p>
              </div>

              {/* Image */}
              <div
                className={`col-start-2 row-start-2 mt-5 md:mt-0 md:row-start-1 ${
                  leftSide ? "md:col-start-3" : "md:col-start-1"
                }`}
              >
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-500 ${
                    current
                      ? "border-[#2999cb]/50 shadow-[0_18px_40px_rgba(41,153,203,0.18)]"
                      : "border-[#dce8ed] shadow-[0_6px_18px_rgba(16,38,63,0.05)]"
                  }`}
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={image}
                      alt={alt}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-all duration-700 motion-reduce:transition-none ${
                        current
                          ? "scale-100 saturate-100"
                          : "scale-[1.04] saturate-50"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* Finish line */}
        <div className="relative z-10 grid grid-cols-[48px_1fr] items-center gap-x-5 md:grid-cols-[1fr_56px_1fr] md:gap-x-10">
          <span
            className={`relative z-10 col-start-1 grid size-12 place-items-center justify-self-center rounded-full border-4 border-[#f5fbfd] transition-colors duration-500 md:col-start-2 ${
              active === last
                ? "bg-[#0088cc] text-white shadow-[0_0_0_8px_rgba(0,136,204,0.14)]"
                : "bg-[#d9ebf2] text-[#5e7c8a]"
            }`}
          >
            <Check size={20} strokeWidth={3} />
          </span>
          <p className="col-start-2 text-lg font-extrabold tracking-[-0.02em] text-[#0d2238] md:col-start-3">
            Delivered to Dubai
          </p>
        </div>
      </div>
    </div>
  );
}
const values = [
  [
    "China–Dubai Expertise",
    "Specialized logistics solutions designed around cargo moving between China and Dubai.",
  ],
  [
    "Competitive Solutions",
    "Consolidation and freight options designed to help manage transportation costs efficiently.",
  ],
  [
    "Strategic JAFZA Warehousing",
    "Secure and flexible storage at Jebel Ali Free Zone for greater control over your cargo.",
  ],
  [
    "Reliable Delivery",
    "Coordinated delivery solutions from our JAFZA facility to destinations across Dubai.",
  ],
  [
    "Experienced Team",
    "Professional operations and hands-on support throughout your cargo journey.",
  ],
  [
    "Customer-First Service",
    "Clear communication, dependable execution and long-term customer relationships.",
  ],
];
export function Values({ about = false }: { about?: boolean }) {
  const items = about
    ? [
        ["Reliability", "Consistent and dependable service."],
        ["Integrity", "Transparency, professionalism and trust."],
        ["Efficiency", "Simpler and more effective logistics."],
        ["Customer Focus", "Our customers remain at the center."],
      ]
    : values;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {items.map(([title, text], index) => (
          <article
            key={title}
            className="
              group relative overflow-hidden rounded-2xl
              border border-[#dce8ed]
              bg-white
              p-6 sm:p-7 lg:p-8
              shadow-[0_4px_20px_rgba(12,32,53,0.04)]
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#a7dbea]
              hover:shadow-[0_16px_40px_rgba(12,32,53,0.10)]
            "
          >
            {/* Decorative glow */}
            <div
              className="
                pointer-events-none absolute -right-16 -top-16
                h-36 w-36 rounded-full
                bg-[#a7e1f5]/20 blur-3xl
                opacity-0 transition-opacity duration-300
                group-hover:opacity-100
              "
            />

            <div className="relative">
              {/* Number + line */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#2999cb]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className="
                    h-px w-8 bg-[#b8dfe9]
                    transition-all duration-300
                    group-hover:w-12
                    group-hover:bg-[#2999cb]
                  "
                />
              </div>

              {/* Title */}
              <h3
                className="
                  mt-5
                  text-lg font-extrabold tracking-[-0.025em]
                  text-[#10263f]
                  transition-colors duration-300
                  group-hover:text-[#2999cb]
                  sm:text-xl
                "
              >
                {title}
              </h3>

              {/* Description */}
              <p
                className="
                  mt-2
                  max-w-md
                  text-[14px] leading-6
                  text-[#64748b]
                  sm:text-[15px] sm:leading-7
                "
              >
                {text}
              </p>
            </div>

            {/* Bottom accent */}
            <span
              className="
                absolute bottom-0 left-0
                h-[3px] w-0
                bg-[#2999cb]
                transition-all duration-500
                group-hover:w-full
              "
            />
          </article>
        ))}
      </div>
    </div>
  );
}
export function Cta({
  title = "Let’s Talk About Your Cargo Needs",
  text = "Have a question about our services or need more information? Our team is here to help.",
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="cta-band">
        <div>
          <span className="eyebrow text-[#a7e1f5]">Ready when you are</span>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-slate-300">{text}</p>
        </div>
        <Link href="/contact" className="button-primary shrink-0">
          Request a quote <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export const contactInfo = [
  { icon: MessageCircle, label: "WhatsApp", value: "+971 50 326 5544" },
  { icon: Mail, label: "Email", value: "import.docs@jhseacargo.com" },
  { icon: MapPin, label: "Address", value: "Bur Dubai, Dubai, United Arab Emirates" },
  {
    icon: Clock3,
    label: "Working Hours",
    value: "Monday – Saturday · 9:00 AM – 6:00 PM",
  },
];
export { navItems };
