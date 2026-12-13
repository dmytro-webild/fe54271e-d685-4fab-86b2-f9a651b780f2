import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import MobileBottomBar from "@/components/MobileBottomBar";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground pb-20 lg:pb-0">
      <Header />
      <main className="flex-grow">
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
              title: "Visit Us (Flatbush)",
              links: [
                {
                  text: "10 Erasmus St, Brooklyn, NY 11226",
                  href: "https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                },
                {
                  text: "Just 2 Blocks Off Church Ave",
                  href: "/contact"
                },
                {
                  text: "Mon-Fri 8:00 AM - 5:00 PM",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Contact Shop",
              links: [
                {
                  text: "(718) 693-9913",
                  href: "tel:+17186939913"
                },
                {
                  text: "Get Directions (Google)",
                  href: "https://www.google.com/maps/search/?api=1&query=10+Erasmus+St,+Brooklyn,+NY+11226"
                },
                {
                  text: "Get Directions (Apple)",
                  href: "https://maps.apple.com/?q=10+Erasmus+St,+Brooklyn,+NY+11226"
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
              text: "Privacy Policy",
              href: "#"
            }
          ]}
        />
      </footer>

      {/* Sticky Mobile Bar for drivers on the road */}
      <MobileBottomBar />
    </div>
  );
}
