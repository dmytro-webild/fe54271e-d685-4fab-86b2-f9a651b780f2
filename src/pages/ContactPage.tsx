import { Phone, Navigation, MapPin, Clock, Send, CheckCircle2, ShieldAlert } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactPage() {
  const form = useSiteForm();

  return (
    <>
      {/* ─── Page Header Banner ─── */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#080b10] via-[#0d1117] to-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <MapPin className="w-3.5 h-3.5" /> EASY BROOKLYN SHOP ACCESS
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            Directions & <span className="text-amber-400">Contact Us</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Located right off Church Avenue in Brooklyn—turn onto Erasmus Street just two blocks off the main drag for quick drop-offs and easy shop access.
          </p>
        </div>
      </section>

      {/* ─── Main Content: Location Cards + Contact Form ─── */}
      <section className="py-16 sm:py-24 bg-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Left Column: Direct Shop Location & Navigation */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Location Card */}
              <div className="rounded-xl bg-neutral-900/80 border border-neutral-800 p-8 space-y-6">
                <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
                  <div className="p-3 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">SHOP LOCATION</span>
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl uppercase text-foreground">
                      Erasmus Street Shop
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-sm text-neutral-300">
                  <div>
                    <span className="block text-xs uppercase text-neutral-500 font-mono">Address</span>
                    <strong className="text-base font-bold text-white font-mono">10 Erasmus St, Brooklyn, NY 11226</strong>
                  </div>

                  <div>
                    <span className="block text-xs uppercase text-neutral-500 font-mono">Landmark Directions</span>
                    <p className="text-neutral-300 mt-1">
                      Located just 2 blocks off Church Avenue in Flatbush. Turn directly onto Erasmus Street from Church Ave for fast shop entry and drop-offs.
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="block text-xs uppercase text-neutral-500 font-mono">Business Hours</span>
                    <div className="flex items-center gap-2 mt-1 text-white font-semibold">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Monday – Friday: 8:00 AM – 5:00 PM</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="block text-xs uppercase text-neutral-500 font-mono">Phone Number</span>
                    <a
                      href="tel:+17186939913"
                      className="inline-flex items-center gap-2 mt-1 text-lg font-bold text-amber-400 hover:text-amber-300 transition-colors font-mono"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>(718) 693-9913</span>
                    </a>
                  </div>
                </div>

                {/* Side-by-Side Map Navigation Buttons */}
                <div className="pt-4 border-t border-neutral-800 space-y-3">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 px-4 rounded bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
                  >
                    <Navigation className="w-4 h-4 fill-current" />
                    <span>Open in Google Maps</span>
                  </a>

                  <a
                    href="https://maps.apple.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 px-4 rounded bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                  >
                    <Navigation className="w-4 h-4 text-amber-400" />
                    <span>Open in Apple Maps</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Request an Estimate / Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-neutral-900/80 border border-neutral-800 p-8 sm:p-10 space-y-6">
                <div>
                  <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">FREE REPAIR ESTIMATE</span>
                  <h2 className="font-[family-name:var(--font-heading)] text-3xl uppercase text-foreground mt-1">
                    Send Us a Message
                  </h2>
                  <p className="text-neutral-300 text-sm mt-2 font-sans">
                    Have questions about collision repair, fender replacement, or spray painting? Fill out the form below or call us directly at (718) 693-9913.
                  </p>
                </div>

                {form.sent ? (
                  <div className="p-6 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      <h3 className="font-bold text-lg text-white">Estimate Request Received</h3>
                    </div>
                    <p className="text-sm">
                      Thank you for contacting Major Queens Body & Fender. Our shop manager will review your request and call you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={form.onSubmit} className="space-y-5">
                    {form.honeypot}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-xs uppercase font-mono font-bold text-neutral-300 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-amber-400 transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs uppercase font-mono font-bold text-neutral-300 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          placeholder=""
                          className="w-full px-4 py-3 rounded bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-amber-400 transition-colors text-sm font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="vehicle" className="block text-xs uppercase font-mono font-bold text-neutral-300 mb-1.5">
                          Vehicle Make, Model & Year
                        </label>
                        <input
                          type="text"
                          id="vehicle"
                          name="vehicle"
                          placeholder="2022 Toyota Camry"
                          className="w-full px-4 py-3 rounded bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-amber-400 transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-xs uppercase font-mono font-bold text-neutral-300 mb-1.5">
                          Service Needed
                        </label>
                        <select
                          id="service"
                          name="service"
                          className="w-full px-4 py-3 rounded bg-neutral-950 border border-neutral-800 text-white focus:outline-none focus:border-amber-400 transition-colors text-sm"
                        >
                          <option value="Collision Repair">Collision Repair</option>
                          <option value="Spray Shop / Paint Booth">Spray Shop / Paint Booth</option>
                          <option value="Fender & Bumper Replacement">Fender & Bumper Replacement</option>
                          <option value="Dent / Scratch Refinishing">Dent / Scratch Refinishing</option>
                          <option value="General Free Estimate">General Free Estimate</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs uppercase font-mono font-bold text-neutral-300 mb-1.5">
                        Details / Description of Damage *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Please describe the auto body damage or spray refinishing required..."
                        className="w-full px-4 py-3 rounded bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-amber-400 transition-colors text-sm"
                      />
                    </div>

                    {form.failed && (
                      <div className="p-3 rounded bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{form.error || "Failed to send form. Please try again or call us."}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={form.sending}
                      className="w-full py-4 rounded bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-98 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{form.sending ? "Submitting Request..." : "Request Free Estimate"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
