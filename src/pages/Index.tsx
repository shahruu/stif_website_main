import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/Layout";
import heroIllustration from "@/assets/hero-illustration.mov?url";
import globalIcon from "@/assets/global.png";
import frameworkIcon1 from "@/assets/framework-1-expert.gif";
import frameworkIcon2 from "@/assets/framework-2-practical.gif";
import frameworkIcon3 from "@/assets/framework-3-confident.gif";

const tabs1 = ["Contribute as a Champion", "Grow as a Business", "The STIF Framework"];

const forBusinesses = {
  title: "For Businesses",
  description: "Accelerate your green journey with STIF's essential tools and expert guidance, designed to help you achieve your sustainability goals.",
  points: [
    { bold: "Free ESG Readiness Tool:", text: "Start your journey with no-cost insights." },
    { bold: "Basic Impact Report:", text: "Understand your sustainability impact." },
    { bold: "Advanced Subscription Tools:", text: "Analyse GHG Emission (Scope 1, 2, 3) and supplier assessments." },
    { bold: "Expert Support:", text: "Get actionable advice from our community experts." },
  ],
};

const forChampions = {
  title: "For ESG Champions",
  description: "Put your expertise to work where it matters most: in the everyday decisions of real businesses. At STIF, you help shape ESG standards that are grounded in practice, not just policy.",
  points: [
    { bold: "", text: "Strengthen disclosures through expert-led review and validation." },
    { bold: "", text: "Close the gap between global frameworks and what SMEs can actually deliver." },
    { bold: "", text: "Build clear, actionable guidance that businesses can apply from day one." },
    { bold: "", text: "Grow your profile as a trusted voice in the sustainability community." },
  ],
};

const communityCards = [
  {
    icon: <img src="/icons/foundation.gif?v=5" alt="" className="mx-auto block h-20 w-20 -translate-x-2 md:h-24 md:w-24" style={{ clipPath: "inset(12% 12% 12% 12%)" }} />,
    title: "Strengthen Your Foundation",
    description: "Start from a solid base. Our pre-assured, expert-validated ESG indicators give you a reliable baseline so you can report with confidence and skip the guesswork.",
  },
  {
    icon: <img src="/icons/foundation-strengthen-v3.gif?v=4" alt="" className="mx-auto block h-20 w-20 -translate-x-2 md:h-24 md:w-24" style={{ clipPath: "inset(12% 12% 12% 12%)" }} />,
    title: "Improve Operational Performance",
    description: "Use sector-aware, expert-reviewed disclosures to integrate sustainability efficiently while reducing reporting risk and unnecessary overhead.",
  },
  {
    icon: <img src="/icons/credibility-enhance.gif" alt="" className="mx-auto block h-20 w-20 -translate-x-2 md:h-24 md:w-24" style={{ clipPath: "inset(12% 12% 12% 12%)" }} />,
    title: "Enhance Credibility and Market Position",
    description: "Demonstrate responsible growth through validated, practical reporting that builds trust and strengthens your competitive position.",
  },
];

const solutionCards = [
  { title: "Expert Validation", description: "ESG Champions review and refine every indicator so disclosures reflect real operating realities, not just what’s written in global standards.", image: frameworkIcon1 },
  { title: "Practical Adaption", description: "We tailor frameworks by size and sector, helping smaller businesses move forward without being overwhelmed by complexity.", image: frameworkIcon2 },
  { title: "Confident Execution", description: "With pre-assured disclosures in place, businesses report more credibly, reduce compliance risk, and build resilience over the long term.", image: frameworkIcon3 },
];

