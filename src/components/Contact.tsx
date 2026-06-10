import { Mail, MessageCircle, Linkedin, Facebook, Instagram, ExternalLink } from "lucide-react";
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

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "sumaiyasafdar8@gmail.com",
    href: "mailto:sumaiyasafdar8@gmail.com",
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    desc: "For detailed project inquiries",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "03079674875",
    href: "https://wa.me/923079674875",
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    desc: "Quick responses and fast coordination",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sumaia Safdar",
    href: "https://www.linkedin.com/in/sumaia-safdar-a60241288/",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    desc: "Professional networking and profile",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "Sumaia Safdar",
    href: "https://www.facebook.com/profile.php?id=61585951482497",
    bg: "bg-indigo-50",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    desc: "Connect on Facebook",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "sumaia.safdar",
    href: "https://www.instagram.com/sumaia.safdar/",
    bg: "bg-pink-50",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600",
    desc: "Follow for updates",
  },
  {
    icon: ExternalLink,
    label: "ResearchGate",
    value: "Published Article",
    href: "https://www.researchgate.net/publication/391971256_Mission_and_Vision_Statements_of_Selected_Universities_in_Punjab_A_Critical_Discourse_Analysis",
    bg: "bg-teal-50",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    desc: "View published research",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">Get in Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Start Your Project Today
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[hsl(220_10%_48%)] max-w-lg mx-auto text-base leading-relaxed">
            Ready to start your academic writing project? Reach out through any of the channels below. Fast response guaranteed.
          </p>
        </RevealDiv>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {contactLinks.map((link, i) => (
            <RevealDiv key={i} dir="scale" delay={`${(i % 3) * 0.08}s`}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link.bg} border border-transparent hover:border-[hsl(220_20%_85%)] rounded-2xl p-6 flex gap-4 items-start hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group`}
                data-testid={`contact-link-${link.label.toLowerCase()}`}
              >
                <div className={`w-11 h-11 ${link.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <link.icon size={20} className={link.iconColor} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[hsl(220_10%_55%)] mb-0.5">{link.label}</p>
                  <p className="font-semibold text-[hsl(222_47%_11%)] text-sm mb-1 group-hover:text-[hsl(43_96%_45%)] transition-colors">{link.value}</p>
                  <p className="text-xs text-[hsl(220_10%_58%)]">{link.desc}</p>
                </div>
              </a>
            </RevealDiv>
          ))}
        </div>

        <RevealDiv>
          <div className="bg-[hsl(222_47%_11%)] rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            {/* background glow */}
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[hsl(43_96%_56%)] opacity-[0.06] blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[hsl(222_47%_50%)] opacity-[0.07] blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <p className="text-[hsl(43_96%_56%)] text-sm font-semibold uppercase tracking-widest mb-4">Available Now</p>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Deliver Quality<br />Academic Work
              </h3>
              <p className="text-white/60 max-w-md mx-auto mb-8 text-base leading-relaxed">
                "Delivering quality academic writing with confidentiality and professionalism."
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/923079674875"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[hsl(43_96%_56%)] text-[hsl(222_47%_11%)] px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-[hsl(43_96%_65%)] transition-all hover:-translate-y-0.5 shadow-lg inline-flex items-center justify-center gap-2"
                  data-testid="contact-whatsapp-cta"
                >
                  <MessageCircle size={18} />
                  WhatsApp Me Now
                </a>
                <a
                  href="https://mail.google.com/mail/u/0/#inbox?compose=new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 border border-white/20 text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2"
                  data-testid="contact-email-cta"
                >
                  <Mail size={18} />
                  Send an Email
                </a>
              </div>
            </div>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}
