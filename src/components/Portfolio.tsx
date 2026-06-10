import { useState } from "react";
import { FileText, BarChart2, Brain, CheckCircle, BookMarked, Presentation, ShieldCheck, X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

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

type SampleImage = { src: string; label: string };

function ImageLightbox({ images, startIndex, onClose }: {
  images: SampleImage[]; startIndex: number; onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const prev = () => setIdx(i => (i - 1 + images.length) % images.length);
  const next = () => setIdx(i => (i + 1) % images.length);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
          <X size={18} />
        </button>
        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </>
        )}
        <img src={images[idx].src} alt={images[idx].label} className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl" />
        <div className="text-center mt-3">
          <p className="text-white/70 text-sm">{images[idx].label}</p>
          {images.length > 1 && <p className="text-white/40 text-xs mt-1">{idx + 1} of {images.length}</p>}
        </div>
      </div>
    </div>
  );
}

function SampleGallery({ images, color }: { images: SampleImage[]; color: string }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {images.map((img, i) => (
          <button key={i} onClick={() => setLightboxIdx(i)}
            className="group relative rounded-xl overflow-hidden border border-[hsl(220_20%_88%)] bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            data-testid={`sample-img-${i}`}>
            <img src={img.src} alt={img.label} className="w-full h-36 object-cover object-top" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/90 flex items-center justify-center">
                <ZoomIn size={16} className="text-[hsl(222_47%_18%)]" />
              </div>
            </div>
            <div className="px-2 py-1.5 border-t border-[hsl(220_20%_90%)]">
              <p className="text-[10px] text-[hsl(220_10%_45%)] font-medium truncate">{img.label}</p>
            </div>
          </button>
        ))}
      </div>
      {lightboxIdx !== null && (
        <ImageLightbox images={images} startIndex={lightboxIdx} onClose={() => setLightboxIdx(null)} />
      )}
    </>
  );
}

