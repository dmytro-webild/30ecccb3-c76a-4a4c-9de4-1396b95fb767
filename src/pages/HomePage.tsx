import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Mad Parrot"
        label="Creative engine active"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Mad Parrot: We speak creative code"
          description="Transforming abstract ideas into high-converting digital realities. We do not just build, we evolve."
          tags={[
            "Digital Evolution",
            "Branding & Code",
            "Conversion Design"
          ]}
          primaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Agency ethos"
          title="Unruly creative vision delivered with disciplined precision."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Our Expertise"
          title="Services that move the needle"
          items={[
            {
              title: "Digital Transformation",
              description: "High-performance web applications and intuitive digital product interfaces engineered for scalable growth.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-web-designer-taking-notes-office_23-2149749859.jpg",
              imageAlt: "Female web designer taking notes in the office",
              href: "#contact"
            },
            {
              title: "Brand Evolution",
              description: "Strategic visual identities, positioning systems, and bold creative direction that command attention.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797686.jpg",
              imageAlt: "futuristic office interior",
              href: "#contact"
            },
            {
              title: "Conversion Engineering",
              description: "Data-led user paths and high-converting landing pages built to maximize engagement and revenue.",
              imageSrc: "https://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821338.jpg",
              imageAlt: "futuristic kitchen interior",
              href: "#contact"
            }
          ]}
          linkText="Explore service"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Selected Works"
          description="Explore digital experiences and high-impact visual identity systems designed for scale."
          note="Interactive 3D particle models."
          hint="Hover to interact"
          touchHint="Drag to rotate"
          primaryButton={{
            text: "View All Works",
            href: "#contact"
          }}
        />
      </div>

      <div id="galaxy" data-webild-section="MetricsLiveReadout" data-webild-section-id="MetricsLiveReadout-1" data-section="galaxy">
        <MetricsLiveReadout
          title="Data-driven impact"
          description="We measure success by real revenue growth, elevated brand reach, and high-impact digital transformations."
          items={[
            {
              value: "150+",
              label: "Projects Completed"
            },
            {
              value: "2.4x",
              label: "Avg Conversion Lift"
            },
            {
              value: "45+",
              label: "Brand Evolutions"
            },
            {
              value: "99.8%",
              label: "Client Satisfaction"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Social Proof"
          title="Client success stories"
          items={[
            {
              quote: "Mad Parrot transformed our digital strategy with unmatched expertise and high-impact visual design.",
              name: "Aria Vance",
              role: "CEO, Nexa Tech",
              imageSrc: "https://img.b2bpic.net/free-photo/spotlight-portrait-golden-hour_23-2151915108.jpg",
              imageAlt: "Spotlight portrait during golden hour"
            },
            {
              quote: "The most creative agency team we have ever worked with. Fast, inventive, and conversion focused.",
              name: "Kai Lindqvist",
              role: "Product Manager, Velo",
              imageSrc: "https://img.b2bpic.net/free-photo/asianindian-business-man-handsome-man-using-smart-phone-yellow-wall_231208-2664.jpg",
              imageAlt: "Asianindian business man handsome man using smart phone on yellow wall"
            },
            {
              quote: "They delivered our rebranding ahead of schedule and blew every single key performance metric out of the water.",
              name: "Maya Sterling",
              role: "Marketing Director, Lumina",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-attractive-young-woman-isolated_273609-36080.jpg",
              imageAlt: "Close up portrait of an attractive young woman isolated"
            },
            {
              quote: "Professional, remarkably fast, and incredibly inventive. Mad Parrot elevated our brand identity instantly.",
              name: "Jaxon Thorne",
              role: "Founder, Pulse Media",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-african-american-man-wearing-sunglasses_23-2148932874.jpg",
              imageAlt: "Portrait young african american man wearing sunglasses"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Start a project."
          namePlaceholder="Your name"
          emailPlaceholder="Work email"
          buttonText="Get in touch"
          successText="Thanks! We'll be in touch within 24 hours."
          errorText="Please enter a valid email address."
          sendingText="Sending..."
          sendErrorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
