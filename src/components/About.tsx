import { BookOpen, Award, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const achievements = [
  { number: "30+", label: "Thesis Projects Completed" },
  { number: "50+", label: "Assignment Projects Delivered" },
  { number: "70+", label: "Academic Presentations Designed" },
  { number: "1",   label: "Published Research Article" },
];

function RevealDiv({ children, className = "", dir = "up", delay = "0s" }: {
  children: React.ReactNode; className?: string; dir?: "up" | "left" | "right" | "scale"; delay?: string;
}) {
  const { ref, visible } = useScrollAnimation();
  const cls = dir === "left" ? "reveal-left" : dir === "right" ? "reveal-right" : dir === "scale" ? "reveal-scale" : "reveal";
  return (
    <div ref={ref} className={`${cls} ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: delay }}>
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">About Me</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Academic Excellence and<br />Research Expertise
          </h2>
          <div className="section-divider mx-auto" />
        </RevealDiv>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <RevealDiv dir="left">
            <p className="text-[hsl(220_10%_35%)] text-lg leading-relaxed mb-6">
              I am a professional academic writer and researcher with expertise in research writing,
              thesis development, assignments, presentations, SPSS analysis, article writing, AI content
              refinement and plagiarism reduction.
            </p>
            <p className="text-[hsl(220_10%_40%)] text-base leading-relaxed mb-8">
              Throughout my academic writing journey, I have successfully completed numerous projects
              across various disciplines while maintaining strict confidentiality and professional standards.
              Every project is handled with dedication, accuracy and attention to detail.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Research Writing", "Thesis Development", "SPSS Analysis", "APA Formatting",
                "Literature Review", "AI Humanization", "Plagiarism Reduction", "Turnitin Reports"].map((skill) => (
                <span key={skill} className="bg-[hsl(222_47%_11%)] text-white text-xs font-medium px-3 py-1.5 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </RevealDiv>

          <div className="space-y-5">
            <RevealDiv dir="right" delay="0s">
              <div className="bg-[hsl(40_30%_97%)] border border-[hsl(220_20%_87%)] rounded-2xl p-6 flex gap-5 items-start hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-[hsl(222_47%_11%)] flex items-center justify-center flex-shrink-0">
                  <BookOpen size={22} className="text-[hsl(43_96%_56%)]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[hsl(222_47%_11%)] mb-1">Published Research</h3>
                  <p className="text-[hsl(220_10%_45%)] text-sm leading-relaxed mb-2">
                    Mission and Vision Statements of Selected Universities in Punjab: A Critical Discourse Analysis
                  </p>
                  <p className="text-xs text-[hsl(220_10%_55%)] mb-3">Journal of Arts and Linguistic Studies</p>
                  <a href="https://www.researchgate.net/publication/391971256_Mission_and_Vision_Statements_of_Selected_Universities_in_Punjab_A_Critical_Discourse_Analysis"
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[hsl(222_47%_20%)] hover:text-[hsl(43_96%_50%)] transition-colors"
                    data-testid="about-researchgate-link">
                    View on ResearchGate <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </RevealDiv>

            <RevealDiv dir="right" delay="0.1s">
              <div className="bg-[hsl(40_30%_97%)] border border-[hsl(220_20%_87%)] rounded-2xl p-6 flex gap-5 items-start hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-[hsl(43_96%_56%)] flex items-center justify-center flex-shrink-0">
                  <Award size={22} className="text-[hsl(222_47%_11%)]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[hsl(222_47%_11%)] mb-1">MPhil English Linguistics</h3>
                  <p className="text-[hsl(220_10%_45%)] text-sm leading-relaxed">
                    Specialized expertise in discourse analysis, academic writing and linguistic research
                    methodology. Bridging theory with practical academic applications across multiple disciplines.
                  </p>
                </div>
              </div>
            </RevealDiv>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <RevealDiv key={i} dir="scale" delay={`${i * 0.08}s`}>
              <div className="text-center bg-[hsl(222_47%_11%)] rounded-2xl p-6 hover:bg-[hsl(222_47%_15%)] transition-colors" data-testid={`achievement-card-${i}`}>
                <div className="font-serif text-4xl font-bold gold-accent mb-2">{item.number}</div>
                <div className="text-white/70 text-sm leading-snug">{item.label}</div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
