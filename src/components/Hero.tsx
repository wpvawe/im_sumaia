import { Mail, MessageCircle, Linkedin, ExternalLink, Instagram, Facebook } from "lucide-react";

const particles = [
  { size: 8,  left: "10%", delay: "0s",   dur: "8s"  },
  { size: 12, left: "25%", delay: "1.5s", dur: "10s" },
  { size: 6,  left: "40%", delay: "3s",   dur: "7s"  },
  { size: 10, left: "55%", delay: "0.8s", dur: "9s"  },
  { size: 7,  left: "70%", delay: "2.2s", dur: "11s" },
  { size: 14, left: "85%", delay: "4s",   dur: "8s"  },
];

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {particles.map((p, i) => (
        <span key={i} className="particle" style={{ width: p.size, height: p.size, left: p.left, bottom: 0, animationDelay: p.delay, animationDuration: p.dur }} />
      ))}

      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="absolute border border-white rounded-full" style={{ width: (i + 1) * 100, height: (i + 1) * 100 }} />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <div className="flex justify-center animate-fade-in mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2">
            <span className="w-2 h-2 rounded-full bg-[hsl(43_96%_56%)] animate-pulse" />
            <span className="text-white/80 text-sm font-medium">Available for Academic Writing Projects</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="animate-scale-in flex-shrink-0">
            <div className="relative w-52 h-52 md:w-64 md:h-64">
              <div className="profile-ring absolute inset-0 rounded-full p-[3px]">
                <div className="w-full h-full rounded-full bg-[hsl(222_47%_12%)]" />
              </div>
              <img
                src="/sumaia-profile.png"
                alt="Sumaia Safdar"
                className="absolute inset-[4px] rounded-full object-cover w-[calc(100%-8px)] h-[calc(100%-8px)] border-4 border-[hsl(222_47%_12%)]"
                data-testid="hero-profile-photo"
              />
              <div className="absolute bottom-0 right-0 bg-[hsl(43_96%_56%)] text-[hsl(222_47%_11%)] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                MPhil Linguistics
              </div>
            </div>
          </div>

          <div className="text-center lg:text-left flex-1">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 animate-fade-in-delay-1 leading-tight">
              Sumaia <span className="gold-accent">Safdar</span>
            </h1>
            <p className="text-[hsl(43_96%_70%)] text-xl md:text-2xl font-light mb-4 animate-fade-in-delay-2 tracking-wide">
              Academic Writer and Researcher
            </p>
            <p className="text-white/65 text-base max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in-delay-2 leading-relaxed">
              Professional academic writer with MPhil in English Linguistics. Specialized in thesis development, research writing, SPSS analysis and AI content refinement with a published peer reviewed article.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 animate-fade-in-delay-3">
              <button
                onClick={() => scrollTo("#portfolio")}
                className="w-full sm:w-auto bg-[hsl(43_96%_56%)] text-[hsl(222_47%_11%)] px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-[hsl(43_96%_65%)] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                data-testid="hero-view-portfolio-btn"
              >
                View Portfolio
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="w-full sm:w-auto bg-white/10 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-white/20 transition-all"
                data-testid="hero-contact-btn"
              >
                Hire Me
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-5 animate-fade-in-delay-3">
              <a href="mailto:sumaiyasafdar8@gmail.com" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-email-link" title="Email"><Mail size={20} /></a>
              <a href="https://wa.me/923079674875" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-whatsapp-link" title="WhatsApp"><MessageCircle size={20} /></a>
              <a href="https://www.linkedin.com/in/sumaia-safdar-a60241288/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-linkedin-link" title="LinkedIn"><Linkedin size={20} /></a>
              <a href="https://www.instagram.com/sumaia.safdar/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-instagram-link" title="Instagram"><Instagram size={20} /></a>
              <a href="https://www.facebook.com/profile.php?id=61585951482497" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-facebook-link" title="Facebook"><Facebook size={20} /></a>
              <a href="https://www.researchgate.net/publication/391971256_Mission_and_Vision_Statements_of_Selected_Universities_in_Punjab_A_Critical_Discourse_Analysis" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[hsl(43_96%_56%)] transition-colors" data-testid="hero-researchgate-link" title="ResearchGate"><ExternalLink size={20} /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
