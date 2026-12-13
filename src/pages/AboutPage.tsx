import Reveal from "@/components/kit/Reveal";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import LocationChurchAveBanner from "@/components/sections/location/LocationChurchAveBanner";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";
import { ShieldCheck, Paintbrush, MapPin, Award, Wrench } from "lucide-react";

export default function AboutPage() {
  const highlights = [
    {
      icon: Paintbrush,
      title: "Precision Paint & Color Matching",
      description: "Computerized spectrophotometer color matching technology combined with decades of paint booth experience ensure seamless OEM finish on every vehicle panel."
    },
    {
      icon: ShieldCheck,
      title: "Honest Written Estimates",
      description: "Transparent, upfront written quotes with zero hidden fees. We explain every step of the repair process so you know exactly what work is being performed."
    },
    {
      icon: MapPin,
      title: "Convenient Flatbush Location",
      description: "Located at 10 Erasmus Street—just 2 blocks off Church Avenue—making drop-offs and pick-ups effortless for Brooklyn drivers and fleet owners."
    }
  ];

  return (
    <div className="pt-24 pb-12">
      {/* Hero / Header Section */}
      <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate overflow-hidden border-b border-border">
        <div className="w-[var(--container)] mx-auto flex flex-col items-start gap-6">
          <Reveal variant="fade">
            <span className="text-accent font-bold text-xs tracking-widest uppercase px-3.5 py-1 bg-accent/10 border border-accent/20 rounded-full">
              About Major Queens Body & Fender
            </span>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,1.8rem+3.5vw,5.5rem)] uppercase leading-tight text-white max-w-4xl">
              Built on Craftsmanship, Precision & Brooklyn Pride.
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="text-[length:var(--text-body-lg)] text-foreground/85 max-w-3xl leading-relaxed">
              Major Queens Body & Fender is a dedicated, hands-on Flatbush auto body and spray shop focused on real workmanship over rushed repairs. For over two decades on Erasmus Street, our master technicians have delivered uncompromising structural restoration and factory-grade spray painting.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.3} className="flex flex-wrap gap-4 pt-2">
            <a href="tel:+17186939913" className="btn-primary group">
              <NickhoRollLabel text="Call (718) 693-9913" />
            </a>
            <a href="/contact" className="btn-secondary group">
              <NickhoRollLabel text="Get Directions" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-[var(--section-space)] bg-background text-foreground relative isolate">
        <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="fade" className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4" /> Dedicated Brooklyn Auto Body Craftsmanship
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-tight">
              Real Work                             Over Rushed Repairs
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              In an industry often dominated by quick turnarounds and cut corners, Major Queens Body & Fender stands apart. We treat every vehicle that enters our Erasmus Street shop as if it were our own.
            </p>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              From unibody chassis realignment and computerized paint booth matching to meticulous clear-coat polishing, our team ensures your car is returned to safety standards and pristine aesthetic finish.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="flex flex-col gap-1">
                <span className="font-[family-name:var(--font-heading)] text-3xl text-accent uppercase">20+ Years</span>
                <span className="text-xs text-muted-foreground font-semibold">Flatbush Experience</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-[family-name:var(--font-heading)] text-3xl text-accent uppercase">100% Honest</span>
                <span className="text-xs text-muted-foreground font-semibold">Upfront Estimates</span>
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.2} className="lg:col-span-6">
            <div className="relative rounded-[var(--radius-card)] overflow-hidden border border-border shadow-2xl h-96 sm:h-[28rem]">
              <Media
                src="https://img.b2bpic.net/free-photo/happy-mechanic-standing-repair-garage_1170-1600.jpg"
                alt="Major Queens Body & Fender Shop Craftsmanship"
                className="w-full h-full object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-transparent flex items-end p-6">
                <div className="flex items-center gap-3">
                  <Wrench className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-white">Hands-On Collision Specialists — 10 Erasmus St, Brooklyn</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 Core Highlights */}
      <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate border-t border-border">
        <div className="w-[var(--container)] mx-auto flex flex-col gap-12">
          <Reveal variant="fade" className="flex flex-col gap-3 text-center max-w-2xl mx-auto">
            <span className="text-accent font-bold text-xs uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase text-white">
              The Major Queens Difference
            </h2>
            <p className="text-muted-foreground text-sm">
              Three pillars that define our commitment to every Brooklyn driver.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} variant="up" delay={0.1 * index} className="bg-card border border-border rounded-[var(--radius-card)] p-8 flex flex-col gap-6 hover:border-accent transition-colors shadow-lg">
                  <div className="p-3.5 bg-accent/10 border border-accent/20 rounded-full text-accent w-fit">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Banner */}
      <div className="border-t border-border">
        <LocationChurchAveBanner />
      </div>

      {/* Final End CTA */}
      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to experience real Brooklyn craftsmanship?"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryCta={{
            text: "Get Directions",
            href: "/contact"
          }}
        />
      </div>
    </div>
  );
}
