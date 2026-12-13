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
              href: "/"
            },
            {
              name: "Spray Shop & Services",
              href: "/services"
            },
            {
              name: "Directions & Contact",
              href: "/contact"
            },
            {
              name: "About Us",
              href: "/about"
            }
          ]}
          cta={{
            text: "Call Now: (718) 693-9913",
            href: "tel:+17186939913"
          }}
          socials={[
            {
              text: "Directions",
              href: "/contact"
            },
            {
              text: "Call Us",
              href: "tel:+17186939913"
            }
          ]}
        />
      </header>

      <main className="flex-grow pb-16 lg:pb-0" data-button="yellow" data-card="rule" data-pattern="rails">
        <Outlet />
      </main>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] flex items-center justify-between gap-3 p-3 bg-deep/95 backdrop-blur-md border-t border-border lg:hidden shadow-2xl">
        <a
          href="tel:+17186939913"
          className="flex-1 text-center py-2.5 px-3 bg-primary text-primary-foreground font-bold uppercase tracking-wider rounded-[var(--radius-button)] text-xs sm:text-sm shadow-md transition-transform active:scale-95"
        >
          Call (718) 693-9913
        </a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2.5 px-3 bg-secondary text-secondary-foreground font-bold uppercase tracking-wider rounded-[var(--radius-button)] text-xs sm:text-sm border border-border shadow-md transition-transform active:scale-95"
        >
          Directions
        </a>
      </div>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Major Queens Body & Fender"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "Spray Shop & Services",
                  href: "/services"
                },
                {
                  text: "Directions & Contact",
                  href: "/contact"
                },
                {
                  text: "About Us",
                  href: "/about"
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
                  text: "Just 2 Blocks Off Church Ave",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Call: (718) 693-9913",
                  href: "tel:+17186939913"
                },
                {
                  text: "Get Directions",
                  href: "/contact"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Major Queens Body & Fender Corp. All rights reserved.",
            href: "/"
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
