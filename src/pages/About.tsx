import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import banner from "@/assets/banner.svg";
import globalImage from "@/assets/led-mission.png";
import missionArt from "@/assets/pic.png";
import valuesArt from "@/assets/values-art.png";

const values = [
  "Sustainability only works if it works in practice – especially for SMEs. We value clarity over complexity, collaboration over silos, and real progress over perfection on paper.",
  "Through shared expertise and structured frameworks, we open up accessible routes for businesses to move toward measurable, responsible growth.",
];

const socialVenture = [
  { bold: "Driving Practical Impact:", text: "We translate complex ESG standards into credible, actionable guidance that fits how SMEs really operate." },
  { bold: "Powered by Collective Expertise:", text: "A community of ESG professionals continuously validates and refines disclosures so they stay relevant and robust." },
  { bold: "Built for Inclusive Progress:", text: "We design pathways so smaller businesses can participate confidently in the transition to net zero, not watch from the sidelines." },
  { bold: "Creating Long-Term Value:", text: "By aligning purpose with practical execution, we help businesses build trust, resilience, and measurable impact for the long term." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="bg-background overflow-x-hidden">
      <div
        className="w-full h-[75vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${banner})` }}
      />
    </section>

    <div className="bg-[#f2f3f8] py-14 md:py-20">
      {/* Mission */}
      <section>
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto w-full max-w-[1200px] overflow-hidden rounded-[2.25rem] border border-[#dfe3ea] bg-card p-8 shadow-[0_14px_40px_rgba(11,34,68,0.08)] md:h-[380px] md:p-12">
            <div className="flex flex-col gap-8 md:h-full md:flex-row md:items-start md:gap-16">
              <h2 className="text-primary text-4xl font-bold leading-[1.05] md:w-56 md:shrink-0 md:self-center">Our Mission</h2>
              <div className="flex max-w-3xl flex-col gap-4 md:h-full md:justify-between">
                <p className="text-[18px] leading-7 text-muted-foreground">
                  To make sustainability work for SMEs by turning complex ESG standards into practical, community-validated guidance that unlocks measurable, responsible growth.
                </p>
                <img
                  src={missionArt}
                  alt="Mission artwork"
                  className="mx-auto h-52 w-full object-cover md:mx-0 md:h-60"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="mt-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[#dfe3ea] bg-card p-8 shadow-[0_12px_35px_rgba(11,34,68,0.06)] md:p-12">
            <span className="pointer-events-none absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#e9f0f4]" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:gap-16">
              <h2 className="text-primary text-4xl font-bold leading-[1.05] md:w-56 md:shrink-0">Our Vision</h2>
              <p className="max-w-3xl text-[18px] leading-relaxed text-muted-foreground">
                A world where sustainability is practical, inclusive, and led by SMEs – powered by collective expertise and proven in real-world application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 -mt-3 py-14 md:-mt-6">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="space-y-6 rounded-[1.5rem] border border-[#dfe3ea] bg-card p-10 shadow-[0_18px_40px_rgba(11,34,68,0.14)] md:p-12">
            <h3 className="text-4xl font-bold text-foreground">Shape a Sustainable Future</h3>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground">Join STIF Today!</p>
            <Button asChild className="bg-primary px-10 text-primary-foreground hover:bg-primary/90">
              <Link to="/join">Sign up</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Enterprise */}
      <section className="pt-2 pb-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-[2.25rem] border border-[#dfe3ea] bg-card p-8 shadow-[0_14px_36px_rgba(11,34,68,0.08)] md:p-12">
            <div className="flex flex-col items-start gap-12 md:flex-row md:items-center">
              <div className="min-w-0 flex-1 space-y-8">
                <h2 className="text-5xl font-bold text-foreground md:whitespace-nowrap">We Are a Mission-Led Social Venture</h2>
                <ul className="space-y-5">
                  {socialVenture.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e5f3ef]">
                        <Check className="h-4 w-4 text-[hsl(var(--stif-green))]" />
                      </span>
                      <span className="text-lg leading-relaxed text-foreground">
                        <strong>{item.bold}</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-1 justify-center md:pt-14">
                <img
                  src={globalImage}
                  alt="Global impact"
                  className="h-[410px] w-full max-w-[410px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Story */}
      <section>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-2">
          <div className="space-y-6 rounded-[2rem] border border-[#dfe3ea] bg-card p-8 shadow-[0_12px_32px_rgba(11,34,68,0.08)] md:p-10">
            <h2 className="text-primary text-4xl font-bold leading-[1.05]">Our Values</h2>
            {values.map((v, i) => (
              <p key={i} className="text-base leading-relaxed text-muted-foreground">
                {v}
              </p>
            ))}
            <img
              src={valuesArt}
              alt="Our Values artwork"
              className="m-0 block h-auto w-full p-0"
            />
          </div>
          <div className="space-y-5 rounded-[2rem] border border-[#dfe3ea] bg-card p-8 shadow-[0_12px_32px_rgba(11,34,68,0.08)] md:p-10">
            <h2 className="text-primary text-4xl font-bold leading-[1.05]">Our Story</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              STIF began with a simple observation: ESG frameworks were built for large institutions, but smaller businesses were being asked to play by the same rules with a fraction of the resources.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Sustainability professionals wanted to help change that. They had the insight, but not always the platform to bring it into the daily reality of SMEs. STIF exists to close that gap.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              By combining community-validated ESG expertise with clear, step-by-step guidance, we turn complex standards into manageable actions for real businesses.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              We are building more than a platform. We are building a framework where shared expertise drives inclusive progress and enables SMEs everywhere to grow responsibly and confidently.
            </p>
          </div>
        </div>
      </section>
    </div>
  </Layout>
);

export default About;
