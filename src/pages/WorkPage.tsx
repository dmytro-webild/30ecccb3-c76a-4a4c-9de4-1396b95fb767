import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";

export default function WorkPage() {
  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-16">
        <MetricsLiveReadout
          note="PROVEN IMPACT"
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
          title="START YOUR NEXT PROJECT"
          subtitle="CONTACT US"
          description="Let's build something extraordinary together. Reach out to discuss your upcoming campaign."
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
