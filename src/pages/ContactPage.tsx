import Reveal from "@/components/kit/Reveal";
import { useSiteForm } from "@/components/kit/submitForm";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import LocationChurchAveBanner from "@/components/sections/location/LocationChurchAveBanner";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";
import { Phone, MapPin, Clock, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ContactPage() {
  const form = useSiteForm();

  return (
    <div className="pt-24 pb-12">
      {/* Page Header */}
      <section className="py-[var(--section-space)] bg-deep text-foreground relative isolate overflow-hidden border-b border-border">
        <div className="w-[var(--container)] mx-auto flex flex-col items-start gap-6">
          <Reveal variant="fade">
            <span className="text-accent font-bold text-xs tracking-widest uppercase px-3.5 py-1 bg-accent/10 border border-accent/20 rounded-full">
              Directions & Contact
            </span>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,1.8rem+3vw,5rem)] uppercase leading-none text-white max-w-4xl">
              Visit Our Flatbush Shop & Get an Estimate
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <p className="text-[length:var(--text-body-lg)] text-foreground/80 max-w-2xl leading-relaxed">
              Located right off Church Avenue on Erasmus Street. Call us directly or drop by for immediate assistance and free collision or paint estimate written quotes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content Grid: Info + Map on Left, Estimate Form on Right */}
      <section className="py-[var(--section-space)] bg-background text-foreground relative isolate">
        <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Map Preview */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <Reveal variant="fade" className="flex flex-col gap-6">
              <div className="bg-card border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col gap-6">
                <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase text-white">
                  Shop Information
                </h2>

                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Address</span>
                      <p className="text-foreground font-semibold">10 Erasmus St, Brooklyn, NY 11226</p>
                      <p className="text-xs text-accent font-medium mt-0.5">Tucked just 2 blocks off Church Avenue in Flatbush</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4 border-t border-border">
                    <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Clickable Phone</span>
                      <a href="tel:+17186939913" className="text-accent font-bold text-lg hover:underline">
                        (718) 693-9913
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4 border-t border-border">
                    <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Hours of Operation</span>
                      <p className="text-foreground text-sm font-semibold">Monday – Friday: 8:00 AM – 5:00 PM</p>
                      <p className="text-xs text-muted-foreground">Saturday – Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary group flex-1 text-center"
                  >
                    <NickhoRollLabel text="Open in Google Maps" />
                  </a>
                  <a
                    href="https://maps.apple.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary group flex-1 text-center"
                  >
                    <NickhoRollLabel text="Open in Apple Maps" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Embedded Map Preview */}
            <Reveal variant="up" delay={0.1} className="bg-card border border-border rounded-[var(--radius-card)] overflow-hidden shadow-xl">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Embedded Map Preview</span>
                <span className="text-xs text-muted-foreground">10 Erasmus St, Brooklyn, NY</span>
              </div>
              <div className="relative w-full h-72 bg-muted">
                <iframe
                  title="Major Queens Body & Fender Map"
                  src="https://maps.google.com/maps?q=10+Erasmus+St,+Brooklyn,+NY+11226&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 grayscale invert contrast-125 opacity-90"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>

          {/* Right Column: Estimate Form */}
          <div className="lg:col-span-6">
            <Reveal variant="up" delay={0.2} className="bg-card border border-border rounded-[var(--radius-card)] p-6 sm:p-10 flex flex-col gap-6 shadow-2xl">
              <div className="flex flex-col gap-2">
                <span className="text-accent font-bold text-xs uppercase tracking-wider">Online Estimate Request</span>
                <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase text-white">
                  Request a Free Paint / Body Estimate
                </h2>
                <p className="text-muted-foreground text-sm">
                  Fill out your details and vehicle info below. Our shop team will reach out promptly with an accurate repair estimate.
                </p>
              </div>

              {form.sent ? (
                <div className="bg-accent/10 border border-accent/30 rounded-[var(--radius-card)] p-8 flex flex-col items-center text-center gap-4 py-12">
                  <CheckCircle className="w-12 h-12 text-accent" />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl uppercase text-white">
                    Estimate Request Received!
                  </h3>
                  <p className="text-sm text-foreground/80 max-w-sm">
                    Thank you for contacting Major Queens Body & Fender. We will review your vehicle damage details and contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                  {form.honeypot}

                  {form.failed && (
                    <div className="flex items-center gap-2 p-3.5 bg-destructive/10 border border-destructive/30 text-destructive text-sm rounded-[var(--radius-button)]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Failed to send request. Please try calling us directly at (718) 693-9913.</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      className="w-full bg-deep border border-border rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="e.g. "
                      className="w-full bg-deep border border-border rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="vehicle" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Vehicle Year / Make / Model *
                    </label>
                    <input
                      id="vehicle"
                      name="vehicle"
                      type="text"
                      required
                      placeholder="e.g. 2022 Honda Accord"
                      className="w-full bg-deep border border-border rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="notes" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Damage / Paint Notes *
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      required
                      rows={4}
                      placeholder="Describe the fender damage, collision impact, or paint work needed..."
                      className="w-full bg-deep border border-border rounded-[var(--radius-button)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary group w-full disabled:opacity-50"
                  >
                    {form.sending ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" /> Submitting Request...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> <NickhoRollLabel text="Submit Free Estimate Request" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Location Banner */}
      <div className="border-t border-border">
        <LocationChurchAveBanner />
      </div>

      {/* CTA Checker Flag */}
      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to get your car repaired?"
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
