import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ModelStage from "@/components/kit/ModelStage";
import MadParrotLogo from "@/components/models/MadParrotLogo";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop />

      <ModelStage
        model={<MadParrotLogo />}
        size={2.4}
        autoRotate={6}
      />

      <LoaderParticleCount
        brand="Mad Parrot"
        label="360° Creative Engine Active"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home" data-model='[{"x":0.35,"ry":-20,"rx":8,"scale":1.1}]'>
        <HeroDrift
          title="Mad Parrot: 360° Creative Solutions"
          description="High-impact Branding, Publicity, Film PR, and Social Media campaigns engineered to transform brands."
          tags={[
            "Brand Architecture",
            "Publicity & Film PR",
            "Social & Campaigns",
            "360° Creative"
          ]}
          primaryButton={{
            text: "Start a Brief",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars" data-model='[{"x":0,"ry":0,"rx":5,"scale":1.25}]'>
        <StatementStarPassage
          label="Agency Ethos"
          title="Fearless creative direction backed by high-converting strategic execution."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services" data-model='[{"x":-0.38,"ry":25,"rx":-10,"scale":1.0}]'>
        <ServicesTiltCards
          tag="360° Creative Solutions"
          title="Capabilities engineered for brand leadership"
          items={[
            {
              title: "Branding & Visual Identity",
              description: "Comprehensive brand positioning, visual architecture, custom typography systems, and high-impact identity design.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-web-designer-taking-notes-office_23-2149749859.jpg?_wi=2",
              imageAlt: "Branding and design process",
              href: "#contact"
            },
            {
              title: "Publicity & Film PR",
              description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797686.jpg?_wi=2",
              imageAlt: "Film PR and media production",
              href: "#contact"
            },
            {
              title: "Social Media & Growth",
              description: "Viral content creation, creator partnerships, data-driven audience activation, and high-converting ad creative.",
              imageSrc: "https://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821338.jpg?_wi=2",
              imageAlt: "Social media creative studio",
              href: "#contact"
            }
          ]}
          linkText="Explore solution"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model" data-model='[{"x":0,"ry":-35,"rx":15,"scale":1.35}]'>
        <AboutParticleShape
          title="Extruded 3D Brand Model"
          description="We engineer dynamic 3D visual identities and immersive digital environments that elevate brand presence."
          note="Drag or scroll to rotate and inspect the custom 3D Mad Parrot model."
          hint="Scroll & drag to rotate 3D logo"
          touchHint="Drag to rotate 3D logo"
          primaryButton={{
            text: "Start Your Campaign",
            href: "#contact"
          }}
        />
      </div>

      <div id="galaxy" data-webild-section="MetricsLiveReadout" data-webild-section-id="MetricsLiveReadout-1" data-section="galaxy" data-model='[{"x":0.35,"ry":30,"rx":-15,"scale":1.1}]'>
        <MetricsLiveReadout
          title="Measurable creative impact"
          description="We measure success through expanded brand reach, viral audience engagement, and high revenue conversion."
          items={[
            {
              value: "250+",
              label: "360° Campaigns Delivered"
            },
            {
              value: "3.5x",
              label: "Average Brand Reach Lift"
            },
            {
              value: "60+",
              label: "Film PR Campaigns"
            },
            {
              value: "99.4%",
              label: "Client Retention Rate"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial" data-model='[{"x":-0.35,"ry":-15,"rx":10,"scale":1.0}]'>
        <TestimonialPaperCarousel
          tag="Client Stories"
          title="What our partners say"
          items={[
            {
              quote: "Mad Parrot delivered an extraordinary 360 rebranding and film PR campaign that exceeded every benchmark.",
              name: "Siddharth Malhotra",
              role: "Producer, Horizon Films",
              imageSrc: "https://img.b2bpic.net/free-photo/spotlight-portrait-golden-hour_23-2151915108.jpg?_wi=2",
              imageAlt: "Film producer portrait"
            },
            {
              quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
              name: "Aria Vance",
              role: "CMO, Velo Global",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-attractive-young-woman-isolated_273609-36080.jpg?_wi=2",
              imageAlt: "Marketing Director portrait"
            },
            {
              quote: "From social media activation to press publicity, Mad Parrot turned our launch into a nationwide trending event.",
              name: "Karan Johar",
              role: "Managing Director, Studio X",
              imageSrc: "https://img.b2bpic.net/free-photo/asianindian-business-man-handsome-man-using-smart-phone-yellow-wall_231208-2664.jpg?_wi=2",
              imageAlt: "Studio Director portrait"
            },
            {
              quote: "Incredible speed, stunning visual identity, and flawless publicity management. Mad Parrot is top tier.",
              name: "Maya Sterling",
              role: "Founder, Apex Creative",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-african-american-man-wearing-sunglasses_23-2148932874.jpg?_wi=2",
              imageAlt: "Creative Founder portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact" data-model='[{"x":0.35,"ry":20,"rx":5,"scale":1.05}]'>
        <ContactInlineField
          title="Let's build something iconic."
          namePlaceholder="Your Name / Studio"
          emailPlaceholder="Work Email"
          buttonText="Send Brief"
          successText="Thank you! Our creative team will be in touch within 24 hours."
          errorText="Please enter a valid work email address."
          sendingText="Sending brief..."
          sendErrorText="Unable to send brief. Please try again."
        />
      </div>
    </>
  );
}
