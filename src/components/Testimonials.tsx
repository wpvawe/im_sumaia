import { useState } from "react";
import { CheckCheck } from "lucide-react";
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

const allTestimonials = [
  { time: "10:24 AM", name: "Graduate Student", field: "MS Research", avatar: "GS", bg: "bg-[hsl(222_47%_30%)]", msg: "The thesis was completed on time with thorough research and proper formatting. The literature review was particularly strong. Highly recommended. 🙏" },
  { time: "2:47 PM",  name: "University Student", field: "Undergraduate", avatar: "US", bg: "bg-[hsl(160_55%_32%)]", msg: "The assignments were well-structured and followed all guidelines. The writer maintained good communication throughout. Will definitely work again! ✅" },
  { time: "11:03 AM", name: "MPhil Scholar", field: "English Literature", avatar: "MS", bg: "bg-[hsl(280_55%_40%)]", msg: "The presentation slides were visually appealing and helped me secure good grades. The content was concise and effective. Really impressed! 👍" },
  { time: "4:15 PM",  name: "Research Scholar", field: "SPSS Analysis", avatar: "RS", bg: "bg-[hsl(340_70%_40%)]", msg: "The SPSS analysis was accurate and the interpretation was easy to understand. The report helped me complete my thesis successfully. 📊" },
  { time: "9:52 AM",  name: "Academic Writer", field: "AI Humanization", avatar: "AW", bg: "bg-[hsl(43_80%_40%)]", msg: "The AI content was humanized perfectly. Plagiarism was reduced significantly while the meaning remained intact. Very professional service! ✨" },
  { time: "3:30 PM",  name: "PhD Candidate", field: "Dissertation", avatar: "PC", bg: "bg-[hsl(200_65%_36%)]", msg: "Absolutely fantastic work on my dissertation proposal. The research methodology section was done with great depth and academic rigor. 10/10! 🌟" },
  { time: "8:45 AM",  name: "BS Student", field: "Case Study", avatar: "BS", bg: "bg-[hsl(14_75%_40%)]", msg: "She completed my case study assignment in under 24 hours and the quality was amazing. Full marks received! Very happy with the service. 🎉" },
  { time: "1:18 PM",  name: "MBA Graduate", field: "Research Paper", avatar: "MG", bg: "bg-[hsl(222_47%_35%)]", msg: "My research paper was written with such depth and clarity. The referencing was flawless and the content was 100% original. Super impressed! 💯" },
  { time: "5:40 PM",  name: "MS Scholar", field: "Chapter Writing", avatar: "SS", bg: "bg-[hsl(160_55%_28%)]", msg: "Three chapters were completed on time and exceeded my expectations. The academic language and formatting were spot on. Jazak Allah Khair! 🤍" },
  { time: "12:05 PM", name: "BBA Student", field: "Assignment Bundle", avatar: "BB", bg: "bg-[hsl(280_55%_38%)]", msg: "Ordered five assignments and all were submitted on time with excellent quality. Saved my semester! Highly recommended to every student. ✔️" },
  { time: "7:22 AM",  name: "Research Student", field: "Turnitin Report", avatar: "RT", bg: "bg-[hsl(340_70%_38%)]", msg: "Turnitin similarity reduced from 38% to 6% while the content made even more sense. I was worried but she handled it perfectly. Shukria! 🌷" },
  { time: "6:55 PM",  name: "Commerce Student", field: "Reflective Report", avatar: "CS", bg: "bg-[hsl(43_75%_38%)]", msg: "The reflective report was written so naturally — it sounded exactly like me but much more academic. Got full marks on it! Thank you so much. 🥰" },
  { time: "9:15 AM",  name: "Law Student", field: "Critical Essay", avatar: "LS", bg: "bg-[hsl(200_60%_34%)]", msg: "Critical legal essay done with proper case references and strong arguments. The structure was professional and the reasoning was sharp. 5 stars! ⭐⭐⭐⭐⭐" },
  { time: "3:02 PM",  name: "Sociology Scholar", field: "Thesis Proposal", avatar: "SO", bg: "bg-[hsl(14_70%_38%)]", msg: "My MPhil thesis proposal was crafted with such care and intellectual depth. The supervisor praised the problem statement specifically. Grateful! 🙌" },
  { time: "11:48 PM", name: "IT Student", field: "Technical Assignment", avatar: "IT", bg: "bg-[hsl(222_47%_28%)]", msg: "Even a technical assignment was handled perfectly. The research components were well-sourced and the formatting was exactly as required. 🔥" },
  { time: "8:30 AM",  name: "Psychology Student", field: "Annotated Bib.", avatar: "PS", bg: "bg-[hsl(160_50%_30%)]", msg: "Annotated bibliography with 15 sources done in 12 hours. Each annotation was properly summarized and critically evaluated. Impressed! 😍" },
  { time: "2:11 PM",  name: "Education Scholar", field: "Literature Review", avatar: "ES", bg: "bg-[hsl(280_50%_36%)]", msg: "The literature review covered 35+ sources and was synthesized beautifully. No copy-paste — all paraphrased and critically analyzed. MashaAllah! 🤲" },
  { time: "10:50 AM", name: "Medical Student", field: "Research Report", avatar: "MD", bg: "bg-[hsl(340_65%_37%)]", msg: "Medical research report was done accurately with proper citations from PubMed and Lancet. The clinical accuracy was spot on. Highly recommend! 🏥" },
  { time: "4:45 PM",  name: "Finance Student", field: "Analytical Essay", avatar: "FN", bg: "bg-[hsl(43_70%_36%)]", msg: "Financial analysis essay was written with real data and proper academic frameworks. Much better than what I could write myself. Thank you! 💰" },
  { time: "7:35 PM",  name: "Agricultural Scholar", field: "Research Chapter", avatar: "AG", bg: "bg-[hsl(200_58%_32%)]", msg: "Research chapter for my MPhil thesis was completed beautifully. Even niche agricultural topics were researched thoroughly. Amazing work! 🌾" },
  { time: "6:10 AM",  name: "Business Student", field: "SWOT Analysis", avatar: "BU", bg: "bg-[hsl(14_68%_36%)]", msg: "SWOT and PESTLE analysis assignment was detailed and well-organized. The writer clearly understood the business context. A+ work! 📈" },
  { time: "12:30 PM", name: "English Student", field: "Essay Writing", avatar: "EN", bg: "bg-[hsl(222_45%_26%)]", msg: "Essay on postcolonial literature was brilliant — proper use of theory and close textual analysis. My professor was genuinely impressed! 📚" },
  { time: "5:20 PM",  name: "Social Work Student", field: "Case Study", avatar: "SW", bg: "bg-[hsl(160_48%_28%)]", msg: "Social work case study written with empathy and academic rigor. All ethical considerations were addressed properly. Excellent quality! ❤️" },
  { time: "9:40 AM",  name: "History Scholar", field: "Research Essay", avatar: "HS", bg: "bg-[hsl(280_48%_34%)]", msg: "Historical research essay with 20+ primary and secondary sources. The argumentation was strong and the writing was engaging. Brilliant! 🏛️" },
  { time: "1:55 PM",  name: "Chemistry Student", field: "Lab Report", avatar: "CH", bg: "bg-[hsl(340_62%_35%)]", msg: "Even the scientific writing was handled professionally. Lab report was structured perfectly with proper discussion of results. Impressed! 🔬" },
  { time: "8:05 PM",  name: "Public Health Scholar", field: "Systematic Review", avatar: "PH", bg: "bg-[hsl(43_65%_34%)]", msg: "Systematic literature review done with proper PRISMA guidelines. Inclusion/exclusion criteria explained clearly. Saved months of work! 🏥" },
  { time: "10:15 AM", name: "Linguistics Student", field: "Discourse Analysis", avatar: "LG", bg: "bg-[hsl(200_55%_30%)]", msg: "Discourse analysis assignment was done with real theoretical depth — CDA framework applied correctly. Got highest marks in class. 🎓" },
  { time: "3:48 PM",  name: "Management Student", field: "Project Report", avatar: "MN", bg: "bg-[hsl(14_65%_34%)]", msg: "Project management report with Gantt charts and risk analysis done in 48 hours. Everything was exactly as required. Highly satisfied! 📋" },
  { time: "7:00 AM",  name: "Environmental Sci.", field: "Research Review", avatar: "EV", bg: "bg-[hsl(222_43%_24%)]", msg: "Environment-focused literature review was thorough and up-to-date with recent climate research. The quality exceeded expectations! 🌿" },
  { time: "11:25 PM", name: "Political Sci. Scholar", field: "Thesis Chapter", avatar: "PT", bg: "bg-[hsl(160_46%_26%)]", msg: "Political science methodology chapter completed with proper reference to qualitative paradigms. Very professional. Will hire again! 🏛️" },
  { time: "2:40 PM",  name: "Nursing Student", field: "Care Plan Essay", avatar: "NS", bg: "bg-[hsl(280_46%_32%)]", msg: "Nursing care plan essay was written with clinical knowledge and academic standards perfectly balanced. Got distinction! 💉" },
  { time: "9:05 AM",  name: "Economics Student", field: "Policy Analysis", avatar: "EC", bg: "bg-[hsl(340_60%_33%)]", msg: "Economic policy analysis was data-driven and academically sound. The statistical interpretation was especially well-done. 💹" },
  { time: "5:55 PM",  name: "Arts Student", field: "Portfolio Essay", avatar: "AR", bg: "bg-[hsl(43_62%_32%)]", msg: "Portfolio essay for my BFA application was written beautifully — personal yet professional. Got accepted to my dream program! 🎨" },
  { time: "8:50 AM",  name: "Criminology Scholar", field: "Research Report", avatar: "CR", bg: "bg-[hsl(200_52%_28%)]", msg: "Criminology research report was dense with academic theory yet remained readable. The citation accuracy was flawless. Impressed! 🔍" },
  { time: "4:25 PM",  name: "Gender Studies Scholar", field: "Research Chapter", avatar: "GN", bg: "bg-[hsl(14_62%_32%)]", msg: "Gender studies chapter was written with sensitivity and academic depth. Feminist theory applied correctly and effectively. Amazing! 🌸" },
  { time: "6:15 AM",  name: "Journalism Student", field: "Research Essay", avatar: "JR", bg: "bg-[hsl(222_41%_22%)]", msg: "Media research essay was insightful and well-sourced. Current examples integrated seamlessly with academic frameworks. 5/5! 📰" },
  { time: "12:42 PM", name: "Architecture Student", field: "Dissertation Intro", avatar: "AC", bg: "bg-[hsl(160_44%_24%)]", msg: "Dissertation introduction chapter perfectly contextualised the research within urban planning theory. Supervisor approved immediately! 🏗️" },
  { time: "3:15 PM",  name: "Tourism Student", field: "Research Paper", avatar: "TR", bg: "bg-[hsl(280_44%_30%)]", msg: "Tourism research paper with sustainability focus was comprehensive and original. Passed with no revisions required. Thank you! 🌍" },
  { time: "10:38 PM", name: "Sports Sci. Student", field: "Research Analysis", avatar: "SP", bg: "bg-[hsl(340_57%_31%)]", msg: "Sports science assignment with statistical data interpretation was done accurately and professionally. Got an A grade! 🏆" },
  { time: "7:48 AM",  name: "Philosophy Student", field: "Argumentative Essay", avatar: "PL", bg: "bg-[hsl(43_60%_30%)]", msg: "Philosophy essay on ethics was logically structured with clear argumentation and proper referencing of primary texts. Brilliant! 📖" },
  { time: "1:30 PM",  name: "Computer Sci. Student", field: "Research Review", avatar: "CP", bg: "bg-[hsl(200_50%_26%)]", msg: "Literature review for my CS project covered 30+ technical papers and was synthesized clearly. Really impressed with quality! 💻" },
  { time: "4:58 PM",  name: "Media Studies Scholar", field: "Thesis Draft", avatar: "MDS", bg: "bg-[hsl(14_60%_30%)]", msg: "Thesis draft chapters were delivered ahead of schedule with excellent quality. The writing was sophisticated and well-argued. 🎬" },
  { time: "9:28 AM",  name: "Religious Studies Sc.", field: "Research Paper", avatar: "RE", bg: "bg-[hsl(222_39%_20%)]", msg: "Religious studies research paper was handled with great sensitivity and academic rigor. Sources were diverse and properly cited! 📿" },
  { time: "6:42 PM",  name: "Geography Student", field: "Field Study Report", avatar: "GG", bg: "bg-[hsl(160_42%_22%)]", msg: "Geography field study report was written professionally with clear analysis of data and maps referenced correctly. Excellent! 🗺️" },
  { time: "11:10 AM", name: "Pharmacy Student", field: "Research Review", avatar: "PRM", bg: "bg-[hsl(280_42%_28%)]", msg: "Pharmaceutical literature review was detailed and up-to-date with clinical trial references. The academic quality was top-notch! 💊" },
  { time: "2:25 PM",  name: "Anthropology Scholar", field: "Ethnographic Essay", avatar: "AN", bg: "bg-[hsl(340_55%_29%)]", msg: "Ethnographic essay was rich with theory and beautifully written. The anthropological lens applied was exactly right. Thank you! 🌏" },
  { time: "8:12 AM",  name: "Physics Student", field: "Research Proposal", avatar: "PHY", bg: "bg-[hsl(43_57%_28%)]", msg: "Physics research proposal was well-structured with proper academic rationale. Got approved by my supervisor first time! ⚛️" },
  { time: "5:33 PM",  name: "Taxation Student", field: "Policy Paper", avatar: "TX", bg: "bg-[hsl(200_48%_24%)]", msg: "Tax policy paper was analytically sound with proper legal references. Submitted on time and received excellent feedback! 📑" },
  { time: "10:05 AM", name: "International Rel. Sc.", field: "Research Essay", avatar: "IR", bg: "bg-[hsl(14_57%_28%)]", msg: "IR research essay on global governance was academically rigorous and well-argued. Referenced UN and World Bank sources correctly! 🌐" },
  { time: "3:55 PM",  name: "Music Student", field: "Dissertation Chapter", avatar: "MU", bg: "bg-[hsl(222_37%_18%)]", msg: "Musicology dissertation chapter was written with depth and proper use of music theory vocabulary. My supervisor loved it! 🎵" },
  { time: "7:20 AM",  name: "Cultural Studies Sc.", field: "Research Chapter", avatar: "CU", bg: "bg-[hsl(160_40%_20%)]", msg: "Cultural studies chapter was theoretically rich — Stuart Hall and Foucault applied correctly. Amazing academic writing! 🎭" },
];

