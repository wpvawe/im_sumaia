import { useState } from "react";
import { Send, CheckCircle, FileText, Clock, User, MessageSquare } from "lucide-react";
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

const services = [
  "Thesis and Dissertation Writing",
  "Assignment Writing",
  "Presentation Design",
  "SPSS Data Analysis",
  "AI Content Humanization",
  "Plagiarism Reduction",
  "Turnitin Similarity Report",
  "Literature Review",
  "Research Proposal",
  "Other",
];

const deadlines = [
  "Urgent (within 24 hours)",
  "2 to 3 Days",
  "4 to 7 Days",
  "1 to 2 Weeks",
  "More than 2 Weeks",
];

export default function QuoteForm() {
  const [form, setForm] = useState({ name: "", service: "", deadline: "", details: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi Sumaia! I would like to request a quote.\n\n` +
      `Name: ${form.name}\n` +
      `Service: ${form.service}\n` +
      `Deadline: ${form.deadline}\n` +
      `Details: ${form.details}\n\n` +
      `Please send me a quote. Thank you!`
    );
    window.open(`https://wa.me/923079674875?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const reset = () => { setForm({ name: "", service: "", deadline: "", details: "" }); setSubmitted(false); };

  return (
    <section id="quote" className="py-24 bg-[hsl(40_30%_97%)] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">Free Quote</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            Request a Quote
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="text-[hsl(220_10%_48%)] max-w-lg mx-auto text-sm leading-relaxed">
            Fill in your project details and send them directly to Sumaia via WhatsApp. Get a response within minutes!
          </p>
        </RevealDiv>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <RevealDiv className="lg:col-span-2" delay="0s">
            <div className="space-y-5">
              {[
                { icon: FileText,       title: "Any Subject",        desc: "Arts, Sciences, Business, Law, Medicine and all disciplines covered." },
                { icon: Clock,          title: "Fast Turnaround",    desc: "From 24 hours for small tasks to 2 to 4 weeks for full theses." },
                { icon: User,           title: "100% Confidential",  desc: "Your details are never shared. Professional privacy guaranteed." },
                { icon: MessageSquare,  title: "Direct WhatsApp",    desc: "Your quote goes straight to Sumaia's WhatsApp for fastest response." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-[hsl(220_20%_90%)] hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[hsl(222_47%_11%)] flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-[hsl(43_96%_56%)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[hsl(222_47%_11%)] text-sm mb-0.5">{item.title}</p>
                    <p className="text-xs text-[hsl(220_10%_50%)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealDiv>

          <RevealDiv className="lg:col-span-3" delay="0.1s">
            <div className="bg-white rounded-3xl border border-[hsl(220_20%_90%)] p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[hsl(222_47%_11%)] mb-3">Sent to WhatsApp!</h3>
                  <p className="text-[hsl(220_10%_48%)] text-sm mb-6 leading-relaxed">
                    Your quote request has been sent to Sumaia via WhatsApp. She typically responds within minutes!
                  </p>
                  <button onClick={reset} className="bg-[hsl(222_47%_11%)] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[hsl(222_47%_18%)] transition-colors">
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-[hsl(220_10%_40%)] uppercase tracking-wider mb-2">Your Name</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ahmed Khan"
                      className="w-full border border-[hsl(220_20%_87%)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[hsl(222_47%_40%)] focus:ring-2 focus:ring-[hsl(222_47%_40%)]/20 transition-all"
                      data-testid="quote-name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[hsl(220_10%_40%)] uppercase tracking-wider mb-2">Service Required</label>
                    <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full border border-[hsl(220_20%_87%)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[hsl(222_47%_40%)] focus:ring-2 focus:ring-[hsl(222_47%_40%)]/20 transition-all bg-white"
                      data-testid="quote-service">
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[hsl(220_10%_40%)] uppercase tracking-wider mb-2">Deadline</label>
                    <select required value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                      className="w-full border border-[hsl(220_20%_87%)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[hsl(222_47%_40%)] focus:ring-2 focus:ring-[hsl(222_47%_40%)]/20 transition-all bg-white"
                      data-testid="quote-deadline">
                      <option value="">Select deadline...</option>
                      {deadlines.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[hsl(220_10%_40%)] uppercase tracking-wider mb-2">Project Details</label>
                    <textarea required value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Describe your project: topic, word count, subject, special requirements..."
                      rows={4}
                      className="w-full border border-[hsl(220_20%_87%)] rounded-xl px-4 py-3 text-sm outline-none focus:border-[hsl(222_47%_40%)] focus:ring-2 focus:ring-[hsl(222_47%_40%)]/20 transition-all resize-none"
                      data-testid="quote-details" />
                  </div>
                  <button type="submit"
                    className="w-full bg-[hsl(222_47%_11%)] text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-[hsl(222_47%_18%)] transition-all hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2"
                    data-testid="quote-submit">
                    <MessageSquare size={16} />
                    Send via WhatsApp
                    <Send size={14} />
                  </button>
                  <p className="text-center text-xs text-[hsl(220_10%_58%)]">
                    This will open WhatsApp with your details already filled in.
                  </p>
                </form>
              )}
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  );
}
