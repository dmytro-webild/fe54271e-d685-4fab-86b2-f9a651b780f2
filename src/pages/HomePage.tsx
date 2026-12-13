import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import ServicesTwoColumnPreview from "@/components/sections/services/ServicesTwoColumnPreview";
import LocationChurchAveBanner from "@/components/sections/location/LocationChurchAveBanner";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Expert Collision Repair, Auto Body & Custom Spray Shop — Just 2 Blocks Off Church Avenue."
          description="Factory-grade computerized paint matching, full-body resprays, and precision fender and collision restoration for Brooklyn drivers. Easy access right off Church Ave in Flatbush."
          stats={[
            {
              value: "20+",
              label: "Years Experience"
            },
            {
              value: "100%",
              label: "Factory Color Match"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797185402371-2kehivy2.jpg"
          imageAlt="Service worker painting car in auto service"
          primaryButton={{
            text: "Call Now: (718) 693-9913",
            href: "tel:+17186939913"
          }}
          secondaryButton={{
            text: "Get Directions",
            href: "/contact"
          }}
          loader={true}
        />
      </div>

      <div id="services-preview" data-webild-section="ServicesTwoColumnPreview" data-webild-section-id="ServicesTwoColumnPreview-1" data-section="services-preview">
        <ServicesTwoColumnPreview />
      </div>

      <div id="location-banner" data-webild-section="LocationChurchAveBanner" data-webild-section-id="LocationChurchAveBanner-1" data-section="location-banner">
        <LocationChurchAveBanner />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Craftsmanship Gallery"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186683379-pt85fclx.png",
              imageAlt: "Car being taking care of in workshop"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186116905-unk6qxts.jpg",
              imageAlt: "Auto repairer working in the shop on a car"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186957731-2kmoz7oq.png",
              imageAlt: "Close up of restored car headlight"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186832094-5lkzjz7y.jpg",
              imageAlt: "Wrapping and masking car for spray painting"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186542400-kmrp7yaz.png",
              imageAlt: "Man spraying paint on car door"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797186700118-w1wrz8bi.jpg",
              imageAlt: "Side rear-view mirror of painted car"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="What Brooklyn Drivers Say"
          ariaLabel="Customer testimonials for Major Queens Body & Fender"
          interval={6000}
          items={[
            {
              name: "rueben martinez",
              role: "Flatbush Driver",
              quote: "Excellent *professional* service. Very *clear* explanations of what was needed and *fair prices.*",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg",
              imageAlt: "Customer reviewing paperwork with mechanic"
            },
            {
              name: "nicklita nelson",
              role: "Church Ave Resident",
              quote: "I was very *pleased* with my car when I got it. I took my car In for A *dent and scratch REPAIR.* It was brand new again. I am recommending this place if *anyone* needs any mechanical needs.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-white-shirt-coverall-repairing-engine_7502-4404.jpg",
              imageAlt: "Female mechanic in white shirt and coverall"
            },
            {
              name: "JiM G",
              role: "Local Brooklyn Driver",
              quote: "Great service and fair pricing. Derek is the manager and he was *awesome* kept me in the loop of the repairs and gave me a very fair price. *He does business the right way.* I strongly recommend *Major Queens Body &Fender!*",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHvszAFTrBkbsCbiJqWTXgB8g3/uploaded-1797187629039-rv3xqs07.jpg",
              imageAlt: "Mechanics repairing a car in the workshop"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Frequently Asked Questions"
          items={[
            {
              title: "What is your business schedule and operating hours?",
              description: "We are open Monday through Saturday from 8:00 AM to 7:00 PM. We are closed on Sundays."
            },
            {
              title: "Where is Major Queens Body & Fender located?",
              description: "We are located at 10 Erasmus St, Brooklyn, NY 11226 — just two blocks off Church Avenue in Flatbush for easy drop-offs and shop access."
            },
            {
              title: "How do I request an auto body or paint estimate?",
              description: "Call us directly at (718) 693-9913 or use our online estimate request form to submit your vehicle info and damage notes for a free written quote."
            },
            {
              title: "Do you offer computerized factory paint matching?",
              description: "Yes! Our spray booth facility utilizes computerized factory color matching to ensure your car's new coat seamlessly mirrors original OEM specs."
            },
            {
              title: "What collision repair services do you perform?",
              description: "We handle complete structural frame straightening, fender alignment, bumper replacement, dent repair, and scratch refinishing."
            }
          ]}
          ariaLabel="Frequently Asked Questions"
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready for Expert Body & Paint Repairs?"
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
    </>
  );
}
