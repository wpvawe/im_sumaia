import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles, RotateCcw } from "lucide-react";

type Message = { role: "user" | "bot"; text: string; time: string };

const getTime = () =>
  new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

const GREET: Message = {
  role: "bot",
  time: getTime(),
  text: "Assalam o Alaikum! I am Sumaia's AI Assistant.\n\nI can help you with:\nService details and pricing\nTurnaround times\nHow to place an order\nAcademic writing questions\n\nHow can I help you today?",
};

type QA = { patterns: RegExp[]; answer: string };

const KB: QA[] = [
  {
    patterns: [/thesis|dissertation|phd|mphil|research doc/i],
    answer: "Thesis and Dissertation Writing\n\nSumaia handles complete research documents including:\nTopic refinement and research proposals\nLiterature review writing in APA 7th\nMethodology and data interpretation\nDiscussion, conclusion and full formatting\n\nTurnaround: 3 to 5 days per chapter. Full thesis: 2 to 4 weeks.\n\nContact on WhatsApp: 03079674875",
  },
  {
    patterns: [/assignment|essay|case stud|report|reflective/i],
    answer: "Assignment Writing Services\n\nAll types covered:\nCase studies and analytical essays\nReflective reports and critical reviews\nResearch based academic reports\n\nTurnaround: 24 to 48 hours for most assignments.\n\n100% original and properly formatted.\n\nWhatsApp: 03079674875",
  },
  {
    patterns: [/presentation|slide|ppt|powerpoint|defense/i],
    answer: "Presentation Design\n\nProfessional slides for:\nThesis defense presentations\nAcademic seminars and research presentations\nBusiness and project presentations\n\nAll come with concise content, visuals and speaker notes.\n\nTurnaround: 24 to 48 hours\n\nWhatsApp: 03079674875",
  },
  {
    patterns: [/spss|statistic|regression|anova|correlation|data analy/i],
    answer: "SPSS Data Analysis\n\nExpertise in:\nDescriptive stats and reliability analysis\nCorrelation, regression, ANOVA and T Tests\nFull interpretation with formatted tables\n\nTurnaround: 2 to 4 days\n\nResults explained in plain language so you understand every number.\n\nWhatsApp: 03079674875",
  },
  {
    patterns: [/ai|human|chatgpt|gpt|artificial|robot|detection/i],
    answer: "AI Content Humanization\n\nSend your AI generated text and get back:\nNatural academic voice\nZero AI detection on final version\nGrammar and structure improved\nOriginal meaning fully preserved\n\nTurnaround: 24 hours\n\nAverage similarity reduction from 60 to 70 percent down to under 5 percent.\n\nWhatsApp: 03079674875",
  },
  {
    patterns: [/plagiarism|similarity|turnitin|copy|original|percent/i],
    answer: "Plagiarism Reduction and Turnitin\n\nServices include:\nTurnitin similarity check and report\nSimilarity score reduction\nCitation and referencing corrections\nContent rewriting for originality\n\nMost documents reduced to under 10 percent.\n\nTurnaround: 24 to 48 hours\n\nWhatsApp: 03079674875",
  },
  {
    patterns: [/price|cost|rate|fee|charge|how much|kitna|payment/i],
    answer: "Pricing\n\nPrices vary based on:\nProject type and length\nDeadline: rush vs standard\nComplexity level\n\nPayment accepted via:\nJazzCash\nEasypaisa\nBank Transfer\n\nFor an exact quote, please share your project details on WhatsApp!\n\n03079674875",
  },
  {
    patterns: [/time|deadline|how long|when|fast|urgent|rush|quick/i],
    answer: "Turnaround Times\n\nSmall assignments: 24 to 48 hours\nThesis chapters: 3 to 5 days each\nFull thesis: 2 to 4 weeks\nSPSS analysis: 2 to 4 days\nAI humanization: 24 hours\nPlagiarism reduction: 24 to 48 hours\nTurnitin report: 12 to 24 hours\n\nRush orders available on request!",
  },
  {
    patterns: [/order|start|begin|hire|need|want|how to|process/i],
    answer: "How to Place an Order\n\n1. Contact Sumaia on WhatsApp: 03079674875\n2. Share your project details including topic, deadline and requirements\n3. Receive a quote and timeline\n4. Confirm and make payment\n5. Receive your completed work!\n\nAll projects handled with 100% confidentiality.",
  },
  {
    patterns: [/contact|whatsapp|email|reach|linkedin|phone/i],
    answer: "Contact Sumaia\n\nWhatsApp: 03079674875\nEmail: sumaiyasafdar8@gmail.com\nLinkedIn: Sumaia Safdar\nInstagram: sumaia.safdar\n\nWhatsApp is the fastest way to get a response!",
  },
  {
    patterns: [/publish|article|research gate|journal|paper/i],
    answer: "Published Research\n\nSumaia has a peer reviewed article published in the Journal of Arts and Linguistic Studies:\n\nMission and Vision Statements of Selected Universities in Punjab: A Critical Discourse Analysis\n\nAvailable on ResearchGate.\n\nThis demonstrates her strong foundation in academic research and writing.",
  },
  {
    patterns: [/qualif|degree|education|mphil|linguist|background/i],
    answer: "Qualifications\n\nMPhil English Linguistics with specialization in discourse analysis\nPublished researcher in a peer reviewed journal\nExpert in academic writing across multiple disciplines\nExperience with APA, Harvard, MLA referencing styles\n\nAll work is done by Sumaia personally. No outsourcing.",
  },
  {
    patterns: [/confident|privacy|secret|safe|trust/i],
    answer: "Confidentiality Guarantee\n\nYour privacy is Sumaia's top priority:\nNo client names, topics or institutions are ever disclosed\nAll project details remain strictly private\nProfessional ethics maintained at all times\n\nYou can share your work with complete confidence.",
  },
  {
    patterns: [/hello|hi |hey|salam|assalam|namaste|good (morning|evening|afternoon)/i],
    answer: "Wa Alaikum Assalam!\n\nGreat to hear from you! I am here to help you learn about Sumaia's academic writing services.\n\nWhat can I help you with today? You can ask about:\nServices and pricing\nTurnaround times\nHow to order\nQualifications",
  },
  {
    patterns: [/thank|shukri|jazak|appreciate/i],
    answer: "JazakAllah Khair!\n\nIt was my pleasure to help. Feel free to ask anything else!\n\nFor orders and inquiries:\nWhatsApp: 03079674875",
  },
];

