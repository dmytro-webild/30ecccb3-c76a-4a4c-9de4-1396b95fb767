import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";

export default function AboutPage() {
  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-16">
        <AboutParticleShape
          tag="ABOUT MAD PARROT"
          title="BUILT ON PASSION FOR VISUAL STORYTELLING"
          description="Mad Parrot was founded to create visuals that do more than showcase a service or brand — we tell a story. From residential and commercial cinematography to full-scale brand architecture and film PR, every project is shaped with intent."
          note="With sharp creative direction and meticulous attention to detail, we ensure every campaign feels intentional, distinctive, and unmistakably premium."
          primaryButton={{
            text: "START YOUR CAMPAIGN",
            href: "/contact"
          }}
          skills={["BRAND ARCHITECTURE", "PUBLICITY & FILM PR", "SOCIAL & CAMPAIGNS", "360° CREATIVE PRODUCTION"]}
        />

        <StatementStarPassage
          label="OUR PHILOSOPHY"
          title="GROUNDED IN INTENTIONAL STORYTELLING"
          description="Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose."
        />

        <MetricsLiveReadout
          note="OUR TRACK RECORD"
          title="MEASURABLE CREATIVE RESULTS"
          description="We measure success through expanded audience reach, press coverage, and conversion-focused growth."
          items={[
            {
              value: "100+",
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

        <ContactInlineField
          title="LET'S CREATE TOGETHER"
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
