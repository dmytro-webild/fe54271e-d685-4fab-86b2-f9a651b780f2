import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import TeamSaturateCards from "@/components/sections/team/TeamSaturateCards";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Car Deserves To Look Its Best"
          description="Quality body work, honest pricing, and clear communication from experienced professionals on Erasmus Street."
          stats={[
            {
              value: "20+",
              label: "Years Service"
            },
            {
              value: "100%",
              label: "Honest Repair"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149487006.jpg"
          imageAlt="car door being painted"
          primaryButton={{
            text: "Request Estimate",
            href: "#cta-checker-flag-1"
          }}
          secondaryButton={{
            text: "Call Our Shop",
            href: "tel:7186939913"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Collision and auto body craftsmanship"
          items={[
            {
              title: "Collision Repair",
              description: "Complete structural alignment, frame straightening, and panel restoration after an accident.",
              meta: "Brooklyn Shop",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/service-worker-painting-car-auto-service_23-2149486995.jpg",
              imageAlt: "Service worker painting car in auto service"
            },
            {
              title: "Dent Removal",
              description: "Precision body repairs to eliminate minor dings, surface creases, and deep dents.",
              meta: "Expert Service",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-photo-restored-retro-car-door-stylish-tuned-old-car_613910-20516.jpg",
              imageAlt: "restored retro car door handle"
            },
            {
              title: "Scratch Repair",
              description: "Buffing, refinishing, and clear coat restoration to erase surface scratches cleanly.",
              meta: "Quality Finish",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/man-spraying-powder-paint-car-door-side-view_23-2149714301.jpg",
              imageAlt: "Man spraying powder paint on car door side view"
            },
            {
              title: "Fender Repair",
              description: "Restoring bent, cracked, or misaligned auto fenders for seamless factory fit.",
              meta: "Precision Fit",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-male-mechanic-checking-car-back_23-2148327510.jpg",
              imageAlt: "mechanic working on car body"
            },
            {
              title: "Auto Body Painting",
              description: "Computerized color matching and premium spray refinishing for full body panels.",
              meta: "Exact Color Match",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/male-mechanic-working-auto-repair-shop-car_23-2150376958.jpg",
              imageAlt: "Male mechanic working in auto repair shop on car"
            }
          ]}
          viewText="Details"
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Transparent Brooklyn Repair Pricing"
          ariaLabel="Auto body repair pricing and estimate options"
          items={[
            {
              name: "Free Estimate",
              price: "$0",
              period: "per vehicle",
              description: "Comprehensive visual inspection and clear written cost breakdown before any repair begins.",
              features: [
                "In-person shop inspection",
                "Detailed written quote",
                "Clear repair explanations",
                "No obligation"
              ],
              cta: {
                text: "Get Estimate",
                href: "#cta-checker-flag-1"
              },
              featured: false
            },
            {
              name: "Dent & Scratch",
              price: "Quote",
              period: "per repair",
              description: "Precision paintless dent removal and scratch touch-ups for minor vehicle exterior damage.",
              features: [
                "Paintless dent repair",
                "Color match touch-up",
                "Surface panel buffing",
                "Fast shop turnaround"
              ],
              cta: {
                text: "Contact Shop",
                href: "#cta-checker-flag-1"
              },
              featured: true
            },
            {
              name: "Major Collision",
              price: "Quote",
              period: "per project",
              description: "Complete structural, fender, and body restoration with honest pricing and experienced technicians.",
              features: [
                "Fender and body repair",
                "Structural realignment",
                "Full paint matching",
                "Direct communication"
              ],
              cta: {
                text: "Call Shop",
                href: "#cta-checker-flag-1"
              },
              featured: false
            }
          ]}
        />
      </div>

      <div id="team-saturate-cards" data-webild-section="TeamSaturateCards" data-webild-section-id="TeamSaturateCards-1" data-section="team-saturate-cards">
        <TeamSaturateCards
          title="Our Brooklyn Repair Team"
          items={[
            {
              name: "Liam Foster",
              role: "Master Collision Tech",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-mechanic-standing-repair-garage_1170-1600.jpg",
              imageAlt: "Happy mechanic standing at repair garage"
            },
            {
              name: "Hannah Morales",
              role: "Service Advisor",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-car-showroom-choosing-car_1303-19785.jpg",
              imageAlt: "Young woman in a car showroom choosing a car"
            },
            {
              name: "Kevin Carter",
              role: "Auto Body Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/car-mechanic-uniform-handling-engine-pistons_23-2147897829.jpg",
              imageAlt: "Car mechanic in uniform handling engine pistons"
            },
            {
              name: "Imogen Henderson",
              role: "Customer Service Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-blue-uniform-posing-with-clipboard-pencil_114579-49094.jpg",
              imageAlt: "Young woman in blue uniform posing with clipboard and pencil . "
            },
            {
              name: "James Patel",
              role: "Paint Finish Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/man-wearing-protective-equipment-high-angle_23-2149714275.jpg",
              imageAlt: "mechanic holding paint spray gun"
            },
            {
              name: "Megan Hayes",
              role: "Repair Coordinator",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-delivery-woman-blue-uniform-cap-holding-clipboard-pencil-looking-confused-very-anxious-standing-pink-wall_141793-64499.jpg",
              imageAlt: "Middle aged delivery woman in blue uniform and cap holding clipboard and pencil looking confused and very anxious standing over pink wall"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580570.jpg",
              imageAlt: "Car being taking care of in workshop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-auto-repairer-working-shop-car_23-2150170030.jpg",
              imageAlt: "Female auto repairer working in the shop on a car"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3081.jpg",
              imageAlt: "close up of car headlight"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/carpentry-concept_23-2147773410.jpg",
              imageAlt: "Carpentry concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hand-wrapping-car-with-blue-cover_23-2149385686.jpg",
              imageAlt: "High angle hand wrapping car with blue cover"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-tattoos-producing-craft-beer_23-2148110879.jpg",
              imageAlt: "Man with tattoos producing craft beer"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580555.jpg",
              imageAlt: "Car being taking care of in workshop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-rear-view-mirror_1339-3040.jpg",
              imageAlt: "side rear-view mirror of car"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="What Our Customers Say"
          ariaLabel="Customer testimonials for Major Queens Body & Fender Corp"
          interval={6000}
          items={[
            {
              name: "Liam Foster",
              role: "20-Year Customer",
              quote: "Been coming here for over 20 years, *impeccable work* and great customer service!",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg",
              imageAlt: "customer reviewing paperwork with mechanic"
            },
            {
              name: "Hannah Morales",
              role: "Brooklyn Resident",
              quote: "*Reliable, honest*, and experienced team that explains everything clearly.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-white-shirt-coverall-repairing-engine_7502-4404.jpg",
              imageAlt: "Female mechanic in white shirt and coverall repairing engine"
            },
            {
              name: "Kevin Carter",
              role: "Local Driver",
              quote: "Excellent professional service. Very clear explanations of what was needed and *fair prices*.",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanics-repairing-car-workshop_329181-11840.jpg",
              imageAlt: "Mechanics repairing a car in the workshop"
            },
            {
              name: "Imogen Henderson",
              role: "Flatbush Resident",
              quote: "Great price, fast service, the guys working here were really kind. *Highly recommend*.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-people-looking-car_23-2150171244.jpg",
              imageAlt: "Side view people looking at car"
            },
            {
              name: "James Patel",
              role: "Repeat Client",
              quote: "Major is a professional, and his team *gets the job done right* every single time.",
              imageSrc: "https://img.b2bpic.net/free-photo/be-careful-time-woman-auto-salon-with-employee-blue-uniform-taking-her-repaired-car-back_146671-16123.jpg",
              imageAlt: "Be careful next time. Woman in the auto salon with employee in blue uniform taking her repaired car back"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Frequently asked questions"
          items={[
            {
              title: "How do I get an estimate for my vehicle?",
              description: "Call us directly at (718) 693-9913 or bring your car to our shop at 10 Erasmus St, Brooklyn, NY 11226. We inspect the damage and discuss repair options."
            },
            {
              title: "Are your collision repair estimates completely free?",
              description: "Yes, we evaluate all necessary fender and body repairs at no charge, providing clear upfront pricing before any work begins."
            },
            {
              title: "Do you offer precise factory paint matching?",
              description: "Yes, our technicians match factory paint codes precisely for all car makes and models, restoring your vehicle's original seamless finish."
            },
            {
              title: "How long does body repair or paint work take?",
              description: "Turnaround depends on the scope of collision or fender damage. We provide clear timeframes upon inspection and work efficiently to get you back on the road."
            }
          ]}
          ariaLabel="Frequently Asked Questions"
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to repair your car with us today?"
          primaryCta={{
            text: "Call (718) 693-9913",
            href: "tel:7186939913"
          }}
          secondaryCta={{
            text: "Get Directions",
            href: "https://maps.google.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
          }}
        />
      </div>
    </>
  );
}
