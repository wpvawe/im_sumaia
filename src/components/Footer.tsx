import { Mail, MessageCircle, Linkedin, Instagram, Facebook, ExternalLink } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[hsl(222_47%_7%)] text-white/50 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <span className="font-serif text-white font-bold text-xl">
              Sumaia <span className="text-[hsl(43_96%_56%)]">Safdar</span>
            </span>
            <p className="text-xs mt-2 leading-relaxed max-w-xs">
              MPhil English Linguistics. Professional Academic Writer and Researcher.
              Delivering quality academic work with full confidentiality.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-white text-xs font-semibold uppercase tracking-wider mb-4">Quick Links</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-xs hover:text-[hsl(43_96%_56%)] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-white text-xs font-semibold uppercase tracking-wider mb-4">Connect</p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Mail, href: "mailto:sumaiyasafdar8@gmail.com", label: "Email" },
                { icon: MessageCircle, href: "https://wa.me/923079674875", label: "WhatsApp" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sumaia-safdar-a60241288/", label: "LinkedIn" },
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61585951482497", label: "Facebook" },
                { icon: Instagram, href: "https://www.instagram.com/sumaia.safdar/", label: "Instagram" },
                { icon: ExternalLink, href: "https://www.researchgate.net/publication/391971256_Mission_and_Vision_Statements_of_Selected_Universities_in_Punjab_A_Critical_Discourse_Analysis", label: "ResearchGate" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[hsl(43_96%_56%)] hover:text-[hsl(222_47%_11%)] hover:border-transparent transition-all"
                  data-testid={`footer-${label.toLowerCase()}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© {year} Sumaia Safdar. All rights reserved.</p>
          <p className="italic text-white/30">"Quality academic work delivered with full confidentiality."</p>
        </div>
      </div>
    </footer>
  );
}
