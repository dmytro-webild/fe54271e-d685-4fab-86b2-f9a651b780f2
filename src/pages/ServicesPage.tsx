import { Phone, Navigation, Paintbrush, Hammer, CheckCircle2, Sparkles } from "lucide-react";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function ServicesPage() {
  const sprayShopServices = [
    {
      title: "Computerized Factory Color Matching",
      description: "Advanced spectral computerized paint formulation matching your vehicle's exact original factory paint code, ensuring 100% seamless color integration across all panels.",
      imageSrc: "https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487006.jpg",
      imageAlt: "Computerized auto body paint matching and spray work",
      highlights: ["OEM Factory Code Matching", "Zero-Fade Blending", "Multi-Coat Precision"]
    },
    {
      title: "Full Panel & Body Resprays",
      description: "Complete vehicle color conversions or full-body resprays executed inside our climate-controlled high-bake spray booth for a smooth, dust-free glass finish.",
      imageSrc: "https://img.b2bpic.net/free-photo/man-spraying-powder-paint-car-door-side-view_23-2149714301.jpg",
      imageAlt: "Full panel spray refinishing in auto paint booth",
      highlights: ["High-Bake Thermal Curing", "Dust-Free Environment", "Showroom Mirror Finish"]
    },
    {
      title: "Clear-Coat Restoration & Polish",
      description: "Erasing deep oxidation, sun damage, water spots, and surface swirls through multi-stage paint correction, wet sanding, and premium ceramic clear-coat application.",
      imageSrc: "https://img.b2bpic.net/free-photo/close-up-photo-restored-retro-car-door-stylish-tuned-old-car_613910-20516.jpg",
      imageAlt: "Clear coat restoration and paint polishing",
      highlights: ["Wet Sanding & Correction", "UV Protection Coat", "High Gloss Depth"]
    },
    {
      title: "Scratch & Dent Refinishing",
      description: "Surgical spot repair for key scratches, shopping cart dings, and stone chips. We seal the bare metal against rust and match surrounding gloss seamlessly.",
      imageSrc: "https://img.b2bpic.net/free-photo/male-mechanic-working-auto-repair-shop-car_23-2150376958.jpg",
      imageAlt: "Scratch and dent refinishing on auto body panel",
      highlights: ["Rust-Inhibiting Primer", "Spot Blend Technology", "Same-Week Turnaround"]
    }
  ];

  const collisionServices = [
    {
      title: "Precision Frame Straightening",
      description: "Computer-guided hydraulic frame alignment restoring crushed or twisted unibody structural frames back to exact factory safety specifications.",
      imageSrc: "https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149486995.jpg",
      imageAlt: "Precision auto frame straightening equipment",
      highlights: ["Computerized Measuring", "Unibody Realignment", "Safety Certified"]
    },
    {
      title: "Bumper & Fender Replacement",
      description: "Direct replacement and precision alignment of cracked, dented, or missing fenders, front grilles, and rear bumpers using genuine OEM or high-grade certified components.",
      imageSrc: "https://img.b2bpic.net/free-photo/side-view-male-mechanic-checking-car-back_23-2148327510.jpg",
      imageAlt: "Fender and bumper alignment repair",
      highlights: ["OEM Parts Sourcing", "Seamless Gap Alignment", "Factory Fasteners"]
    },
    {
      title: "Dent Removal & Panel Repair",
      description: "Paintless dent repair (PDR) for minor creases and heavy metal body working for severe collision dents, preserving original body lines and strength.",
      imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580570.jpg",
      imageAlt: "Auto dent removal and body work",
      highlights: ["Paintless Dent Repair", "Heavy Gauge Panel Pulling", "Crease Smooth Finish"]
    },
    {
      title: "Insurance Claim Collision Work",
      description: "We handle direct insurance communication, detailed written estimates, adjuster walkthroughs, and hassle-free post-accident repair processing for all insurance carriers.",
      imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg",
      imageAlt: "Insurance claim collision repair estimate service",
      highlights: ["All Insurance Carriers Accepted", "Direct Adjuster Billing", "Free Written Breakdown"]
    },
    {
      title: "Post-Accident Structural Restoration",
      description: "Complete end-to-end vehicle reconstruction following major accidents, including suspension alignment, core support replacement, and safety check.",
      imageSrc: "https://img.b2bpic.net/free-photo/mechanics-repairing-car-workshop_329181-11840.jpg",
      imageAlt: "Post accident structural auto restoration",
      highlights: ["Structural Integrity Check", "Suspension Alignment", "Road Tested"]
    }
  ];

  return (
    <>
      {/* ─── Page Header Banner ─── */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#080b10] via-[#0d1117] to-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" /> FLATBUSH AUTOMOTIVE CRAFTSMANSHIP
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            Spray Shop & <span className="text-amber-400">Collision Services</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-sans leading-relaxed">
            From factory-grade computerized color matching and full-body resprays to precision frame straightening on Erasmus Street.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+17186939913"
              className="px-6 py-3.5 rounded bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call (718) 693-9913</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 active:scale-95 transition-all"
            >
              <Navigation className="w-4 h-4 text-amber-400" />
              <span>Shop Directions (Erasmus St)</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── Section 1 — Professional Spray Shop & Paint Booth ─── */}
      <section id="spray-shop" className="py-16 sm:py-24 bg-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Paintbrush className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">SECTION 01</span>
          </div>

          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl uppercase text-foreground mb-4">
            Professional Spray Shop & Paint Booth
          </h2>

          <p className="text-neutral-300 text-base leading-relaxed max-w-3xl mb-12 font-sans">
            Our state-of-the-art Brooklyn spray shop features climate-controlled thermal baking booths, computerized paint scanning technology, and premium urethane finishes to deliver factory-level depth, shine, and durability.
          </p>

          {/* Visual Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sprayShopServices.map((service, idx) => (
              <div
                key={idx}
                className="group rounded-xl overflow-hidden bg-neutral-900/70 border border-neutral-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-950">
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase text-foreground mb-3 group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-800/80">
                    <ul className="space-y-2">
                      {service.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 2 — Collision, Body & Fender Repair ─── */}
      <section id="collision-repair" className="py-16 sm:py-24 bg-[#080b10] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Hammer className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">SECTION 02</span>
          </div>

          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl uppercase text-foreground mb-4">
            Collision, Body & Fender Repair
          </h2>

          <p className="text-neutral-300 text-base leading-relaxed max-w-3xl mb-12 font-sans">
            From minor bumper scrapes on Church Ave to major structural collisions, our master mechanics align frames, replace damaged panels, and rebuild your vehicle safely and efficiently.
          </p>

          {/* Visual Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collisionServices.map((service, idx) => (
              <div
                key={idx}
                className="group rounded-xl overflow-hidden bg-neutral-900/70 border border-neutral-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-xl uppercase text-foreground mb-3 group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-300 text-xs leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-800/80">
                    <ul className="space-y-1.5">
                      {service.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2 text-[11px] font-medium text-neutral-300">
                          <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA Banner Driving Visitors to Call or Request Free Estimate ─── */}
      <section id="cta">
        <CtaCheckerFlag
          title="Need an estimate or spray consultation?"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryCta={{
            text: "Get Shop Directions",
            href: "https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
          }}
        />
      </section>
    </>
  );
}
