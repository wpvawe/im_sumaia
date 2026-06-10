import { FileText, BarChart2, Brain, CheckCircle, Presentation, BookMarked, Clock, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function RevealDiv({ children, className = "", dir = "up", delay = "0s" }: {
  children: React.ReactNode; className?: string; dir?: "up" | "scale"; delay?: string;
}) {
  const { ref, visible } = useScrollAnimation();
  const cls = dir === "scale" ? "reveal-scale" : "reveal";
  return (
    <div ref={ref} className={`${cls} ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: delay }}>
      {children}
    </div>
  );
}

const services = [
  {
    icon: FileText,
    title: "Thesis and Dissertation Writing",
    description: "Complete research document writing from topic refinement and proposals through to literature review, methodology, data interpretation, discussion, conclusion and APA formatting.",
    items: ["Topic Refinement", "Research Proposal", "Literature Review", "APA Formatting"],
    accent: "hsl(222 47% 20%)",
  },
  {
    icon: BookMarked,
    title: "Assignment Writing",
    description: "Academic assignments developed with proper structure, scholarly sources and academic integrity across all educational disciplines.",
    items: ["Case Studies", "Reflective Reports", "Analytical Essays", "Critical Reviews"],
    accent: "hsl(160 60% 35%)",
  },
  {
    icon: Presentation,
    title: "Presentation Design",
    description: "Visually appealing academic presentations for thesis defenses, seminars, research presentations and professional events with concise audience focused content.",
    items: ["Thesis Defense Slides", "Research Seminars", "Business Presentations", "Academic Seminars"],
    accent: "hsl(280 60% 45%)",
  },
  {
    icon: BarChart2,
    title: "SPSS Data Analysis",
    description: "Comprehensive statistical analysis with detailed interpretation of results according to research objectives and academic standards.",
    items: ["Descriptive Statistics", "Regression Analysis", "ANOVA and T Tests", "Reliability Analysis"],
    accent: "hsl(340 75% 45%)",
  },
  {
    icon: Brain,
    title: "AI Content Humanization",
    description: "Transform AI generated content into authentic natural academic writing while preserving the intended meaning and improving overall readability.",
    items: ["AI Content Improvement", "Academic Rewriting", "Grammar Refinement", "Structural Enhancement"],
    accent: "hsl(43 80% 42%)",
  },
  {
    icon: CheckCircle,
    title: "Plagiarism Reduction",
    description: "Thorough similarity assessment, plagiarism reduction, citation corrections and referencing adjustments with complete confidentiality guaranteed.",
    items: ["Similarity Checking", "Report Interpretation", "Citation Corrections", "Content Refinement"],
    accent: "hsl(200 70% 40%)",
  },
  {
    icon: ShieldCheck,
    title: "Turnitin Similarity Reports",
    description: "Full Turnitin similarity assessment service. Review, interpret and reduce your document similarity score before final submission to your institution.",
    items: ["Turnitin Report Generation", "Similarity Score Reduction", "Referencing Adjustments", "Final Submission Ready"],
    accent: "hsl(14 80% 45%)",
  },
];

const turnaround = [
  { label: "Small Assignments", time: "24 to 48 hours" },
  { label: "Thesis Chapters", time: "3 to 5 days per chapter" },
  { label: "Full Thesis", time: "2 to 4 weeks" },
  { label: "SPSS Analysis", time: "2 to 4 days" },
  { label: "AI Humanization", time: "24 hours" },
  { label: "Plagiarism Reduction", time: "24 to 48 hours" },
  { label: "Turnitin Report", time: "12 to 24 hours" },
  { label: "Rush Orders", time: "On Request" },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[hsl(40_30%_97%)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">What I Offer</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Academic Writing Services
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="text-[hsl(220_10%_48%)] max-w-lg mx-auto text-sm">
            Comprehensive academic support from idea to submission with strict confidentiality.
          </p>
        </RevealDiv>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-20">
          {services.map((service, i) => (
            <RevealDiv key={i} dir="scale" delay={`${(i % 4) * 0.07}s`}>
              <div className="bg-white border border-[hsl(220_20%_90%)] rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group h-full flex flex-col" data-testid={`service-card-${i}`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ background: service.accent }}>
                  <service.icon size={22} className="text-white" />
                </div>
                <h3 className="font-serif text-base font-bold text-[hsl(222_47%_11%)] mb-2">{service.title}</h3>
                <p className="text-[hsl(220_10%_50%)] text-xs leading-relaxed mb-4 flex-1">{service.description}</p>
                <ul className="space-y-1.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[hsl(220_10%_40%)]">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.accent }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealDiv>
          ))}
        </div>

        <RevealDiv>
          <div className="bg-[hsl(222_47%_11%)] rounded-3xl p-10">
            <div className="flex items-center gap-3 mb-8">
              <Clock size={24} className="text-[hsl(43_96%_56%)]" />
              <h3 className="font-serif text-2xl font-bold text-white">Typical Turnaround Time</h3>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {turnaround.map((t, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-4 border border-white/10 hover:bg-white/15 transition-colors" data-testid={`turnaround-item-${i}`}>
                  <div className="text-white/55 text-xs mb-1">{t.label}</div>
                  <div className="text-[hsl(43_96%_56%)] font-semibold text-sm">{t.time}</div>
                </div>
              ))}
            </div>
            <p className="text-white/35 text-xs mt-6">Rush orders available upon request with additional charges. Exact timeline depends on project length and complexity.</p>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}
