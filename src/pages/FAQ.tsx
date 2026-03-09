import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What is STIF in simple terms?", a: "STIF is a mission-led social venture that turns complex ESG standards into practical tools and frameworks so small and mid-sized businesses can grow responsibly and report with confidence." },
  { q: "How is STIF different from traditional ESG rating or reporting tools?", a: "Unlike generic ESG tools, STIF is co-created with practitioners and tailored for SMEs, prioritising practical disclosure, realistic expectations, and step-by-step improvement rather than just scores." },
  { q: "How does STIF generate revenue while being a social venture?", a: "STIF operates on a sustainable business model through subscriptions, premium tools, and advisory services for businesses, while reinvesting in framework development, community activities, and continuous product improvement." },
  { q: "Is STIF aligned with global ESG standards and regulations?", a: "Yes. STIF's frameworks are informed by leading global standards and evolving regulatory requirements, then adapted so they remain usable and realistic for smaller organisations." },
  { q: "How can I get started with STIF?", a: "You can get started by requesting early access or booking a call with the team, then selecting the tools and level of support that best fit your organisation's size, sector, and sustainability goals." },
  { q: "Who are STIF ESG Champions?", a: "ESG Champions are sustainability professionals, consultants, and practitioners who contribute their expertise to validate, adapt, and enhance STIF's ESG frameworks for real-world use by SMEs." },
  { q: "Why should ESG professionals join STIF as Champions?", a: "As a Champion, you help shape practical ESG standards for smaller businesses, extend your professional impact beyond individual clients, and join a community focused on turning sustainability ambition into action." },
  { q: "How do ESG Champions contribute to the STIF Framework?", a: "Champions participate in review cycles, working groups, and feedback sessions, stress-testing indicators and disclosures to ensure they are clear, achievable, and aligned with both global standards and everyday operations." },
  { q: "What recognition or visibility do ESG Champions receive?", a: "Our ESG Champion ranking tool enables Champions to be recognised as contributors to specific frameworks, invited to thought-leadership opportunities, and featured in selected community content, depending on their level of participation." },
  { q: "Do ESG Champions need to commit a set number of hours?", a: "No fixed hours are required. Champions can contribute flexibly based on availability, choosing when to join reviews, pilots, or discussions that match their interests and expertise." },
  { q: "Who is STIF designed for?", a: "STIF is built primarily for small and mid-sized businesses that want to strengthen their sustainability performance and reporting without the complexity or cost of enterprise-level ESG solutions." },
  { q: "How does STIF help my business get started with ESG?", a: "STIF provides pre-assured indicators, guided questions, and structured workflows that translate ESG concepts into simple, step-by-step actions you can embed into daily operations from day one." },
  { q: "Do I need in-house ESG expertise to use STIF?", a: "No. STIF is designed for teams without dedicated sustainability specialists, offering plain-language guidance and expert-validated content so you can move forward confidently." },
  { q: "What outcomes can my business expect from using STIF?", a: "You can expect clearer disclosures, stronger evidence for customers and investors, better visibility on ESG risks and opportunities, and a roadmap for improving your sustainability performance over time." },
  { q: "How long does it take to see value from STIF?", a: "Most businesses gain clarity and structure in their ESG efforts within the first few weeks, with deeper benefits emerging as they complete assessments, act on recommendations, and refresh their disclosures regularly." },
];

const FAQ = () => (
  <Layout>
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm text-muted-foreground mb-1">Support / <strong>FAQ</strong></p>
      <p className="text-sm text-muted-foreground mt-4">Support</p>
      <h1 className="text-4xl font-bold text-foreground mb-2">FAQ</h1>
      <p className="text-muted-foreground mb-10">
        Find clarity and support here – your questions are comprehensively answered.
      </p>
      <hr className="mb-8" />
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="bg-secondary/40 rounded-xl px-6 border-none">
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
  </Layout>
);

export default FAQ;
