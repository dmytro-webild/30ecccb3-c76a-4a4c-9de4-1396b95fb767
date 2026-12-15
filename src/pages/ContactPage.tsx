import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";

export default function ContactPage() {
  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-16 pb-12">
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