const faqs = [
  { q: "What is STIF in simple terms?", a: "STIF is a mission-led social venture that turns complex ESG standards into practical tools and frameworks so small and mid-sized businesses can grow responsibly and report with confidence." },
  { q: "How is STIF different from traditional ESG rating or reporting tools?", a: "Unlike generic ESG tools, STIF is co-created with practitioners and tailored for SMEs, prioritising practical disclosure, realistic expectations, and step-by-step improvement rather than just scores." },
  { q: "How does STIF generate revenue while being a social venture?", a: "STIF operates on a sustainable business model through subscriptions, premium tools, and advisory services for businesses, while reinvesting in framework development, community activities, and continuous product improvement." },
  { q: "Is STIF aligned with global ESG standards and regulations?", a: "Yes. STIF's frameworks are informed by leading global standards and evolving regulatory requirements, then adapted so they remain usable and realistic for smaller organisations." },
  { q: "How can I get started with STIF?", a: "You can get started by requesting early access or booking a call with the team, then selecting the tools and level of support that best fit your organisation's size, sector, and sustainability goals." },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const scrollToGrowSection = () => {
    const el = document.getElementById("grow-as-business");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  
  const scrollToFrameworkSection = () => {
    const el = document.getElementById("stif-framework");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tabContent = activeTab === 0 ? forChampions : activeTab === 1 ? forBusinesses : null;

  return (
    <Layout>
      <div className="bg-[#f3f0f5]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-transparent">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-8 pt-14 md:grid-cols-2 md:gap-16 md:pb-12 md:pt-20">
            <div className="space-y-6 md:space-y-7">
              <h1 className="text-3xl font-semibold leading-[1.12] tracking-[-0.01em] text-foreground md:text-5xl">
                Democratising Sustainability<br />for Every Business
              </h1>
              <p className="max-w-xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
                STIF brings together sustainability experts and growing businesses to build ESG standards that truly reflect real-world challenges. By combining insight with practical action, we make meaningful progress toward responsible and inclusive growth.
              </p>
              <Button asChild className="h-auto bg-primary px-6 py-3 text-base text-primary-foreground shadow-[0_10px_24px_rgba(12,45,84,0.18)] hover:bg-primary/90">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
            <div className="relative mx-auto flex w-full max-w-[620px] justify-center">
              <motion.div
                className="pointer-events-none absolute left-14 top-12 h-56 w-64 rounded-full bg-[#CFE8F3]/45 blur-3xl"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="pointer-events-none absolute right-8 top-16 h-72 w-72 rounded-full bg-[#DCEEF8]/50 blur-3xl"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="pointer-events-none absolute bottom-12 left-20 h-64 w-72 rounded-full bg-[#BFDCEB]/40 blur-3xl"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.video
                src={heroIllustration}
                aria-label="STIF sustainability illustration"
                autoPlay
                loop
                muted
                playsInline
                className="relative z-10 w-full max-w-lg bg-[#f3f0f5] md:max-w-2xl"
                style={{ willChange: "transform", clipPath: "inset(2% 2% 2% 2%)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: [0, -6, 0],
                  x: [0, 2, 0],
                }}
                transition={{
                  opacity: { duration: 1.2, ease: "easeOut" },
                  y: { duration: 10, ease: "easeInOut", repeat: Infinity },
                  x: { duration: 14, ease: "easeInOut", repeat: Infinity },
                }}
              />
            </div>
          </div>
        </section>

        {/* Elevate Section with Tabs */}
        <section className="bg-transparent pb-20 pt-6 md:pb-24 md:pt-8">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-10 text-center text-3xl font-bold text-foreground md:mb-12 md:text-4xl">
              Elevate your path to sustainability
            </h2>

            <div className="mb-12 flex flex-wrap justify-center gap-x-8 gap-y-3 md:mb-14">
              {tabs1.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => {
                    if (i === 1) {
                      scrollToGrowSection();
                      return;
                    }
                    if (i === 2) {
                      scrollToFrameworkSection();
                      return;
                    }
                    setActiveTab(i);
                  }}
                  className={`relative pb-2 text-sm font-medium transition-colors ${
                    activeTab === i ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                  {activeTab === i && (
                    <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[hsl(var(--stif-teal))]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content for Champion & Business */}
            {tabContent && (
              <div className="rounded-[30px] border border-white/70 bg-white/75 p-8 shadow-[0_18px_40px_rgba(16,33,63,0.08)] backdrop-blur-sm md:p-12">
                <div className="flex flex-col items-center gap-12 md:flex-row">
                  <div className="flex flex-1 justify-center">
                  <div className="relative flex aspect-square w-full max-w-[19rem] items-center justify-center rounded-full bg-[hsl(var(--stif-light-blue)/0.25)] sm:max-w-[22rem] md:h-[28rem] md:w-[28rem] md:max-w-none">
                      <div className="pointer-events-none absolute -left-2 top-8 h-40 w-40 rounded-full bg-[#CFE8F3]/40 blur-2xl" />
                      <div className="pointer-events-none absolute -right-3 bottom-6 h-36 w-40 rounded-full bg-[#BFDCEB]/35 blur-2xl" />
                      <img
                        src={globalIcon}
                        alt="Global ESG icon"
                        className="relative z-10 h-[84%] w-[84%] object-contain mix-blend-multiply md:h-[24rem] md:w-[24rem]"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">{tabContent.title}</h3>
                    <p className="text-muted-foreground">{tabContent.description}</p>
                    <ul className="space-y-3">
                      {tabContent.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--stif-teal))]" />
                          <span className="text-sm text-foreground">
                            {p.bold && <strong>{p.bold} </strong>}
                            {p.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Community Support */}
        <section id="grow-as-business" className="scroll-mt-24 bg-[#f2f4fa] pb-20 pt-16 md:pb-24 md:pt-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-4 text-center text-3xl font-bold text-foreground md:text-4xl">
              Grow with Confidence Through Practical Sustainability
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
              STIF helps businesses integrate sustainability into everyday operations through structured guidance that supports measurable progress and long-term resilience.
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {communityCards.map((card, i) => (
                <div key={i} className="relative overflow-hidden rounded-2xl border border-white/70 bg-card p-8 shadow-[0_16px_36px_rgba(15,36,67,0.1)] transition-shadow hover:shadow-[0_20px_42px_rgba(15,36,67,0.14)]">
                  <div className="mb-4 flex justify-center">
                    {card.icon}
                  </div>
                  <h3 className="mb-3 font-semibold text-foreground">{card.title}</h3>
                  <p className="pr-20 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                  <div className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 rounded-tl-[100px] bg-primary" />
                  <button className="absolute bottom-5 right-5 mt-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <ArrowRight className="h-4 w-4 text-primary-foreground" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Discover Our Solutions */}
        <section id="stif-framework" className="scroll-mt-24 bg-background pb-14 pt-16 md:pb-16 md:pt-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-3 text-center text-3xl font-bold text-foreground">The STIF Framework</h2>
            <p className="mx-auto mb-10 max-w-xl text-center text-muted-foreground">
              A structured approach to making sustainability practical, inclusive, and actionable.
            </p>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {solutionCards.map((card, i) => (
                <div key={i} className="text-center">
                  <div className="relative mx-auto mb-4 flex h-[230px] w-[230px] items-center justify-center overflow-hidden rounded-full border border-[#dceef8] bg-white shadow-[0_12px_28px_rgba(15,36,67,0.09)] before:absolute before:left-[8%] before:top-[8%] before:z-0 before:h-[84%] before:w-[84%] before:rounded-full before:border before:border-[rgba(201,223,241,0.9)] before:content-[''] after:absolute after:left-[8%] after:top-[8%] after:z-0 after:h-[84%] after:w-[84%] after:rotate-[18deg] after:rounded-full after:border-[16px] after:border-[rgba(28,85,135,0.08)] after:border-b-transparent after:border-l-transparent after:content-[''] md:h-[270px] md:w-[270px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className={i === 0 || i === 1 || i === 2 ? "relative z-10 h-24 w-24 object-contain drop-shadow-[0_14px_20px_rgba(15,36,67,0.35)] md:h-28 md:w-28" : "relative z-10 h-full w-full object-contain"}
                      style={
                        i === 0
                          ? { clipPath: "inset(12% 12% 12% 12%)" }
                          : i === 1
                            ? { clipPath: "inset(12% 12% 12% 12%)" }
                            : i === 2
                              ? { clipPath: "inset(14% 12% 12% 12%)", filter: "drop-shadow(0 14px 20px rgba(15,36,67,0.35))" }
                              : undefined
                      }
                    />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                  <Link to="#" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary transition-all hover:gap-2">
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-secondary/50 pb-20 pt-3 md:pt-4">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-12 md:flex-row">
              <div className="space-y-3 md:w-1/3">
                <p className="text-sm text-muted-foreground">Support</p>
                <h2 className="text-3xl font-bold text-foreground">FAQ</h2>
                <p className="text-muted-foreground">
                  Find clarity and support here – your questions are comprehensively answered.
                </p>
                <Button variant="outline" asChild className="mt-2 shadow-sm">
                  <Link to="/faq">View more</Link>
                </Button>
              </div>
              <div className="md:w-2/3">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, i) => (
                    <AccordionItem key={i} value={`faq-${i}`} className="rounded-xl border border-white/80 bg-white px-6 shadow-[0_10px_24px_rgba(16,34,63,0.08)]">
                      <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
