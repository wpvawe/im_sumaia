import { useState, useEffect } from "react";
import { MessageCircle, ArrowUp, Phone } from "lucide-react";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    // stop pulsing after 6s
    const t = setTimeout(() => setPulse(false), 6000);
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(t); };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-full bg-white border border-[hsl(220_20%_88%)] shadow-md flex items-center justify-center hover:bg-[hsl(40_30%_97%)] transition-all hover:-translate-y-0.5"
          data-testid="back-to-top"
          title="Back to top"
        >
          <ArrowUp size={16} className="text-[hsl(222_47%_30%)]" />
        </button>
      )}

      {/* Call button */}
      <a
        href="tel:+923079674875"
        className="w-12 h-12 rounded-full bg-[hsl(222_47%_18%)] shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        data-testid="floating-call"
        title="Call Sumaia"
      >
        <Phone size={20} className="text-white" />
      </a>

      {/* WhatsApp — picture-in-picture sticky button */}
      <div className="relative">
        {pulse && (
          <span className="absolute inset-0 rounded-full bg-green-400 opacity-60 animate-ping" />
        )}
        <a
          href="https://wa.me/923079674875?text=Hi%20Sumaia!%20I%20found%20your%20portfolio%20and%20I%27m%20interested%20in%20your%20academic%20writing%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
          data-testid="floating-whatsapp"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={26} className="text-white" fill="white" />
        </a>

        {/* PiP label */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg px-3 py-1.5 pointer-events-none whitespace-nowrap border border-[hsl(220_20%_90%)]">
          <p className="text-[11px] font-semibold text-[hsl(222_47%_18%)]">Chat on WhatsApp</p>
          <p className="text-[9px] text-[hsl(220_10%_55%)]">Typically replies instantly</p>
        </div>
      </div>
    </div>
  );
}