const portfolioSections = [
  {
    icon: FileText,
    tag: "Thesis and Dissertation",
    title: "Research Writing Projects",
    description: "Undergraduate, graduate and postgraduate research documents completed with thorough literature exploration, critical analysis and structured academic reporting.",
    note: "Project details remain confidential per client privacy agreements.",
    color: "hsl(222 47% 18%)",
    highlights: ["Topic refinement and research proposal development", "Literature review with 30 or more scholarly sources", "Methodology design and data interpretation", "Discussion, conclusion and APA formatting"],
    images: [
      { src: "/sample-litreview-table.png", label: "Literature Review Table (APA Format)" },
      { src: "/sample-litreview-chapter.png", label: "Literature Review Chapter Sample" },
    ],
  },
  {
    icon: BookMarked,
    tag: "Assignment Writing",
    title: "Assignment Writing Services",
    description: "Academic assignments across all educational disciplines developed with proper structure, credible scholarly sources and full academic integrity.",
    note: "All assignments delivered with originality and confidentiality.",
    color: "hsl(160 55% 30%)",
    highlights: ["Case studies and reflective reports", "Analytical essays and critical reviews", "Research based reports and academic papers", "Proper structure and formatting throughout"],
    images: [
      { src: "/sample-education.png", label: "Sample 1: Education Research Assignment" },
      { src: "/sample-linguistic.png", label: "Sample 2: Linguistics Research Assignment" },
      { src: "/sample-business.png", label: "Sample 3: Business and Management Assignment" },
    ],
  },
  {
    icon: Presentation,
    tag: "Presentations",
    title: "Presentation Design Projects",
    description: "Professional academic presentations for students, researchers and professionals designed with visually appealing layouts and audience focused content.",
    note: "Sample designs available upon request.",
    color: "hsl(280 55% 40%)",
    highlights: ["Research and thesis defense slides", "Academic seminars and project presentations", "Business and professional presentations", "Concise content with strong visual design"],
    images: [
      { src: "/sample-ppt-timeline.png", label: "MPhil Synopsis Presentation: Project Timeline Slide" },
      { src: "/sample-ppt-coping.png", label: "Research Presentation: Thematic Analysis Slide" },
    ],
  },
  {
    icon: BarChart2,
    tag: "SPSS Analysis",
    title: "SPSS Data Analysis Projects",
    description: "Statistical data analysis services for academic and research projects with detailed interpretation of results presented in plain academic language.",
    note: "All reports provided with easy to understand interpretations.",
    color: "hsl(340 70% 40%)",
    highlights: ["Descriptive statistics and reliability analysis", "Correlation and regression analysis", "ANOVA and T Tests with full interpretation", "Results formatted as per APA guidelines"],
    images: [
      { src: "/sample-spss.png", label: "SPSS Frequency Table Output Sample" },
    ],
  },
  {
    icon: Brain,
    tag: "AI Humanization",
    title: "AI Content Humanization",
    description: "AI generated content transformed into authentic academic writing. The before and after Turnitin reports below show the actual results achieved for a real client document.",
    note: "Before and after samples available while protecting client information.",
    color: "hsl(43 80% 38%)",
    highlights: ["AI generated content rewritten in natural academic voice", "Zero AI detection on final version", "Grammar and structure improved throughout", "Original meaning fully preserved"],
    images: [
      { src: "/sample-turnitin-before.png", label: "BEFORE: 100% AI Detected (Turnitin Report)" },
      { src: "/sample-turnitin-after.png", label: "AFTER: 0% AI Detected (Humanized Report)" },
    ],
  },
  {
    icon: ShieldCheck,
    tag: "Turnitin",
    title: "Turnitin Similarity Reports",
    description: "Complete Turnitin similarity assessment service. The real before and after reports below demonstrate the results achieved through humanization and plagiarism reduction.",
    note: "All reports handled with complete professional discretion.",
    color: "hsl(14 75% 40%)",
    highlights: ["Turnitin report generation and interpretation", "Similarity score reduced to under 10 percent", "Citation and referencing corrections", "Final submission ready document"],
    images: [
      { src: "/sample-turnitin-before.png", label: "BEFORE Humanization: 100% AI Detected" },
      { src: "/sample-turnitin-after.png", label: "AFTER Humanization: 0% AI Detected" },
    ],
  },
  {
    icon: CheckCircle,
    tag: "Plagiarism Reduction",
    title: "Plagiarism Reduction Service",
    description: "Comprehensive content review to reduce similarity, fix citations and improve originality without losing the original meaning of the document.",
    note: "Confidential handling guaranteed for all submitted documents.",
    color: "hsl(200 65% 36%)",
    highlights: ["Paragraph by paragraph similarity review", "Paraphrasing, restructuring and citation fixes", "Original meaning and academic argument preserved", "Final document under 10 percent similarity"],
    images: [
      { src: "/sample-turnitin-before.png", label: "Before: High Similarity Score" },
      { src: "/sample-turnitin-after.png", label: "After: Similarity Cleared to 0%" },
    ],
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">My Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Portfolio Samples
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="text-[hsl(220_10%_48%)] max-w-xl mx-auto text-sm leading-relaxed">
            Real samples from completed projects. Click any image to view it full size. All client details remain strictly confidential.
          </p>
        </RevealDiv>

        <div className="space-y-14">
          {portfolioSections.map((section, i) => (
            <RevealDiv key={i}>
              <div className="border border-[hsl(220_20%_92%)] rounded-3xl overflow-hidden">
                <div className="px-8 py-6 flex items-start gap-5" style={{ background: section.color }}>
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <section.icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="text-white/60 text-xs font-semibold uppercase tracking-widest">{section.tag}</span>
                    <h3 className="font-serif text-xl font-bold text-white mt-0.5">{section.title}</h3>
                    <p className="text-white/70 text-sm mt-1 leading-relaxed">{section.description}</p>
                  </div>
                </div>

                <div className="p-6 bg-[hsl(40_20%_98%)]">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-semibold text-[hsl(220_10%_45%)] uppercase tracking-wider mb-3">What is included</p>
                      <ul className="space-y-2">
                        {section.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-[hsl(220_10%_38%)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(43_96%_56%)] flex-shrink-0 mt-1.5" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-[hsl(220_10%_60%)] italic mt-4 border-t border-[hsl(220_20%_92%)] pt-3">
                        {section.note}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[hsl(220_10%_45%)] uppercase tracking-wider mb-3">Real samples — click to view</p>
                      <SampleGallery images={section.images} color={section.color} />
                    </div>
                  </div>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
