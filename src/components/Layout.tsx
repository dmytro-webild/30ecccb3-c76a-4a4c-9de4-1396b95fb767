import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Mad Parrot"
          navItems={[
            {
              name: "HOME",
              href: "/"
            },
            {
              name: "ABOUT",
              href: "/about"
            },
            {
              name: "SERVICES",
              href: "/services"
            },
            {
              name: "WORK",
              href: "/work"
            },
            {
              name: "CONTACT",
              href: "/contact"
            },
            {
              name: "IMPACT",
              href: "/#galaxy"
            }
          ]}
          primaryButton={{
            text: "Get in Touch",
            href: "/contact"
          }}
        />
      </header>
      <main className="flex-grow">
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
                  href: "/"
                },
                {
                  text: "Our Approach",
                  href: "/about"
                },
                {
                  text: "Capabilities",
                  href: "/services"
                },
                {
                  text: "About Us",
                  href: "/about"
                }
              ]
            },
            {
              title: "Results",
              links: [
                {
                  text: "Data & Metrics",
                  href: "/#galaxy"
                },
                {
                  text: "Work & Results",
                  href: "/work"
                },
                {
                  text: "Start a Brief",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Get in Touch",
                  href: "/contact"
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
