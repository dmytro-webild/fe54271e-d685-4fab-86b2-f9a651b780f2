import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="rule" data-pattern="rails">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="Major Queens Body & Fender"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Our Work",
              href: "#gallery"
            },
            {
              name: "Reviews",
              href: "#testimonial-highlight-skip"
            },
            {
              name: "Contact",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Call (718) 693-9913",
            href: "tel:(718) 693-9913"
          }}
          socials={[
            {
              text: "Directions",
              href: "#cta-checker-flag-1"
            },
            {
              text: "Call Us",
              href: "tel:(718) 693-9913"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="rule" data-pattern="rails">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Major Queens Body & Fender Corp"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Our Work",
                  href: "#gallery"
                },
                {
                  text: "Reviews",
                  href: "#testimonial-highlight-skip"
                }
              ]
            },
            {
              title: "Visit Us",
              links: [
                {
                  text: "10 Erasmus St, Brooklyn, NY 11226",
                  href: "https://maps.google.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
                },
                {
                  text: "Mon-Fri 8:00 AM - 5:00 PM",
                  href: "#cta-checker-flag-1"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "info@majorqueensbodyfender.com",
                  href: "mailto:info@majorqueensbodyfender.com"
                },
                {
                  text: "(718) 693-9913",
                  href: "tel:7186939913"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Major Queens Body & Fender Corp. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
