import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function RevealDiv({ children, className = "", delay = "0s" }: {
  children: React.ReactNode; className?: string; delay?: string;
}) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: delay }}>
      {children}
    </div>
  );
}

const faqs = [
  {
    q: "Is my project kept confidential?",
    a: "Absolutely. Strict confidentiality is maintained for every project. Your name, topic, institution and all project details are never disclosed to anyone. Professional ethics and client privacy are the top priorities.",
  },
  {
    q: "How do I place an order?",
    a: "Simply contact Sumaia on WhatsApp at 03079674875 or fill out the Request a Quote form on this page. Share your project details including topic, deadline and requirements and you will receive a quote and timeline promptly.",
  },
  {
    q: "What referencing styles do you use?",
    a: "All major referencing styles are supported including APA 7th edition, Harvard, MLA, Chicago, Vancouver and IEEE. Simply specify your required style when placing your order.",
  },
  {
    q: "Can you handle urgent or rush orders?",
    a: "Yes! Rush orders are available with turnarounds as short as 12 to 24 hours for smaller tasks. Additional charges apply for urgent requests. Contact via WhatsApp to discuss your deadline.",
  },
  {
    q: "Do you write content from scratch or edit existing work?",
    a: "Both services are available. Original content can be written from scratch or existing work can be edited, improved, paraphrased or restructured based on your specific needs.",
  },
  {
    q: "What subjects and disciplines do you cover?",
    a: "A wide range of disciplines is covered including English Literature and Linguistics, Education, Business and Management, Social Sciences, Psychology, Law, Health Sciences, Engineering report writing and many more.",
  },
  {
    q: "How is plagiarism avoided?",
    a: "All content is written originally from reputable academic sources with proper citation. AI generated content is humanized and rewritten. Turnitin checks are offered to ensure similarity is below institutional thresholds, typically under 10 percent.",
  },
  {
    q: "Can you reduce my Turnitin similarity score?",
    a: "Yes. Plagiarism reduction is a core service. Documents with high similarity scores are rewritten, paraphrased and properly cited to bring the score below 10 percent in most cases.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Payments are accepted via JazzCash, Easypaisa and Bank Transfer. Contact on WhatsApp to receive exact account details for your chosen payment method.",
  },
  {
    q: "Will the work pass AI detection tools?",
    a: "Yes. The AI Content Humanization service ensures your content reads naturally and passes AI detection tools. Work is rewritten to sound authentically human while preserving the original meaning.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. Revisions are offered to ensure you are completely satisfied with the final work. Requirements should be shared clearly at the start to minimize revision rounds.",
  },
  {
    q: "Can I see samples before ordering?",
    a: "Yes. Real samples are available in the Portfolio section of this website showing actual work quality. Additional samples can be provided on request via WhatsApp.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[hsl(40_30%_97%)] overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">Got Questions?</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="section-divider mx-auto" />
        </RevealDiv>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <RevealDiv key={i} delay={`${(i % 4) * 0.05}s`}>
              <div className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${open === i ? "border-[hsl(222_47%_30%)] shadow-md" : "border-[hsl(220_20%_90%)]"}`}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left group"
                  data-testid={`faq-toggle-${i}`}
                >
                  <span className={`font-semibold text-sm pr-4 transition-colors ${open === i ? "text-[hsl(222_47%_15%)]" : "text-[hsl(222_47%_22%)] group-hover:text-[hsl(222_47%_15%)]"}`}>
                    {faq.q}
                  </span>
                  <ChevronDown size={18} className={`flex-shrink-0 transition-all duration-300 ${open === i ? "rotate-180 text-[hsl(43_96%_50%)]" : "text-[hsl(220_10%_55%)]"}`} />
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <div className="h-px bg-[hsl(220_20%_92%)] mb-4" />
                    <p className="text-[hsl(220_10%_42%)] text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            </RevealDiv>
          ))}
        </div>

        <RevealDiv className="mt-12">
          <div className="bg-[hsl(222_47%_11%)] rounded-2xl p-8 text-center">
            <p className="text-white/70 text-sm mb-4">Still have a question not covered here?</p>
            <a href="https://wa.me/923079674875?text=Hi%20Sumaia!%20I%20have%20a%20question%20about%20your%20services."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(43_96%_56%)] text-[hsl(222_47%_11%)] px-7 py-3 rounded-xl font-semibold text-sm hover:bg-[hsl(43_96%_65%)] transition-colors"
              data-testid="faq-whatsapp-cta">
              Ask on WhatsApp ⚡
            </a>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}
