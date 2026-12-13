import { Link } from "react-router-dom";
import { Phone, Navigation, MapPin, CheckCircle2, ArrowRight, Paintbrush, Hammer, Sparkles } from "lucide-react";
import SpeedometerAnimation from "@/components/ui/SpeedometerAnimation";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      {/* ─── Hero Section (Above the Fold) ─── */}
      <section id="hero" className="relative pt-10 pb-16 sm:py-20 bg-gradient-to-b from-[#080b10] via-[#0d1117] to-[#080b10] overflow-hidden border-b border-neutral-800/80">
        {/* Background ambient lighting & grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-[var(--container)] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Call to Actions */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              {/* Badge Callout */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase">
                <MapPin className="w-3.5 h-3.5" /> FLATBUSH, BROOKLYN • ERASMUS ST
              </div>

              {/* Main Headline */}
              <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground leading-[1.05]">
                Expert Collision Repair, Auto Body & Custom Spray Shop — <span className="text-amber-400">Just 2 Blocks Off Church Avenue.</span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl font-sans">
                Factory-grade computerized paint matching, full-body resprays, and precision fender and collision restoration for Brooklyn drivers. Easy access right off Church Ave in Flatbush.
              </p>

              {/* Primary & Secondary Action CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+17186939913"
                  className="px-6 py-3.5 rounded bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.7)] active:scale-95 transition-all"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call Now: (718) 693-9913</span>
                </a>

                <a
                  href="#location"
                  className="px-6 py-3.5 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 active:scale-95 transition-all"
                >
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* Trust highlights */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-800/80 w-full max-w-lg">
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-bold text-amber-400">20+ YRS</span>
                  <span className="text-xs text-neutral-400">Flatbush Experience</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-bold text-amber-400">100%</span>
                  <span className="text-xs text-neutral-400">Color Match</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-bold text-amber-400">FREE</span>
                  <span className="text-xs text-neutral-400">Written Estimates</span>
                </div>
              </div>
            </div>

            {/* Right Column: Speedometer Animation Centerpiece */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 backdrop-blur-sm shadow-2xl w-full flex flex-col items-center">
                <div className="mb-4 text-center">
                  <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> MECHANICAL PRECISION
                  </span>
                </div>

                {/* The Custom Speedometer Animation */}
                <SpeedometerAnimation initialSpeed={90} className="w-full" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Quick Services Preview (Clean 2-Column Preview) ─── */}
      <section id="services-preview" className="py-16 sm:py-24 bg-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest">WHAT WE DO BEST</span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground mt-1">
                Precision Auto Body & Spray Services
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase text-amber-400 hover:text-amber-300 transition-colors group"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Clean 2-Column Preview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Column 1: Professional Spray Shop */}
            <div className="group rounded-xl p-8 bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <Paintbrush className="w-6 h-6" />
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase text-foreground mb-3">
                  Professional Spray Shop & Paint Booth
                </h3>

                <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-sans">
                  Factory-grade computerized paint matching, full-body panel resprays, clear-coat restoration, and flawless refinishing using high-bake spray technology for a showroom shine.
                </p>

                <ul className="space-y-2.5 text-xs font-medium text-neutral-300 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Computerized factory color matching</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Full body resprays & custom paint refinishing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Clear-coat, scratch, and surface polish</span>
                  </li>
                </ul>
              </div>

              <div>
                <Link
                  to="/services"
                  className="w-full py-3 rounded bg-neutral-800 hover:bg-amber-500 hover:text-black text-amber-400 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Spray Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Column 2: Collision & Fender Repair */}
            <div className="group rounded-xl p-8 bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <Hammer className="w-6 h-6" />
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase text-foreground mb-3">
                  Collision, Body & Fender Repair
                </h3>

                <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-sans">
                  Precision structural realignment, frame straightening, fender and bumper replacement, dent removal, and complete post-accident restoration for vehicles of all makes and models.
                </p>

                <ul className="space-y-2.5 text-xs font-medium text-neutral-300 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Precision frame straightening & structural alignment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Bumper, fender, and quarter panel replacement</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Dent removal & insurance claim assistance</span>
                  </li>
                </ul>
              </div>

              <div>
                <Link
                  to="/services"
                  className="w-full py-3 rounded bg-neutral-800 hover:bg-amber-500 hover:text-black text-amber-400 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Collision Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── "Easy to Find" Location & Navigation Banner ─── */}
      <section id="location" className="py-16 sm:py-24 bg-[#080b10] relative overflow-hidden border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto relative z-10">
          <div className="rounded-2xl bg-neutral-900/80 border border-amber-500/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            {/* Ambient accent background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Location Text Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
                  <MapPin className="w-4 h-4" /> BROOKLYN SHOP LOCATION
                </div>

                <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl uppercase text-foreground leading-tight">
                  Tucked Just 2 Blocks Off Church Avenue
                </h2>

                <p className="text-neutral-300 text-base leading-relaxed font-sans">
                  "Located right off Church Avenue in Brooklyn—turn onto Erasmus Street just two blocks off the main drag for quick drop-offs and easy shop access."
                </p>

                <div className="pt-2 flex items-center gap-3">
                  <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-400 uppercase font-mono">Official Shop Address</span>
                    <span className="text-lg font-bold text-foreground font-mono">10 Erasmus St, Brooklyn, NY 11226</span>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Navigation Buttons */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 rounded bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.7)] active:scale-95 transition-all"
                >
                  <Navigation className="w-4 h-4 fill-current" />
                  <span>Open in Google Maps</span>
                </a>

                <a
                  href="https://maps.apple.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 rounded bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-3 active:scale-95 transition-all"
                >
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Open in Apple Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Customer Testimonials ─── */}
      <section className="py-16 bg-[#0d1117] border-b border-neutral-800">
        <TestimonialHighlightSkip
          title="What Brooklyn Drivers Say"
          ariaLabel="Customer testimonials for Major Queens Body & Fender Corp"
          interval={6000}
          items={[
            {
              name: "Liam Foster",
              role: "20-Year Flatbush Customer",
              quote: "Been coming to Erasmus St for over 20 years. *Impeccable collision work*, factory paint matching, and great customer service!",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg",
              imageAlt: "customer reviewing paperwork with mechanic"
            },
            {
              name: "Hannah Morales",
              role: "Brooklyn Resident",
              quote: "*Reliable, honest*, and experienced body shop. They explained the fender repair options clearly and finished on schedule.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-white-shirt-coverall-repairing-engine_7502-4404.jpg",
              imageAlt: "Female mechanic in white shirt and coverall repairing engine"
            },
            {
              name: "Kevin Carter",
              role: "Local Driver",
              quote: "Excellent professional service just two blocks off Church Ave. Clear price breakdowns and *flawless respray finish*.",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanics-repairing-car-workshop_329181-11840.jpg",
              imageAlt: "Mechanics repairing a car in the workshop"
            }
          ]}
        />
      </section>

      {/* ─── FAQ Section ─── */}
      <section className="py-16 bg-[#080b10] border-b border-neutral-800">
        <FaqHighlightRows
          title="Frequently asked questions"
          items={[
            {
              title: "How do I get an estimate for my vehicle?",
              description: "Call us directly at (718) 693-9913 or bring your car to our shop at 10 Erasmus St, Brooklyn, NY 11226 (2 blocks off Church Ave). We inspect damage free of charge."
            },
            {
              title: "Are your collision & fender estimates free?",
              description: "Yes, we evaluate all necessary structural, body, and paint repairs with zero obligation and provide clear written pricing upfront."
            },
            {
              title: "Do you provide exact factory color matching?",
              description: "Yes, we use computerized paint matching technology to match factory paint codes for all auto makes and models perfectly."
            },
            {
              title: "Where is the shop located in Brooklyn?",
              description: "We are located at 10 Erasmus St, Brooklyn, NY 11226—just two blocks off Church Avenue in Flatbush for easy drop-off and pickup."
            }
          ]}
          ariaLabel="Frequently Asked Questions"
        />
      </section>

      {/* ─── Bottom CTA Checker Flag Banner ─── */}
      <div id="cta">
        <CtaCheckerFlag
          title="Ready to repair your car with us today?"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryCta={{
            text: "Get Directions",
            href: "https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
          }}
        />
      </div>
    </>
  );
}
