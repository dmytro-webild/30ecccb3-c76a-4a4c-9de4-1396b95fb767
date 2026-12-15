import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Mad Parrot"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#model"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Work",
              href: "#model"
            }
          ]}
          primaryButton={{
            text: "Get in Touch",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="grain">
        <div className="kit-pattern" aria-hidden="true" />
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Mad Parrot"
          note="High-impact creative agency delivering digital transformation, bold branding, and conversion-focused interactive design."
          columns={[
            {
              title: "Agency",
              links: [
                {
                  text: "Overview",
                  href: "#home"
                },
                {
                  text: "Our Approach",
                  href: "#stars"
                },
                {
                  text: "Capabilities",
                  href: "#services"
                },
                {
                  text: "Selected Works",
                  href: "#model"
                }
              ]
            },
            {
              title: "Results",
              links: [
                {
                  text: "Data & Metrics",
                  href: "#galaxy"
                },
                {
                  text: "Client Stories",
                  href: "#testimonial"
                },
                {
                  text: "Start a Brief",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Get in Touch",
                  href: "#contact"
                },
                {
                  text: "Twitter",
                  href: "https://twitter.com"
                },
                {
                  text: "LinkedIn",
                  href: "https://linkedin.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Mad Parrot. All rights reserved."
        />
      </footer>
    </div>
  );
}