function getReply(input: string): string {
  for (const qa of KB) {
    if (qa.patterns.some((p) => p.test(input))) return qa.answer;
  }
  return "I am not sure about that specific query. For detailed help, please contact Sumaia directly!\n\nWhatsApp: 03079674875\nEmail: sumaiyasafdar8@gmail.com\n\nShe typically responds within minutes!";
}

function renderText(text: string) {
  return text.split("\n").map((line, i) => (
    <span key={i} className="block">
      {line || "\u00a0"}
    </span>
  ));
}

const SUGGESTIONS = [
  "What services do you offer?",
  "How much does a thesis cost?",
  "How fast can you complete work?",
  "How do I place an order?",
  "Do you do SPSS analysis?",
  "Is my work kept confidential?",
];

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREET]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, typing]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setInput("");
    const userMsg: Message = { role: "user", text: q, time: getTime() };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    setTimeout(() => {
      const reply = getReply(q);
      setMessages((m) => [...m, { role: "bot", text: reply, time: getTime() }]);
      setTyping(false);
    }, 800 + Math.random() * 400);
  };

  const reset = () => setMessages([{ ...GREET, time: getTime() }]);

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-24 right-5 z-50 w-14 h-14 rounded-full bg-[hsl(222_47%_18%)] border-2 border-[hsl(43_96%_56%)] shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
        data-testid="ai-chat-toggle"
        title="AI Assistant"
      >
        {open ? <X size={22} className="text-white" /> : <Sparkles size={22} className="text-[hsl(43_96%_56%)]" />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[hsl(43_96%_56%)] flex items-center justify-center">
            <span className="text-[8px] font-bold text-[hsl(222_47%_11%)]">AI</span>
          </span>
        )}
      </button>

      {open && (
        <div className="fixed bottom-44 right-5 z-50 w-[340px] sm:w-[380px] rounded-2xl overflow-hidden shadow-2xl border border-[hsl(220_20%_88%)] flex flex-col" style={{ maxHeight: "70vh" }}>
          <div className="bg-[hsl(222_47%_14%)] px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[hsl(43_96%_56%)] flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-[hsl(222_47%_11%)]" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Sumaia's AI Assistant</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/50 text-xs">Always online</span>
              </div>
            </div>
            <button onClick={reset} className="text-white/40 hover:text-white/80 transition-colors" title="Reset chat"><RotateCcw size={15} /></button>
            <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white/80 transition-colors"><X size={18} /></button>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#efeae2] p-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-[hsl(222_47%_18%)] flex items-center justify-center mr-2 flex-shrink-0 mt-auto">
                    <Bot size={14} className="text-[hsl(43_96%_56%)]" />
                  </div>
                )}
                <div className={`max-w-[82%] px-3 py-2.5 rounded-2xl shadow-sm text-xs leading-relaxed ${m.role === "user" ? "whatsapp-bubble text-[hsl(222_47%_11%)]" : "whatsapp-bubble-in text-[hsl(222_47%_11%)]"}`}>
                  {renderText(m.text)}
                  <p className="text-[10px] text-[hsl(220_10%_58%)] mt-1 text-right">{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="w-7 h-7 rounded-full bg-[hsl(222_47%_18%)] flex items-center justify-center mr-2 flex-shrink-0">
                  <Bot size={14} className="text-[hsl(43_96%_56%)]" />
                </div>
                <div className="whatsapp-bubble-in px-4 py-3 rounded-2xl shadow-sm">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0s" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: ".15s" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: ".3s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {messages.length <= 1 && (
            <div className="bg-[#efeae2] px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)}
                  className="bg-white text-[hsl(222_47%_18%)] text-[10px] px-2.5 py-1 rounded-full border border-[hsl(220_20%_88%)] hover:bg-[hsl(43_96%_56%)] hover:text-[hsl(222_47%_11%)] hover:border-transparent transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="bg-[#f0f0f0] px-3 py-2.5 flex items-center gap-2 border-t border-[hsl(220_20%_88%)]">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about services, pricing..."
              className="flex-1 bg-white rounded-full px-4 py-2 text-xs outline-none border border-[hsl(220_20%_88%)] focus:border-[hsl(222_47%_40%)] transition-colors"
              data-testid="ai-chat-input" />
            <button onClick={() => send(input)} disabled={!input.trim()}
              className="w-9 h-9 rounded-full bg-[hsl(222_47%_18%)] flex items-center justify-center disabled:opacity-40 hover:bg-[hsl(222_47%_25%)] transition-colors flex-shrink-0"
              data-testid="ai-chat-send">
              <Send size={15} className="text-[hsl(43_96%_56%)]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
