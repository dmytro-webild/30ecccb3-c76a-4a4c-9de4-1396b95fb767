import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import MetricsLiveReadout from "@/components/sections/metrics/MetricsLiveReadout";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";

export default function WorkPage() {
  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-16">
        <TestimonialPaperCarousel
          tag="SELECTED WORK & STORIES"
          title="TRUSTED BY LEADING BRANDS & STUDIOS"
          description="Explore case studies, campaigns, and endorsements from producers, marketing leaders, and founders who partner with Mad Parrot."
          items={[
            {
              quote: "Mad Parrot delivered an extraordinary 360 rebranding and film PR campaign that exceeded every benchmark.",
              name: "Siddharth Malhotra",
              role: "Producer, Horizon Films",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-sitting-near-dark-wall_158538-11258.jpg",
              imageAlt: "portrait of handsome fashion stylish hipster businessman model dressed in elegant brown suit sitting near dark wall"
            },
            {
              quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
              name: "Aria Vance",
              role: "CMO, Velo Global",
              imageSrc: "https://img.b2bpic.net/free-photo/women-career-education-people-concept-portrait-smart-attractive-woman-sitting-floor-lean-wall-as-relaxing-have-break-after-courses-holding-mobile-phone-smiling-happy_197531-22171.jpg",
              imageAlt: "Women career, education and people concept. Portrait of smart attractive woman sitting on floor and lean wall as relaxin"
            },
            {
              quote: "From social media activation to press publicity, Mad Parrot turned our launch into a trending nationwide campaign.",
              name: "Ali Khan",
              role: "Managing Director, Studio X",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-handsome-middle-aged-man-with-beard-hairstyle-dressed-elegant-formal-suit-textured-dark-background-studio_613910-19887.jpg",
              imageAlt: "Close-up portrait of a handsome middle-aged man with beard and hairstyle dressed in an elegant formal suit on a textured"
            }
          ]}
        />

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
