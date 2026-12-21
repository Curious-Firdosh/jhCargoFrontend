import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Footer, Header } from "@/components/site";
import QuoteForm from "./quote-form";

export const metadata: Metadata = {
  title: "Contact JH Sea Cargo | China to Dubai Logistics",
  description:
    "Get in touch with JH Sea Cargo Services Co. LLC in Bur Dubai for shipping enquiries, documentation assistance and China-to-Dubai logistics solutions.",
  alternates: { canonical: "/contact" },
};

const PHONE_DISPLAY = "+971 50 326 5544";
const PHONE_TEL = "tel:+971503265544";
const WHATSAPP = "https://wa.me/971503265544";
const EMAIL = "import.docs@jhseacargo.com";
const MAPS_SHARE = "https://share.google/8LwAttpgcLSa2WpYX";
const MAP_QUERY = encodeURIComponent(
  "Toronto Building, Al Souq Al Kabeer, Bur Dubai, Dubai, United Arab Emirates"
);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export default function ContactPage() {
  return (
    <div className="site-shell">
      <Header />
      <main className="route-content">
        {/* A. Banner */}
        <section className="contact-hero relative flex min-h-[64vh] items-end overflow-hidden bg-[#0c2035] md:min-h-[72vh]">
          <Image
            src="/images/contact-hero.jpg"
            alt="Container ship and port cranes at a cargo terminal"
            fill
            priority
            sizes="100vw"
            className="contact-hero-image object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b2e]/90 via-[#071b2e]/65 to-[#071b2e]/20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071b2e]/60 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-32 pt-36 sm:pb-36 lg:px-8 lg:pb-44">
            <div className="max-w-3xl text-white">
              <span className="animate-rise eyebrow text-[#a7e1f5]">Let&apos;s Connect</span>
              <h1 className="animate-rise delay-100 mt-5 text-5xl font-extrabold leading-[1.02] tracking-[-.055em] sm:text-6xl md:text-7xl">
                Contact Us
              </h1>
              <p className="animate-rise delay-200 mt-6 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
                We&apos;re here to help with your cargo and logistics requirements. Get in touch with our team for
                shipping enquiries, documentation assistance and reliable logistics solutions from China to Dubai.
              </p>
              <div className="animate-rise delay-300 mt-8 flex flex-wrap gap-3">
                <a href="#enquiry" className="button-primary">Send an Enquiry <ArrowDown size={17} /></a>
                <a href="#location" className="button-ghost">Find Our Office <ArrowRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        {/* B. Contact details + intro */}
        <section id="contact" className="scroll-mt-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="relative z-10 -mt-24 overflow-hidden rounded-[1.75rem] border border-[#dbe7ed] bg-white shadow-[0_30px_80px_rgba(7,27,46,.18)] sm:-mt-28 lg:-mt-32 lg:grid lg:grid-cols-[.95fr_1.35fr]">
              <div className="relative isolate overflow-hidden bg-[#0c2035] p-7 text-white sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -right-24 -z-10 size-80 rounded-full border border-white/10 before:absolute before:inset-8 before:rounded-full before:border before:border-white/10 after:absolute after:inset-16 after:rounded-full after:border after:border-[#2999cb]/40"
                />
                <p className="text-sm font-semibold text-[#a7e1f5]">Talk to us directly</p>
                <a
                  href={PHONE_TEL}
                  className="mt-3 block text-3xl font-extrabold tracking-[-.04em] transition hover:text-[#a7e1f5] sm:text-4xl"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
                  Call or message us on WhatsApp for quick answers on your shipment.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2999cb] px-5 text-sm font-bold text-white transition hover:bg-[#3aa9dc]"
                  >
                    <MessageCircle size={17} /> WhatsApp
                  </a>
                  <a
                    href={PHONE_TEL}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    <Phone size={16} /> Call
                  </a>
                </div>
              </div>

              <dl className="divide-y divide-[#e6eef2] px-7 sm:px-10">
                <div className="grid gap-2 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:py-7">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Mail size={16} className="text-[#2999cb]" /> Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="break-all text-base font-bold text-[#10263f] underline decoration-[#9bd9eb] decoration-2 underline-offset-4 transition hover:decoration-[#2999cb] sm:text-lg"
                    >
                      {EMAIL}
                    </a>
                  </dd>
                </div>
                <div className="grid gap-2 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:py-7">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <MapPin size={16} className="text-[#2999cb]" /> Office
                  </dt>
                  <dd>
                    <address className="text-base font-bold not-italic leading-7 text-[#10263f]">
                      JH Sea Cargo Services Co. LLC
                      <span className="mt-1 block text-sm font-medium leading-6 text-slate-600">
                        107, Toronto Building, Al Souq Al Kabeer, Opp. HSBC Bank, Behind Emirates Islamic Bank, Bur
                        Dubai, Dubai, United Arab Emirates.
                      </span>
                    </address>
                    <a
                      href="#location"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#2999cb] hover:text-[#10263f]"
                    >
                      View on map <ArrowUpRight size={14} />
                    </a>
                  </dd>
                </div>
                <div className="grid gap-2 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:py-7">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Clock3 size={16} className="text-[#2999cb]" /> Hours
                  </dt>
                  <dd className="text-base font-bold text-[#10263f]">
                    Monday – Saturday
                    <span className="block font-medium text-slate-600 sm:ml-2 sm:inline">9:00 AM – 6:00 PM</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mx-auto mt-16 max-w-3xl text-center md:mt-20">
              <span className="eyebrow">Get in touch</span>
              <h2 className="section-title mt-4">Let&apos;s Make Your Next Shipment Easier.</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Whether you&apos;re looking for cargo consolidation, sea freight forwarding, warehousing or delivery
                solutions, our team is ready to assist. Contact us to discuss your requirements and find the right
                logistics solution for your business.
              </p>
            </div>
          </div>
        </section>

        {/* C. Form */}
        <section id="enquiry" className="section-pad scroll-mt-24 bg-[#f5fbfd]">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Contact form</span>
              <h2 className="section-title mt-4">How Can We Help?</h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Tell us a little about your requirements, and our team will get back to you as soon as possible.
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>

        {/* D. Location: map with floating address card */}
        <section id="location" className="section-pad scroll-mt-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="eyebrow">Find us</span>
              <h2 className="section-title mt-4">Visit Our Dubai Office</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Our team is based in Bur Dubai, conveniently located at Toronto Building in Al Souq Al Kabeer. Visit
                us to discuss your cargo and logistics requirements.
              </p>
            </div>

            <div className="relative mt-10">
              <div className="relative h-[340px] overflow-hidden rounded-[1.75rem] border border-[#dbe7ed] bg-[#dceaf0] shadow-[0_30px_80px_rgba(16,38,63,.14)] sm:h-[440px] lg:h-[540px]">
                <iframe
                  title="JH Sea Cargo Services office location, Toronto Building, Bur Dubai"
                  src={MAP_EMBED}
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="relative z-10 mx-3 -mt-10 rounded-2xl bg-[#0c2035] p-6 text-white shadow-[0_24px_60px_rgba(7,27,46,.35)] sm:mx-6 sm:p-7 lg:absolute lg:bottom-8 lg:left-8 lg:mx-0 lg:mt-0 lg:w-[22rem]">
                <p className="text-sm font-semibold text-[#a7e1f5]">Our office</p>
                <h3 className="mt-2 text-xl font-extrabold tracking-[-.02em]">JH Sea Cargo Services Co. LLC</h3>
                <address className="mt-3 text-sm not-italic leading-7 text-slate-300">
                  107, Toronto Building, Al Souq Al Kabeer, Bur Dubai, Dubai, UAE.
                </address>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={MAP_DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2999cb] px-5 text-sm font-bold text-white transition hover:bg-[#3aa9dc]"
                  >
                    <Navigation size={16} /> Directions
                  </a>
                  <a
                    href={MAPS_SHARE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    Open in Google Maps <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}