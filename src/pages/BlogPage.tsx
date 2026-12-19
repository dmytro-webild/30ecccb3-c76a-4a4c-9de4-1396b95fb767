import { useState } from "react";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import BlurReveal from "@/components/kit/BlurReveal";
import ButtonArrow from "@/components/buttons/ButtonArrow";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import { Calendar, Clock, Tag, X, ArrowUpRight } from "lucide-react";

interface Article {
  id: string;
  title: string;
  category: "CAMPAIGN UPDATES" | "FILM PR" | "CREATIVE STRATEGY" | "BRAND ARCHITECTURE";
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
}

const ARTICLES: Article[] = [
  {
    id: "film-pr-rollout-2026",
    title: "BEHIND THE SCENES: EXECUTING A NATIONWIDE FILM PR ROLLOUT",
    category: "FILM PR",
    date: "DEC 14, 2026",
    readTime: "5 MIN READ",
    featured: true,
    imageSrc: "https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355&_wi=2",
    imageAlt: "Film PR rollout creative production behind the scenes",
    excerpt: "How Mad Parrot orchestrated an immersive publicity campaign across digital networks and premier film festivals, driving record premiere attendance and major press coverage.",
    content: [
      "Securing standout press coverage for independent and studio films requires more than standard media releases. In our latest autumn rollout, Mad Parrot combined targeted media relations with cinema-grade promotional assets.",
      "By tailoring short-form video vignettes for digital platforms while coordinating exclusive feature stories with key culture publications, the campaign generated over 45M impressions prior to release.",
      "Key takeaways from the campaign include the power of early narrative positioning, cohesive press kit architecture, and maintaining high visual fidelity across all media touchpoints."
    ]
  },
  {
    id: "3x-brand-lift-case-study",
    title: "HOW WE ACHIEVED 3.5X BRAND LIFT FOR CINEMATIC CAMPAIGNS",
    category: "CAMPAIGN UPDATES",
    date: "NOV 28, 2026",
    readTime: "4 MIN READ",
    imageSrc: "https://img.b2bpic.net/free-photo/african-american-videographer-works-editing-film-footage-home_482257-126255.jpg",
    imageAlt: "African american videographer works on editing film footage at home",
    excerpt: "A deep dive into our visual narrative strategy that elevated audience retention and converted campaign engagement into measurable brand growth.",
    content: [
      "Brand messaging often fails when it prioritizes features over emotional connection. For our recent brand overhaul campaign, we focused on intentional visual pacing and atmospheric sound design.",
      "The result was a 3.5x increase in organic campaign engagement and a record-high client retention score across all key demographic sectors.",
      "We break down the technical workflow, lighting decisions, and channel-specific edits that contributed to the campaign's success."
    ]
  },
  {
    id: "architecture-of-visual-storytelling",
    title: "THE ARCHITECTURE OF IMPACT: VISUAL STORYTELLING IN 2026",
    category: "CREATIVE STRATEGY",
    date: "NOV 12, 2026",
    readTime: "6 MIN READ",
    imageSrc: "https://img.b2bpic.net/free-photo/businesspeople-planning-tasks-with-sticky-notes_53876-94723.jpg",
    imageAlt: "Businesspeople planning tasks with sticky notes",
    excerpt: "Exploring why minimal typography, intentional motion, and unified color grading create lasting resonance in modern brand campaigns.",
    content: [
      "In an era of visual noise, restraint is a competitive advantage. Clean visual hierarchies and purposeful motion draw focus rather than demanding it.",
      "This article explores how Mad Parrot designs atmospheric digital environments and campaign materials that elevate brand perception.",
      "Discover how subtle kinetic typography and disciplined layout systems keep audiences engaged longer."
    ]
  },
  {
    id: "indie-cinema-publicity",
    title: "ELEVATING INDIE CINEMA: PUBLICITY STRATEGIES THAT GENERATE PRESS",
    category: "FILM PR",
    date: "OCT 30, 2026",
    readTime: "5 MIN READ",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-photographer-groom_23-2150264537.jpg",
    imageAlt: "Side view photographer and groom",
    excerpt: "Navigating festival circuits, press junkets, and digital press kits to give independent cinema the exposure and critical acclaim it deserves.",
    content: [
      "Independent filmmakers face unique publicity challenges in crowded festival markets. Building a compelling media kit and teaser campaign before premiering is essential.",
      "Our team shares tactical insights on how to craft pitch decks, secure film reviews, and coordinate social momentum around festival premiere dates."
    ]
  },
  {
    id: "brand-repositioning-leaders",
    title: "BRAND REDESIGN & DIGITAL RE-POSITIONING FOR MODERN LEADERS",
    category: "BRAND ARCHITECTURE",
    date: "OCT 14, 2026",
    readTime: "4 MIN READ",
    imageSrc: "https://img.b2bpic.net/free-photo/executive-manager-explaining-management-presentation-showing-company-strategy-using-monitor-working-business-project-startup-office-diverse-team-sitting-meeting-table-brainstorming-ideas_482257-27815.jpg",
    imageAlt: "Executive manager explaining management presentation showing company strategy using monitor working at business project ",
    excerpt: "How we help visionary founders and creative studios redefine their brand identity to align with high-value audiences and global markets.",
    content: [
      "A brand identity isn't just a logo; it's the total visual experience across web, print, film, and interactive touchpoints.",
      "Learn how Mad Parrot approaches brand architecture from core positioning to custom design systems and digital campaign execution."
    ]
  },
  {
    id: "cinematic-ads-roi-difference",
    title: "CINEMATIC CAMPAIGNS VS STANDARD ADS: THE ROI DIFFERENCE",
    category: "CAMPAIGN UPDATES",
    date: "SEP 29, 2026",
    readTime: "7 MIN READ",
    imageSrc: "https://img.b2bpic.net/free-photo/man-filming-with-professional-camera_23-2149066322.jpg",
    imageAlt: "Man filming with a professional camera",
    excerpt: "Why high-production value commercials and narrative campaigns consistently outperform standard digital advertisements across conversion metrics.",
    content: [
      "Audiences have developed instant fatigue for formulaic advertising. Narrative-driven content that treats viewers with respect yields significantly higher recall.",
      "We compare data performance between standard digital ads and our cinematic campaign assets across multi-channel distribution."
    ]
  }
];

