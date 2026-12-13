import { ShieldCheck, Wrench, Award } from "lucide-react";
import TeamSaturateCards from "@/components/sections/team/TeamSaturateCards";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function AboutPage() {
  return (
    <>
      {/* ─── Page Header Banner ─── */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#080b10] via-[#0d1117] to-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            <Award className="w-3.5 h-3.5" /> BROOKLYN CRAFTSMANSHIP & HONESTY
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            About Major Queens <span className="text-amber-400">Body & Fender</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-sans leading-relaxed">
            For over two decades, drivers across Brooklyn have trusted our Erasmus Street shop for factory-grade collision repair, computerized paint matching, and dependable service.
          </p>
        </div>
      </section>

      {/* ─── Shop Story & Principles ─── */}
      <section className="py-16 sm:py-24 bg-[#0d1117] border-b border-neutral-800">
        <div className="w-[var(--container)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest">OUR STORY & VALUES</span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl uppercase text-foreground leading-tight">
                Quality Body Work. Honest Service. Experienced Professionals.
              </h2>

              <p className="text-neutral-300 text-base leading-relaxed font-sans">
                Tucked just two blocks off Church Avenue on Erasmus Street, Major Queens Body & Fender Corp was founded on a simple principle: treat every car with mechanical precision and every customer with complete honesty.
              </p>

              <p className="text-neutral-300 text-base leading-relaxed font-sans">
                Whether you need a full panel respray in our climate-controlled spray booth, precision frame alignment following an accident, or minor dent refinishing, our master technicians take pride in delivering showroom-quality results.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg bg-neutral-900/80 border border-neutral-800">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Honest Pricing</span>
                  </div>
                  <p className="text-xs text-neutral-400">Written estimates upfront with no hidden fees or surprise charges.</p>
                </div>

                <div className="p-4 rounded-lg bg-neutral-900/80 border border-neutral-800">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1">
                    <Wrench className="w-4 h-4 shrink-0" />
                    <span>Factory Precision</span>
                  </div>
                  <p className="text-xs text-neutral-400">Computerized paint code matching and unibody frame realignment.</p>
                </div>
              </div>
            </div>

            {/* Shop Image / Stats Panel */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-neutral-900 shadow-2xl p-2">
                <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                  <img
                    src="https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487006.jpg"
                    alt="Major Queens Body & Fender Auto Shop Technician"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded bg-black/80 backdrop-blur-md border border-neutral-800">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 font-bold">10 ERASMUS ST, BROOKLYN</span>
                      <span className="text-neutral-400">2 BLOCKS OFF CHURCH AVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Brooklyn Repair Team Spotlight ─── */}
      <section className="py-16 bg-[#080b10] border-b border-neutral-800">
        <TeamSaturateCards
          title="Meet Our Experienced Mechanics"
          items={[
            {
              name: "Liam Foster",
              role: "Master Collision Tech (20+ Yrs)",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-mechanic-standing-repair-garage_1170-1600.jpg",
              imageAlt: "Happy mechanic standing at repair garage"
            },
            {
              name: "James Patel",
              role: "Paint Finish & Spray Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/man-wearing-protective-equipment-high-angle_23-2149714275.jpg",
              imageAlt: "mechanic holding paint spray gun"
            },
            {
              name: "Kevin Carter",
              role: "Auto Body & Frame Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/car-mechanic-uniform-handling-engine-pistons_23-2147897829.jpg",
              imageAlt: "Car mechanic in uniform handling engine pistons"
            }
          ]}
        />
      </section>

      {/* ─── Repair Work Gallery ─── */}
      <section className="py-16 bg-[#0d1117] border-b border-neutral-800">
        <GalleryRadialArc
          title="Recent Body & Paint Work"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580570.jpg",
              imageAlt: "Car being restored in workshop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3081.jpg",
              imageAlt: "close up of car headlight restoration"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hand-wrapping-car-with-blue-cover_23-2149385686.jpg",
              imageAlt: "Hand wrapping car for custom spray job"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-rear-view-mirror_1339-3040.jpg",
              imageAlt: "side rear-view mirror refinishing"
            }
          ]}
        />
      </section>

      {/* ─── Bottom CTA ─── */}
      <section id="cta">
        <CtaCheckerFlag
          title="Visit our Erasmus Street shop today"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryCta={{
            text: "Get Directions",
            href: "https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
          }}
        />
      </section>
    </>
  );
}
