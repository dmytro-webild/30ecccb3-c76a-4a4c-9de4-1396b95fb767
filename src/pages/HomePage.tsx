import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop />

      <LoaderParticleCount
        brand="Mad Parrot"
        label="Creative Studio"
        introDelay={0.5}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="MADE TO BE SEEN"
          subtitle="360° CREATIVE DIRECTION & PRODUCTION"
          description="Mad Parrot is a high-impact creative agency, devoted to the craft of visual storytelling. From brand films and film PR to short-form contents, we create visuals that feel considered, composed, and authentic — cinema-grade production, shaped with precision and delivered with intent."
          primaryButton={{
            text: "START A BRIEF",
            href: "#contact"
          }}
          introDelay={0.2}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="OUR APPROACH"
          title="GROUNDED IN INTENTIONAL STORYTELLING"
          description="Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="SERVICES"
          title="MAD PARROT CAPABILITIES"
          description="Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses."
          items={[
            {
              title: "BRANDING & VISUAL IDENTITY",
              description: "Comprehensive brand positioning, visual architecture, custom typography systems, and high-impact identity design.",
              imageSrc: "photo://branding visual identity creative agency logo design studio",
              imageAlt: "Branding and design process",
              href: "#contact"
            },
            {
              title: "PUBLICITY & FILM PR",
              description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
              imageSrc: "photo://film pr red carpet movie premiere media production camera",
              imageAlt: "Film PR and media production",
              href: "#contact"
            },
            {
              title: "COMMERCIAL & BRAND FILMS",
              description: "Cinematic commercial films and brand stories crafted with cinema-grade production, precision editing, and intent.",
              imageSrc: "photo://commercial filmmaking camera crew lighting production studio",
              imageAlt: "Commercial film production crew",
              href: "#contact"
            },
            {
              title: "CREATIVE & SHORT-FORM",
              description: "From concept to final frame, we craft creative short-form contents, social activations, and digital experiences.",
              imageSrc: "photo://short form content creation video editing creative studio",
              imageAlt: "Creative short-form content studio",
              href: "#contact"
            }
          ]}
          linkText="VIEW MORE"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          tag="ABOUT MAD PARROT"
          title="BUILT ON PASSION FOR VISUAL STORYTELLING"
          description="Mad Parrot was founded to create visuals that do more than showcase a service or brand — we tell a story. From residential and commercial cinematography to full-scale brand architecture and film PR, every project is shaped with intent."
          note="With sharp creative direction and meticulous attention to detail, we ensure every campaign feels intentional, distinctive, and unmistakably premium."
          primaryButton={{
            text: "START YOUR CAMPAIGN",
            href: "#contact"
          }}
          skills={["BRAND ARCHITECTURE", "PUBLICITY & FILM PR", "SOCIAL & CAMPAIGNS", "360° CREATIVE PRODUCTION"]}
        />
      </div>

      <div id="galaxy" data-webild-section="MetricsLiveReadout" data-webild-section-id="MetricsLiveReadout-1" data-section="galaxy">
        <MetricsLiveReadout
          note="PROVEN IMPACT"
          title="MEASURABLE CREATIVE RESULTS"
          description="We measure success through expanded audience reach, press coverage, and conversion-focused growth."
          items={[
            {
              value: "250+",
              label: "360° CAMPAIGNS DELIVERED"
            },
            {
              value: "3.5x",
              label: "AVERAGE BRAND LIFT"
            },
            {
              value: "60+",
              label: "FILM PR ROLLOUTS"
            },
            {
              value: "99.4%",
              label: "CLIENT RETENTION"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="CLIENT ENDORSEMENTS"
          title="TRUSTED BY LEADING BRANDS & STUDIOS"
          description="What producers, marketing leaders, and founders say about working with Mad Parrot."
          items={[
            {
              quote: "Mad Parrot delivered an extraordinary 360 rebranding and film PR campaign that exceeded every benchmark.",
              name: "Siddharth Malhotra",
              role: "Producer, Horizon Films",
              imageSrc: "photo://film producer man portrait professional studio",
              imageAlt: "Film producer portrait"
            },
            {
              quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
              name: "Aria Vance",
              role: "CMO, Velo Global",
              imageSrc: "photo://corporate woman executive portrait studio",
              imageAlt: "Marketing Director portrait"
            },
            {
              quote: "From social media activation to press publicity, Mad Parrot turned our launch into a trending nationwide campaign.",
              name: "Karan Johar",
              role: "Managing Director, Studio X",
              imageSrc: "photo://studio director executive portrait",
              imageAlt: "Studio Director portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="LET'S CREATE"
          subtitle="CONTACT US"
          description="Share your vision with us — we'll bring it to life through intentional cinematic storytelling and strategic brand direction."
          namePlaceholder="Full Name*"
          emailPlaceholder="Email*"
          buttonText="SUBMIT BRIEF"
          successText="Thank you! Our creative team will be in touch shortly."
          sendingText="Sending brief..."
          sendErrorText="Unable to send brief. Please try again."
        />
      </div>
    </>
  );
}