const CATEGORIES = ["ALL", "CAMPAIGN UPDATES", "FILM PR", "CREATIVE STRATEGY", "BRAND ARCHITECTURE"] as const;

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = activeCategory === "ALL"
    ? ARTICLES
    : ARTICLES.filter(a => a.category === activeCategory);

  const featuredArticle = ARTICLES.find(a => a.featured) || ARTICLES[0];

  return (
    <>
      <FacetGlowBackdrop />
      <div className="pt-[clamp(6rem,12svh,9rem)] pb-[var(--section-space)]">
        {/* Header Section */}
        <section data-section="blog-hero" data-webild-section="BlogHero" className="relative pb-[clamp(1.5rem,3vw,3rem)] text-foreground overflow-x-clip">
          <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
            <div className="kit-glass flex flex-col gap-4 p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
              <BlurReveal delay={0.1}>
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                  CAMPAIGN INSIGHTS & BLOG
                </p>
              </BlurReveal>
              <BlurReveal
                as="h1"
                words="ARTICLES & CAMPAIGN UPDATES"
                delay={0.15}
                className="max-w-[22ch] text-balance text-[length:var(--text-display)] font-light uppercase leading-[1.05] tracking-tight text-foreground"
              />
              <BlurReveal delay={0.25}>
                <p className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
                  Behind-the-scenes strategy, publicity breakthroughs, and creative insights from Mad Parrot&apos;s latest campaigns and film PR rollouts.
                </p>
              </BlurReveal>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section data-section="blog-featured" data-webild-section="BlogFeatured" className="relative py-[clamp(1rem,2vw,2rem)] text-foreground overflow-x-clip">
          <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
            <BlurReveal delay={0.35}>
              <div className="kit-glass grid grid-cols-1 gap-8 items-center p-[1.375rem] lg:grid-cols-12 lg:p-[clamp(2rem,3.5vw,3.5rem)] group">
                <div className="lg:col-span-7 overflow-hidden rounded-[var(--radius-card)] aspect-[16/9] relative kit-card p-0">
                  <img
                    src={featuredArticle.imageSrc}
                    alt={featuredArticle.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-accent-foreground font-mono text-[length:var(--text-label)] font-semibold uppercase px-3 py-1">
                      FEATURED ARTICLE
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center gap-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                    <span className="text-accent font-semibold flex items-center gap-1.5">
                      <Tag className="size-3.5" />
                      {featuredArticle.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3.5" />
                      {featuredArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-balance text-[length:var(--text-h1)] font-light uppercase leading-[1.05] tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-2">
                    <ButtonArrow
                      text="READ ARTICLE"
                      onClick={() => setSelectedArticle(featuredArticle)}
                      variant="primary"
                    />
                  </div>
                </div>
              </div>
            </BlurReveal>
          </div>
        </section>

        {/* Category Filter Tabs */}
        <section data-section="blog-filters" data-webild-section="BlogFilters" className="relative py-[clamp(0.75rem,1.5vw,1.5rem)] text-foreground overflow-x-clip">
          <div className="mx-auto flex w-[var(--container)] flex-col gap-4">
            <div className="kit-glass flex flex-wrap gap-2.5 items-center p-3 lg:p-4">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={active ? "btn-primary text-[length:var(--text-label)]" : "btn-secondary text-[length:var(--text-label)]"}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section data-section="blog-grid" data-webild-section="BlogGrid" className="relative py-[clamp(1.5rem,3vw,3rem)] text-foreground overflow-x-clip">
          <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article, index) => (
                <BlurReveal key={article.id} delay={0.08 * (index % 3)}>
                  <article className="kit-card flex flex-col justify-between gap-5 p-[1.375rem] h-full group transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex flex-col gap-4">
                      <div className="overflow-hidden rounded-[var(--radius-card)] aspect-[16/10] relative">
                        <img
                          src={article.imageSrc}
                          alt={article.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-md text-foreground font-mono text-[length:var(--text-label)] font-semibold px-2.5 py-1 uppercase">
                          {article.category}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3" />
                          {article.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="size-3" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="text-balance text-[length:var(--text-h3)] font-light uppercase leading-[1.1] tracking-tight text-foreground group-hover:text-accent transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-balance text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedArticle(article)}
                        className="btn-link inline-flex items-center gap-1.5 font-mono text-[length:var(--text-label)] font-semibold uppercase text-accent group-hover:text-foreground transition-colors cursor-pointer"
                      >
                        READ FULL ARTICLE
                        <ArrowUpRight className="size-3.5" />
                      </button>
                    </div>
                  </article>
                </BlurReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <ContactInlineField
          title="START A CAMPAIGN BRIEF"
          subtitle="PARTNER WITH MAD PARROT"
          description="Have an upcoming film release, brand campaign, or publicity project? Reach out to discover how we turn vision into high-impact results."
          namePlaceholder="Full Name*"
          emailPlaceholder="Email*"
          buttonText="SUBMIT BRIEF"
          successText="Thank you! Our campaign team will be in touch shortly."
          sendingText="Sending brief..."
          sendErrorText="Unable to send brief. Please try again."
        />

        {/* Modal Article Reader */}
        {selectedArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedArticle(null)}
          >
            <div
              className="kit-glass max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 lg:p-10 relative text-foreground shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 p-2.5 bg-card hover:bg-card/80 text-foreground transition-colors cursor-pointer border border-border/40"
                aria-label="Close article"
              >
                <X className="size-4" />
              </button>

              <div className="flex flex-wrap items-center gap-3 text-accent font-mono text-[length:var(--text-label)] font-semibold uppercase mb-4">
                <Tag className="size-3.5" />
                <span>{selectedArticle.category}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{selectedArticle.date}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{selectedArticle.readTime}</span>
              </div>

              <h2 className="text-balance text-[length:var(--text-h1)] font-light uppercase leading-[1.05] tracking-tight text-foreground mb-6">
                {selectedArticle.title}
              </h2>

              <div className="overflow-hidden rounded-[var(--radius-card)] aspect-[16/9] mb-8 kit-card p-0">
                <img
                  src={selectedArticle.imageSrc}
                  alt={selectedArticle.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {selectedArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border/40 flex flex-wrap items-center justify-between gap-4 font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                <div className="font-semibold tracking-[0.05em]">
                  PUBLISHED BY MAD PARROT CREATIVE TEAM
                </div>
                <ButtonArrow
                  text="START A CAMPAIGN"
                  href="/contact"
                  onClick={() => setSelectedArticle(null)}
                  variant="primary"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
