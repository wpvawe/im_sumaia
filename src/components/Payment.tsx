import { MessageCircle, ShieldCheck, Smartphone, Building2 } from "lucide-react";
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

const methods = [
  {
    name: "JazzCash",
    logo: "🟢",
    color: "from-[#1a2e5a] to-[#243b6e]",
    border: "border-[#1a2e5a]/20",
    bg: "bg-[#1a2e5a]/5",
    desc: "Pakistan's leading mobile wallet. Instant transfer available 24 hours a day.",
    badge: "Most Popular",
    badgeBg: "bg-[#1a2e5a]",
    fields: [
      { label: "Account Number", value: "Contact via WhatsApp" },
      { label: "Account Title", value: "Sumaia Safdar" },
    ],
  },
  {
    name: "Easypaisa",
    logo: "🔵",
    color: "from-[#008000] to-[#006600]",
    border: "border-green-200",
    bg: "bg-green-50",
    desc: "Telenor's trusted mobile payment service. Simple and secure transfers.",
    badge: "Recommended",
    badgeBg: "bg-green-600",
    fields: [
      { label: "Account Number", value: "Contact via WhatsApp" },
      { label: "Account Title", value: "Sumaia Safdar" },
    ],
  },
  {
    name: "Bank Transfer",
    logo: "🏦",
    color: "from-[hsl(222_47%_18%)] to-[hsl(222_47%_28%)]",
    border: "border-[hsl(222_20%_85%)]",
    bg: "bg-[hsl(222_47%_97%)]",
    desc: "Direct bank transfer for larger payments or international clients.",
    badge: "All Banks",
    badgeBg: "bg-[hsl(222_47%_30%)]",
    fields: [
      { label: "Bank Name", value: "Contact via WhatsApp" },
      { label: "Account Number", value: "Contact via WhatsApp" },
      { label: "Account Title", value: "Sumaia Safdar" },
      { label: "IBAN", value: "Contact via WhatsApp" },
    ],
  },
];

export default function Payment() {
  return (
    <section id="payment" className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">Easy Payments</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Payment Methods
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="text-[hsl(220_10%_48%)] max-w-lg mx-auto text-sm leading-relaxed">
            Flexible payment options for your convenience. Contact via WhatsApp to receive exact account details.
          </p>
        </RevealDiv>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {methods.map((m, i) => (
            <RevealDiv key={i} dir="scale" delay={`${i * 0.1}s`}>
              <div className={`rounded-3xl border ${m.border} overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col`}>
                <div className={`bg-gradient-to-br ${m.color} p-6`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{m.logo}</span>
                    <span className={`${m.badgeBg} text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide`}>{m.badge}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">{m.name}</h3>
                  <p className="text-white/70 text-xs mt-1.5 leading-relaxed">{m.desc}</p>
                </div>
                <div className={`${m.bg} p-6 flex-1`}>
                  <div className="space-y-3 mb-5">
                    {m.fields.map((f) => (
                      <div key={f.label} className="flex items-center justify-between gap-3">
                        <span className="text-xs text-[hsl(220_10%_55%)] font-medium flex-shrink-0">{f.label}:</span>
                        <span className={`text-xs font-semibold text-right ${f.value === "Contact via WhatsApp" ? "text-green-600 italic" : "text-[hsl(222_47%_18%)]"}`}>
                          {f.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <a href="https://wa.me/923079674875?text=Hi%20Sumaia!%20Please%20share%20your%20payment%20details%20for%20my%20order."
                    target="_blank" rel="noopener noreferrer"
                    className="w-full bg-[hsl(222_47%_11%)] text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-[hsl(222_47%_18%)] transition-colors flex items-center justify-center gap-2"
                    data-testid={`payment-whatsapp-${m.name.toLowerCase().replace(" ", "-")}`}>
                    <MessageCircle size={13} />
                    Get Account Details
                  </a>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>

        <RevealDiv>
          <div className="bg-[hsl(222_47%_11%)] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={22} className="text-[hsl(43_96%_56%)]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Secure and Verified Transactions</p>
                <p className="text-white/60 text-xs mt-0.5">All payments are handled directly. No third party involved.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-white/50 text-xs">
              <div className="flex items-center gap-2"><Smartphone size={14} className="text-[hsl(43_96%_56%)]" /><span>JazzCash</span></div>
              <div className="flex items-center gap-2"><Smartphone size={14} className="text-[hsl(43_96%_56%)]" /><span>Easypaisa</span></div>
              <div className="flex items-center gap-2"><Building2 size={14} className="text-[hsl(43_96%_56%)]" /><span>Bank Transfer</span></div>
            </div>
            <a href="https://wa.me/923079674875?text=Hi%20Sumaia!%20I%27d%20like%20to%20make%20a%20payment."
              target="_blank" rel="noopener noreferrer"
              className="bg-[hsl(43_96%_56%)] text-[hsl(222_47%_11%)] px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[hsl(43_96%_65%)] transition-colors whitespace-nowrap flex-shrink-0"
              data-testid="payment-cta">
              Pay via WhatsApp
            </a>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}
