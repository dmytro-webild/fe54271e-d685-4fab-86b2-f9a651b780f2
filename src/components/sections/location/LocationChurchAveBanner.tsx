import Reveal from "@/components/kit/Reveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { MapPin } from "lucide-react";

export default function LocationChurchAveBanner() {
  return (
    <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate overflow-hidden border-t border-border">
      <div className="w-[var(--container)] mx-auto">
        <Reveal variant="up" className="relative bg-card/80 border border-border rounded-[var(--radius-card)] p-8 sm:p-12 overflow-hidden shadow-2xl">
          {/* Subtle background glow */}
          <div className="absolute -right-20 -top-20 size-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-accent font-bold text-xs tracking-widest uppercase px-3.5 py-1 bg-accent/10 border border-accent/20 rounded-full w-fit">
                <MapPin className="w-3.5 h-3.5" /> Convenient Brooklyn Location
              </div>

              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-tight text-white">
                Tucked Just 2 Blocks Off Church Avenue.
              </h2>

              <p className="text-[length:var(--text-body-lg)] text-foreground/90 leading-relaxed">
                Located right off Church Avenue in Brooklyn—turn onto Erasmus Street just two blocks off the main drag for quick drop-offs and easy shop access.
              </p>

              <div className="flex items-center gap-3 text-muted-foreground font-mono text-sm pt-2">
                <span className="font-semibold text-white">Shop Address:</span> 10 Erasmus St, Brooklyn, NY 11226
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto shrink-0">
              <a
                href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group text-center"
              >
                <NickhoRollLabel text="Open in Google Maps" />
              </a>

              <a
                href="https://maps.apple.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group text-center"
              >
                <NickhoRollLabel text="Open in Apple Maps" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
