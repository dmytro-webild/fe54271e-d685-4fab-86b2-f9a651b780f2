import Reveal from "@/components/kit/Reveal";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";
import { CheckCircle2, Paintbrush, Wrench, Shield, Sparkles, Truck } from "lucide-react";

export default function ServicesPage() {
  const sprayShopServices = [
    {
      title: "Custom Paint Jobs & Full Resprays",
      description: "Complete vehicle color changes, multi-stage custom paint applications, and showroom gloss finishes crafted inside our specialized booth.",
      highlights: ["Multi-stage paint application", "Custom color creation", "High-gloss protective clears"]
    },
    {
      title: "Computerized Factory Color Matching",
      description: "We use digital color spectrum analysis to match exact factory paint codes for all vehicle makes, ensuring flawless panel blending.",
      highlights: ["OEM paint code analysis", "Zero edge lines or mismatch", "UV-resistant coat formulations"]
    },
    {
      title: "Clear-Coat Restoration & Polish",
      description: "Restoring faded, oxidized, or weather-damaged vehicle coats to deep, reflective mirror clarity.",
      highlights: ["Oxidation removal", "Deep paint correction", "Ceramic seal topcoat options"]
    },
    {
      title: "Scratch & Dent Refinishing",
      description: "Targeted refinishing for surface scratches, paint chips, and door dings that preserves original body lines.",
      highlights: ["Spot paint repairs", "Precision surface feathering", "Factory texture match"]
    },
    {
      title: "Full Panel Resprays",
      description: "Individual hood, door, roof, or quarter panel painting with seamless color blending into adjacent body panels.",
      highlights: ["Seamless panel blending", "Dust-free bake cure booth", "Durable OEM durability"]
    }
  ];

  const collisionServices = [
    {
      title: "Structural Frame Straightening",
      description: "Computerized frame measuring and hydraulic unibody alignment to restore factory chassis geometry after heavy impact.",
      highlights: ["Laser alignment checks", "Unibody repair tech", "Structural integrity certified"]
    },
    {
      title: "Bumper & Fender Replacement",
      description: "Removing cracked or bent bumpers and fenders and installing genuine OEM or high-grade replacement parts.",
      highlights: ["Exact fitment guarantee", "OEM replacement panels", "Integrated sensor recalibration"]
    },
    {
      title: "Precision Dent & Crease Removal",
      description: "Removing severe body creases, body line distortions, and deep indentations back to smooth contour.",
      highlights: ["Body line restoration", "Metal contour shaping", "Filler-free dent pull methods"]
    },
    {
      title: "Insurance Claim Collision Work",
      description: "We work directly with ALL insurance providers for estimates, paperwork, and complete accident repairs.                                                                            • State Farm\n• Progressive\n• GEICO , etc.",
      highlights: ["Direct insurance billing", "Detailed photo estimates", "No-hassle claim handling"]
    },
    {
      title: "Post-Accident Restoration",
      description: "Complete end-to-end auto restoration including body alignment, mechanical checks, replacement trim, and final paint finish.",
      highlights: ["Comprehensive safety checks", "Complete fit & finish test", "Road-ready delivery"]
    },
    {
      title: "Emergency Towing Service",
      description: "Prompt towing and vehicle pickup to haul your damaged or non-drivable car directly to our Flatbush shop.",
      highlights: ["Direct shop delivery", "Accident scene recovery", "Safe vehicle transport"]
    }
  ];

  return (
    <div className="pt-24 pb-12">
      {/* Page Header */}
      <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate overflow-hidden border-b border-border">
        <div className="w-[var(--container)] mx-auto flex flex-col items-start gap-6">
          <Reveal variant="fade">
            <span className="text-accent font-bold text-xs tracking-widest uppercase px-3.5 py-1 bg-accent/10 border border-accent/20 rounded-full">
              Major Queens Body & Fender
            </span>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,1.8rem+3vw,5rem)] uppercase leading-none text-white max-w-4xl">
              Spray Shop & Collision Services
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="text-[length:var(--text-body-lg)] text-foreground/80 max-w-2xl leading-relaxed">
              Factory-grade computerized paint matching, full-body resprays, and precision fender and collision restoration right on Erasmus Street in Flatbush.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.3} className="flex flex-wrap gap-4 pt-2">
            <a href="tel:+17186939913" className="btn-primary group">
              <NickhoRollLabel text="Call (718) 693-9913" />
            </a>
            <a href="/contact" className="btn-secondary group">
              <NickhoRollLabel text="Request Free Estimate" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Section 1: Professional Spray Shop & Paint Booth */}
      <section className="py-[var(--section-space)] bg-background text-foreground relative isolate border-b border-border">
        <div className="w-[var(--container)] mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal variant="fade" className="lg:col-span-6 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider">
                <Paintbrush className="w-4 h-4" /> Professional Spray Shop & Paint Booth
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-tight">
                Computerized Paint Matching & Refinishing
              </h2>
              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                Our Flatbush facility features an advanced climate-controlled paint booth and digital spectrometer color matching system. Whether you need a full body respray or seamless scratch touch-ups, we deliver factory OEM standard results.
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="lg:col-span-6">
              <div className="relative rounded-[var(--radius-card)] overflow-hidden border border-border shadow-2xl h-80 sm:h-96">
                <Media
                  src="https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487006.jpg"
                  alt="Spray Shop and Paint Booth"
                  className="w-full h-full object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-transparent flex items-end p-6">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-white">Dust-Free Bake Booth & OEM Color Matching System</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sprayShopServices.map((service, index) => (
              <Reveal key={service.title} variant="up" delay={0.1 * index} className="bg-card border border-border rounded-[var(--radius-card)] p-6 flex flex-col justify-between gap-6 hover:border-accent transition-colors">
                <div className="flex flex-col gap-3">
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 pt-4 border-t border-border/60 text-xs text-foreground/90 font-medium">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Collision, Body & Fender Repair */}
      <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate">
        <div className="w-[var(--container)] mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal variant="up" delay={0.2} className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-[var(--radius-card)] overflow-hidden border border-border shadow-2xl h-80 sm:h-96">
                <Media
                  src="https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149486995.jpg"
                  alt="Collision Body and Fender Repair"
                  className="w-full h-full object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-transparent flex items-end p-6">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-white">Precision Unibody Frame Alignment & Fender Restoration</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="fade" className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider">
                <Wrench className="w-4 h-4" /> Collision, Body & Fender Repair
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-tight text-white">
                Expert Structural & Panel Restoration
              </h2>
              <p className="text-[length:var(--text-body-lg)] text-foreground/80 leading-relaxed">
                From major accident collision repair to precision fender replacements and dent pulling, Major Queens Body & Fender brings 20+ years of Brooklyn craftsmanship to restore your vehicle safely and efficiently.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collisionServices.map((service, index) => (
              <Reveal key={service.title} variant="up" delay={0.1 * index} className="bg-card border border-border rounded-[var(--radius-card)] p-6 flex flex-col justify-between gap-6 hover:border-accent transition-colors">
                <div className="flex flex-col gap-3">
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {service.description}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 pt-4 border-t border-border/60 text-xs text-foreground/90 font-medium">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Towing Service Callout Box */}
          <Reveal variant="up" delay={0.3} className="bg-card border border-accent/40 rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-accent/10 border border-accent/30 rounded-full text-accent shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <span className="text-accent font-bold text-xs uppercase tracking-wider">Vehicle Transport</span>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-white">
                  Towing Service Available
                </h3>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Need assistance bringing your damaged or non-drivable car to our shop? We offer prompt towing services to bring your vehicle safely to 10 Erasmus St.
                </p>
              </div>
            </div>
            <a href="tel:+17186939913" className="btn-primary group shrink-0 w-full sm:w-auto text-center">
              <NickhoRollLabel text="Call for Towing: (718) 693-9913" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-12 bg-background border-t border-border">
        <div className="w-[var(--container)] mx-auto">
          <div className="bg-card border border-border rounded-[var(--radius-card)] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex flex-col gap-2 max-w-xl">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase text-white">
                Need a Repair or Spray Estimate?
              </h3>
              <p className="text-muted-foreground text-sm">
                Speak directly with our technicians or visit us at 10 Erasmus St, just 2 blocks off Church Ave.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a href="tel:+17186939913" className="btn-primary group">
                <NickhoRollLabel text="Call (718) 693-9913" />
              </a>
              <a href="/contact" className="btn-secondary group">
                <NickhoRollLabel text="Directions & Contact" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Checker Flag */}
      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to restore your vehicle with us today?"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryCta={{
            text: "Get Directions",
            href: "https://maps.google.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
          }}
        />
      </div>
    </div>
  );
}
