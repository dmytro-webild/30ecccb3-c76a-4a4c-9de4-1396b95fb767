import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";

export default function ServicesPage() {
  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-16">
        <ServicesTiltCards
          tag="SERVICES"
          title="MAD PARROT CAPABILITIES"
          description="Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses & individuals."
          linkText="START A BRIEF"
        />

        <StatementStarPassage
          label="EXECUTION & QUALITY"
          title="GROUNDED IN INTENTIONAL STORYTELLING"
          description="Every capability we offer is backed by relentless attention to detail and cinema-grade execution. We partner with leaders, founders, and studios to turn bold concepts into high-converting visual assets."
        />

        <ContactInlineField
          title="INQUIRE ABOUT OUR SERVICES"
          subtitle="CONTACT US"
          description="Share your project requirements with our team and receive a tailored proposal."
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
