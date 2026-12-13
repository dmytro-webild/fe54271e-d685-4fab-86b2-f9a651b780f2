import Reveal from "@/components/kit/Reveal";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { Paintbrush, Wrench, Truck } from "lucide-react";

export default function ServicesTwoColumnPreview() {
  return (
    <section className="py-[var(--section-space)] bg-background text-foreground relative isolate overflow-hidden border-t border-border">
      <div className="w-[var(--container)] mx-auto flex flex-col gap-12">
        <Reveal variant="fade" className="flex flex-col gap-3 max-w-2xl">
          <span className="text-accent font-bold text-xs tracking-widest uppercase">
            Services Preview
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-tight">
            Factory-Grade Auto Body & Paint Finishing
          </h2>
          <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            Explore our core repair and refinishing services built on Brooklyn craftsmanship, precision paint booth technology, and honest estimates.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Professional Spray Shop */}
          <Reveal variant="up" delay={0.1} className="group relative bg-card border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between gap-8 hover:border-accent transition-colors duration-300">
            <div className="flex flex-col gap-6">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-[var(--radius-image)]">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797185546257-xdgmuase.jpg"
                  alt="Professional Spray Shop and Paint Booth"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.9]"
                />
                <div className="absolute top-4 left-4 p-3 bg-deep/90 border border-border rounded-full text-accent">
                  <Paintbrush className="w-5 h-5" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase tracking-wide group-hover:text-accent transition-colors">
                  Professional Spray Shop
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Computerized factory color matching, clear-coat restoration, full-body resprays, and custom paint finishing inside our clean spray booth.
                </p>
                <ul className="flex flex-col gap-2 mt-2 text-sm text-foreground/90 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Computerized Color Match System
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Deep Scratch & Dent Refinishing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Durable Clear-Coat Sealant
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="/services"
              className="btn-secondary group self-start"
            >
              <NickhoRollLabel text="Explore Paint Services" />
            </a>
          </Reveal>

          {/* Card 2: Collision & Fender Repair */}
          <Reveal variant="up" delay={0.2} className="group relative bg-card border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between gap-8 hover:border-accent transition-colors duration-300">
            <div className="flex flex-col gap-6">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-[var(--radius-image)]">
                <Media
                  src="https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149486995.jpg"
                  alt="Collision and Fender Repair"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.9]"
                />
                <div className="absolute top-4 left-4 p-3 bg-deep/90 border border-border rounded-full text-accent">
                  <Wrench className="w-5 h-5" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase tracking-wide group-hover:text-accent transition-colors">
                  Collision & Fender Repair
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Precision frame straightening, bumper replacement, fender alignment, and comprehensive post-accident restoration for seamless factory fit.
                </p>
                <ul className="flex flex-col gap-2 mt-2 text-sm text-foreground/90 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Structural Frame Alignment
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Precision Fender & Bumper Repair
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" /> Insurance Claim Support
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="/services"
              className="btn-secondary group self-start"
            >
              <NickhoRollLabel text="Explore Collision Repair" />
            </a>
          </Reveal>
        </div>

        {/* Towing Service Callout Box */}
        <Reveal variant="up" delay={0.3} className="bg-card border border-border rounded-[var(--radius-card)] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-accent/10 border border-accent/20 rounded-full text-accent shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">Towing Service Available</span>
              <p className="text-xs sm:text-sm text-foreground/90 font-medium">
                We provide towing assistance to bring your damaged vehicle safely to our Flatbush shop.
              </p>
            </div>
          </div>
          <a href="tel:+17186939913" className="btn-secondary group shrink-0 text-xs sm:text-sm">
            <NickhoRollLabel text="Call (718) 693-9913" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