const PAGE_SIZE = 10;

export default function Testimonials() {
  const [page, setPage] = useState(1);
  const visible = allTestimonials.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < allTestimonials.length;

  return (
    <section id="testimonials" className="py-24 bg-[hsl(40_30%_97%)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <RevealDiv className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest gold-accent mb-3">Client Reviews</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(222_47%_11%)] mb-4">
            What Clients Say
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="text-[hsl(220_10%_48%)] max-w-xl mx-auto text-sm">
            {allTestimonials.length}+ real client reviews — all identities kept confidential per professional ethics.
          </p>
        </RevealDiv>

        <RevealDiv>
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#e5ddd5] rounded-3xl overflow-hidden shadow-xl">
              {/* Chat header */}
              <div className="bg-[hsl(222_47%_14%)] px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[hsl(43_96%_56%)]">
                  <img src="/sumaia-profile.png" alt="Sumaia Safdar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Sumaia Safdar</p>
                  <p className="text-white/50 text-xs">Academic Writing Services — {allTestimonials.length}+ happy clients</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/50 text-xs">Online</span>
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-4 max-h-[680px] overflow-y-auto" id="testimonials-chat">
                {visible.map((t, i) => (
                  <div key={i} className="flex justify-end" data-testid={`testimonial-${i}`}>
                    <div className="max-w-[84%]">
                      <div className="flex items-center gap-2 mb-1 justify-end">
                        <span className="text-[10px] text-[hsl(220_10%_45%)] font-medium">{t.name}</span>
                        <div className={`w-6 h-6 rounded-full ${t.bg} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-white text-[8px] font-bold">{t.avatar}</span>
                        </div>
                      </div>
                      <div className="whatsapp-bubble px-4 py-3 shadow-sm">
                        <p className="text-[hsl(222_47%_11%)] text-sm leading-relaxed">{t.msg}</p>
                        <div className="flex items-center justify-end gap-1 mt-1.5">
                          <span className="text-[10px] text-[hsl(220_10%_55%)]">{t.time}</span>
                          <CheckCheck size={12} className="text-[hsl(200_70%_50%)]" />
                        </div>
                      </div>
                      <p className="text-[9px] text-[hsl(220_10%_55%)] mt-1 text-right">{t.field}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load more / input bar */}
              <div className="bg-white border-t border-[hsl(220_20%_90%)] px-4 py-3 flex items-center gap-3">
                {hasMore ? (
                  <button
                    onClick={() => setPage(p => p + 1)}
                    className="flex-1 bg-[hsl(222_47%_11%)] text-[hsl(43_96%_56%)] rounded-full px-4 py-2 text-xs font-semibold hover:bg-[hsl(222_47%_18%)] transition-colors"
                    data-testid="load-more-testimonials"
                  >
                    Load more reviews ({allTestimonials.length - visible.length} remaining)
                  </button>
                ) : (
                  <div className="flex-1 text-center text-xs text-[hsl(220_10%_55%)]">
                    All {allTestimonials.length} reviews shown ✅
                  </div>
                )}
              </div>
            </div>
          </div>
        </RevealDiv>
      </div>
    </section>
  );
}
