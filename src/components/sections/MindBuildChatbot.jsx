// import { useMemo, useRef, useState, useEffect } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//     Bot,
//     Send,
//     Sparkles,
//     X,
//     ArrowRight,
//     Mail,
//     User,
//     IndianRupee,
//     ChevronRight,
// } from "lucide-react";

// const SERVICES = [
//     {
//         id: "portfolio",
//         keywords: ["portfolio", "personal website", "designer portfolio", "creative"],
//         label: "Portfolio Website",
//         timeline: "1–2 weeks",
//         price: "₹20K – ₹45K",
//         nextStep: "Share your niche, pages needed, and any reference sites you like.",
//         description:
//             "A premium personal or studio website designed to showcase work, brand identity, and credibility.",
//     },
//     {
//         id: "landing",
//         keywords: ["landing page", "startup", "saas", "campaign", "launch"],
//         label: "Startup Landing Page",
//         timeline: "1–2 weeks",
//         price: "₹25K – ₹60K",
//         nextStep: "Tell me your product, target audience, and primary call-to-action.",
//         description:
//             "A conversion-focused landing page for product launches, startups, and campaigns.",
//     },
//     {
//         id: "branding-website",
//         keywords: ["branding", "brand identity", "branding + website", "logo"],
//         label: "Branding + Website",
//         timeline: "2–4 weeks",
//         price: "₹50K – ₹1.2L",
//         nextStep: "Tell me about your business, audience, and the kind of image you want to project.",
//         description:
//             "A combined branding and website package for businesses that need a strong visual identity and digital presence.",
//     },
//     {
//         id: "dashboard",
//         keywords: ["dashboard", "ui", "admin", "analytics", "portal"],
//         label: "Dashboard UI / Web App",
//         timeline: "2–5 weeks",
//         price: "₹60K – ₹2L+",
//         nextStep: "Tell me what users need to track, manage, or automate in the dashboard.",
//         description:
//             "A web app or dashboard interface for analytics, admin workflows, internal tools, or SaaS products.",
//     },
//     {
//         id: "business-site",
//         keywords: ["business website", "company website", "agency", "services", "real estate", "construction"],
//         label: "Business Website",
//         timeline: "2–3 weeks",
//         price: "₹35K – ₹90K",
//         nextStep: "Tell me your business type, services, and whether you need lead generation or portfolio sections.",
//         description:
//             "A polished business website built to increase trust, explain services clearly, and generate enquiries.",
//     },
//     {
//         id: "ai-tool",
//         keywords: ["ai", "chatbot", "ai tool", "automation", "gpt", "assistant"],
//         label: "AI Tool / Assistant",
//         timeline: "2–6 weeks",
//         price: "₹70K – ₹2.5L+",
//         nextStep: "Tell me the exact workflow or problem the AI tool should solve.",
//         description:
//             "An AI-powered assistant or tool built to improve workflows, user experience, and automation.",
//     },
// ];

// const PORTFOLIO_GUIDES = {
//     ai: {
//         title: "AI Projects",
//         text: "MindBuild can showcase AI assistants, workflow tools, smart landing experiences, and branded AI interfaces.",
//         link: "/work",
//     },
//     dashboard: {
//         title: "Dashboard Projects",
//         text: "MindBuild can build dashboard UI for analytics, portals, admin systems, reporting, and internal tools.",
//         link: "/work",
//     },
//     websites: {
//         title: "Website Projects",
//         text: "MindBuild focuses on premium business sites, startup landing pages, portfolios, and modern product websites.",
//         link: "/work",
//     },
// };

// const QUICK_ACTIONS = [
//     "I need a portfolio website",
//     "I want a landing page for my startup",
//     "Can you build a dashboard UI?",
//     "Show me AI projects",
//     "What kind of websites do you build?",
//     "What are your pricing ranges?",
// ];

// function detectService(input) {
//     const text = input.toLowerCase();

//     for (const service of SERVICES) {
//         if (service.keywords.some((k) => text.includes(k))) {
//             return service;
//         }
//     }
//     return null;
// }

// function getBotReply(userText) {
//     const text = userText.toLowerCase();

//     const matchedService = detectService(text);
//     if (matchedService) {
//         return {
//             type: "service",
//             content: `Recommended service: ${matchedService.label}\n\n${matchedService.description}\n\nEstimated timeline: ${matchedService.timeline}\nTypical range: ${matchedService.price}\n\nNext step: ${matchedService.nextStep}`,
//             meta: matchedService,
//         };
//     }

//     if (text.includes("ai project") || text.includes("ai work")) {
//         return {
//             type: "portfolio",
//             content: `${PORTFOLIO_GUIDES.ai.title}\n\n${PORTFOLIO_GUIDES.ai.text}`,
//             link: PORTFOLIO_GUIDES.ai.link,
//             linkLabel: "View work",
//         };
//     }

//     if (text.includes("dashboard")) {
//         return {
//             type: "portfolio",
//             content: `${PORTFOLIO_GUIDES.dashboard.title}\n\n${PORTFOLIO_GUIDES.dashboard.text}`,
//             link: PORTFOLIO_GUIDES.dashboard.link,
//             linkLabel: "View dashboard-style work",
//         };
//     }

//     if (
//         text.includes("what kind of websites") ||
//         text.includes("website do you build") ||
//         text.includes("websites")
//     ) {
//         return {
//             type: "portfolio",
//             content: `${PORTFOLIO_GUIDES.websites.title}\n\n${PORTFOLIO_GUIDES.websites.text}`,
//             link: PORTFOLIO_GUIDES.websites.link,
//             linkLabel: "Explore websites",
//         };
//     }

//     if (
//         text.includes("pricing") ||
//         text.includes("price") ||
//         text.includes("cost") ||
//         text.includes("budget")
//     ) {
//         return {
//             type: "pricing",
//             content:
//                 "Here’s a rough guide:\n\n• Portfolio Website: ₹20K – ₹45K\n• Startup Landing Page: ₹25K – ₹60K\n• Business Website: ₹35K – ₹90K\n• Branding + Website: ₹50K – ₹1.2L\n• Dashboard UI / Web App: ₹60K – ₹2L+\n• AI Tool / Assistant: ₹70K – ₹2.5L+\n\nFor a tighter estimate, I can qualify your project in a few steps.",
//         };
//     }

//     if (
//         text.includes("quote") ||
//         text.includes("consultation") ||
//         text.includes("book a call") ||
//         text.includes("contact")
//     ) {
//         return {
//             type: "lead-start",
//             content:
//                 "Let’s qualify your project.\n\nTell me:\n1. What are you building?\n2. Do you already have branding?\n3. Do you need design only or design + development?\n4. What timeline are you targeting?",
//         };
//     }

//     return {
//         type: "fallback",
//         content:
//             "Tell me what you’re building and I’ll point you to the right service, timeline, pricing range, and next step.",
//     };
// }

// export default function MindBuildChatbot() {
//     const [open, setOpen] = useState(false);
//     const [input, setInput] = useState("");
//     const [messages, setMessages] = useState([
//         {
//             id: "welcome",
//             role: "bot",
//             type: "welcome",
//             content:
//                 "I’m MindBuild AI.\n\nTell me what you’re building and I’ll help you choose the right service, timeline, pricing range, and next step.",
//         },
//     ]);

//     const [leadForm, setLeadForm] = useState({
//         name: "",
//         email: "",
//         projectType: "",
//         budget: "",
//     });

//     const [showLeadForm, setShowLeadForm] = useState(false);
//     const messagesEndRef = useRef(null);

//     useEffect(() => {
//         if (open) {
//             const t = setTimeout(() => {
//                 messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//             }, 120);
//             return () => clearTimeout(t);
//         }
//     }, [messages, open]);

//     const canSubmitLead = useMemo(() => {
//         return (
//             leadForm.name.trim() &&
//             leadForm.email.trim() &&
//             leadForm.projectType.trim() &&
//             leadForm.budget.trim()
//         );
//     }, [leadForm]);

//     const sendMessage = (text) => {
//         const value = text.trim();
//         if (!value) return;

//         const userMsg = {
//             id: `u-${Date.now()}`,
//             role: "user",
//             content: value,
//         };

//         const botReply = getBotReply(value);
//         const botMsg = {
//             id: `b-${Date.now() + 1}`,
//             role: "bot",
//             ...botReply,
//         };

//         setMessages((prev) => [...prev, userMsg, botMsg]);

//         const lower = value.toLowerCase();
//         if (
//             lower.includes("quote") ||
//             lower.includes("book a call") ||
//             lower.includes("contact") ||
//             lower.includes("consultation")
//         ) {
//             setShowLeadForm(true);
//         }

//         setInput("");
//     };

//     const handleLeadSubmit = (e) => {
//         e.preventDefault();

//         const summary = `Lead captured:\n\nName: ${leadForm.name}\nEmail: ${leadForm.email}\nProject type: ${leadForm.projectType}\nBudget: ${leadForm.budget}\n\nNext step: Redirect to your contact page or Calendly.`;

//         setMessages((prev) => [
//             ...prev,
//             {
//                 id: `lead-${Date.now()}`,
//                 role: "bot",
//                 type: "lead-summary",
//                 content: summary,
//             },
//         ]);

//         setShowLeadForm(false);
//         console.log("Lead data:", leadForm);

//         setLeadForm({
//             name: "",
//             email: "",
//             projectType: "",
//             budget: "",
//         });
//     };

//     return (
//         <>
//             <motion.button
//                 onClick={() => setOpen((prev) => !prev)}
//                 className="fixed bottom-6 right-6 z-[80] group"
//                 whileTap={{ scale: 0.96 }}
//             >
//                 <div className="relative overflow-hidden rounded-full border border-white/10 bg-[#0d0a16]/80 px-4 py-3 text-white shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
//                     <div
//                         className="pointer-events-none absolute inset-0 opacity-80"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 20% 50%, rgba(135,88,255,0.24), transparent 45%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08), transparent 35%)",
//                         }}
//                     />
//                     <div className="relative flex items-center gap-3">
//                         <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
//                             <Sparkles size={15} />
//                         </div>
//                         <div className="text-left">
//                             <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
//                                 MindBuild
//                             </div>
//                             <div className="text-sm tracking-[0.06em] text-white/90">
//                                 Ask AI Assistant
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </motion.button>

//             <AnimatePresence>
//                 {open && (
//                     <motion.div
//                         initial={{ opacity: 0, y: 18, scale: 0.985 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 18, scale: 0.985 }}
//                         transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//                         className="fixed bottom-24 right-6 z-[90] flex h-[min(720px,calc(100vh-140px))] w-[420px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[#09070f]/92 text-white shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
//                     >
//                         <div className="pointer-events-none absolute inset-0">
//                             <div
//                                 className="absolute -top-16 left-1/2 h-56 w-[24rem] -translate-x-1/2 rounded-full"
//                                 style={{
//                                     background:
//                                         "radial-gradient(circle at center, rgba(125,80,255,0.32), rgba(125,80,255,0.05) 55%, transparent 75%)",
//                                     filter: "blur(28px)",
//                                 }}
//                             />
//                             <div
//                                 className="absolute inset-0 opacity-[0.06]"
//                                 style={{
//                                     backgroundImage:
//                                         "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
//                                     backgroundSize: "20px 20px",
//                                 }}
//                             />
//                         </div>

//                         <div className="relative border-b border-white/10 px-5 py-4">
//                             <div className="flex items-start justify-between gap-4">
//                                 <div className="flex items-center gap-3">
//                                     <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
//                                         <Bot size={18} />
//                                     </div>

//                                     <div>
//                                         {/* <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
//                                             Studio Assistant
//                                         </div> */}
//                                         <div className="text-base font-medium text-white/95">
//                                             MindBuild AI
//                                         </div>
//                                         <div className="text-xs text-white/50">
//                                             Services, pricing, portfolio, next steps
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <button
//                                     onClick={() => setOpen(false)}
//                                     className="rounded-full border border-white/10 bg-white/[0.03] p-2 text-white/65 transition hover:bg-white/[0.06] hover:text-white"
//                                 >
//                                     <X size={16} />
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="relative px-5 pt-4">
//                             <div className="mb-2 text-[10px] uppercase tracking-[0.24em] text-white/35">
//                                 Quick Start
//                             </div>

//                             <div className="flex flex-wrap gap-2">
//                                 {QUICK_ACTIONS.map((action) => (
//                                     <button
//                                         key={action}
//                                         onClick={() => sendMessage(action)}
//                                         className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-white/72 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
//                                     >
//                                         {action}
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>

//                         <div
//                             className="relative mt-4 flex-1 overflow-y-auto overscroll-contain scroll-smooth px-5 pb-5"
//                             onWheelCapture={(e) => e.stopPropagation()}
//                             onTouchMove={(e) => e.stopPropagation()}
//                             style={{ WebkitOverflowScrolling: "touch" }}
//                         >
//                             <div className="space-y-4">
//                                 {messages.map((msg) => (
//                                     <div
//                                         key={msg.id}
//                                         className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
//                                     >
//                                         {msg.role === "bot" ? (
//                                             <div className="max-w-[88%]">
//                                                 <div className="mb-1 flex items-center gap-2 pl-1">
//                                                     <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.05]">
//                                                         <Bot size={12} className="text-white/70" />
//                                                     </div>
//                                                     <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
//                                                         MindBuild AI
//                                                     </span>
//                                                 </div>

//                                                 <div className="whitespace-pre-line rounded-[22px] rounded-tl-md border border-white/10 bg-white/[0.045] px-4 py-3 text-[13px] leading-6 text-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
//                                                     {msg.content}

//                                                     {msg.link && (
//                                                         <a
//                                                             href={msg.link}
//                                                             className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-white transition hover:bg-white/[0.08]"
//                                                         >
//                                                             {msg.linkLabel || "View"}
//                                                             <ChevronRight size={13} />
//                                                         </a>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         ) : (
//                                             <div className="whitespace-pre-line rounded-[22px] rounded-tr-md bg-white px-4 py-3 text-[13px] leading-6 text-black shadow-[0_10px_30px_rgba(255,255,255,0.08)] max-w-[82%]">
//                                                 {msg.content}
//                                             </div>
//                                         )}
//                                     </div>
//                                 ))}

//                                 {showLeadForm && (
//                                     <form
//                                         onSubmit={handleLeadSubmit}
//                                         className="rounded-[24px] border border-white/10 bg-white/[0.045] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
//                                     >
//                                         <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-white/40">
//                                             Project Intake
//                                         </div>
//                                         <div className="mb-4 text-sm text-white/85">
//                                             Share your details and I’ll prepare the next step.
//                                         </div>

//                                         <div className="space-y-3">
//                                             <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
//                                                 <User size={15} className="text-white/40" />
//                                                 <input
//                                                     type="text"
//                                                     placeholder="Your name"
//                                                     value={leadForm.name}
//                                                     onChange={(e) =>
//                                                         setLeadForm((prev) => ({ ...prev, name: e.target.value }))
//                                                     }
//                                                     className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
//                                                 />
//                                             </div>

//                                             <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
//                                                 <Mail size={15} className="text-white/40" />
//                                                 <input
//                                                     type="email"
//                                                     placeholder="Email address"
//                                                     value={leadForm.email}
//                                                     onChange={(e) =>
//                                                         setLeadForm((prev) => ({ ...prev, email: e.target.value }))
//                                                     }
//                                                     className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
//                                                 />
//                                             </div>

//                                             <div className="rounded-2xl border border-white/10 bg-black/20 px-3">
//                                                 <input
//                                                     type="text"
//                                                     placeholder="Project type"
//                                                     value={leadForm.projectType}
//                                                     onChange={(e) =>
//                                                         setLeadForm((prev) => ({
//                                                             ...prev,
//                                                             projectType: e.target.value,
//                                                         }))
//                                                     }
//                                                     className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
//                                                 />
//                                             </div>

//                                             <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
//                                                 <IndianRupee size={15} className="text-white/40" />
//                                                 <input
//                                                     type="text"
//                                                     placeholder="Budget range"
//                                                     value={leadForm.budget}
//                                                     onChange={(e) =>
//                                                         setLeadForm((prev) => ({ ...prev, budget: e.target.value }))
//                                                     }
//                                                     className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
//                                                 />
//                                             </div>
//                                         </div>

//                                         <button
//                                             type="submit"
//                                             disabled={!canSubmitLead}
//                                             className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
//                                         >
//                                             Continue
//                                             <ArrowRight size={15} />
//                                         </button>
//                                     </form>
//                                 )}

//                                 <div ref={messagesEndRef} />
//                             </div>
//                         </div>

//                         <div className="relative border-t border-white/10 bg-black/10 p-4">
//                             <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
//                                 <div className="flex items-end gap-2">
//                                     <input
//                                         type="text"
//                                         placeholder="Tell me what you're building..."
//                                         value={input}
//                                         onChange={(e) => setInput(e.target.value)}
//                                         onKeyDown={(e) => {
//                                             if (e.key === "Enter") sendMessage(input);
//                                         }}
//                                         className="h-11 w-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/28"
//                                     />

//                                     <button
//                                         onClick={() => sendMessage(input)}
//                                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-[1.03]"
//                                     >
//                                         <Send size={15} />
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </>
//     );
// }















































import { useMemo, useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Bot,
    Send,
    Sparkles,
    X,
    ArrowRight,
    Mail,
    User,
    IndianRupee,
    ChevronRight,
} from "lucide-react";

const SERVICES = [
    {
        id: "portfolio",
        keywords: ["portfolio", "personal website", "designer portfolio", "creative"],
        label: "Portfolio Website",
        timeline: "1–2 weeks",
        price: "₹20K – ₹45K",
        nextStep: "Share your niche, pages needed, and any reference sites you like.",
        description:
            "A premium personal or studio website designed to showcase work, brand identity, and credibility.",
    },
    {
        id: "landing",
        keywords: ["landing page", "startup", "saas", "campaign", "launch"],
        label: "Startup Landing Page",
        timeline: "1–2 weeks",
        price: "₹25K – ₹60K",
        nextStep: "Tell me your product, target audience, and primary call-to-action.",
        description:
            "A conversion-focused landing page for product launches, startups, and campaigns.",
    },
    {
        id: "branding-website",
        keywords: ["branding", "brand identity", "branding + website", "logo"],
        label: "Branding + Website",
        timeline: "2–4 weeks",
        price: "₹50K – ₹1.2L",
        nextStep: "Tell me about your business, audience, and the kind of image you want to project.",
        description:
            "A combined branding and website package for businesses that need a strong visual identity and digital presence.",
    },
    {
        id: "dashboard",
        keywords: ["dashboard", "ui", "admin", "analytics", "portal"],
        label: "Dashboard UI / Web App",
        timeline: "2–5 weeks",
        price: "₹60K – ₹2L+",
        nextStep: "Tell me what users need to track, manage, or automate in the dashboard.",
        description:
            "A web app or dashboard interface for analytics, admin workflows, internal tools, or SaaS products.",
    },
    {
        id: "business-site",
        keywords: ["business website", "company website", "agency", "services", "real estate", "construction"],
        label: "Business Website",
        timeline: "2–3 weeks",
        price: "₹35K – ₹90K",
        nextStep: "Tell me your business type, services, and whether you need lead generation or portfolio sections.",
        description:
            "A polished business website built to increase trust, explain services clearly, and generate enquiries.",
    },
    {
        id: "ai-tool",
        keywords: ["ai", "chatbot", "ai tool", "automation", "gpt", "assistant"],
        label: "AI Tool / Assistant",
        timeline: "2–6 weeks",
        price: "₹70K – ₹2.5L+",
        nextStep: "Tell me the exact workflow or problem the AI tool should solve.",
        description:
            "An AI-powered assistant or tool built to improve workflows, user experience, and automation.",
    },
];

const PORTFOLIO_GUIDES = {
    ai: {
        title: "AI Projects",
        text: "MindBuild can showcase AI assistants, workflow tools, smart landing experiences, and branded AI interfaces.",
        link: "/work",
    },
    dashboard: {
        title: "Dashboard Projects",
        text: "MindBuild can build dashboard UI for analytics, portals, admin systems, reporting, and internal tools.",
        link: "/work",
    },
    websites: {
        title: "Website Projects",
        text: "MindBuild focuses on premium business sites, startup landing pages, portfolios, and modern product websites.",
        link: "/work",
    },
};

const QUICK_ACTIONS = [
    "I need a portfolio website",
    "I want a landing page for my startup",
    "Can you build a dashboard UI?",
    "Show me AI projects",
    "What kind of websites do you build?",
    "What are your pricing ranges?",
];

function detectService(input) {
    const text = input.toLowerCase();

    for (const service of SERVICES) {
        if (service.keywords.some((k) => text.includes(k))) {
            return service;
        }
    }
    return null;
}

function getBotReply(userText) {
    const text = userText.toLowerCase();

    const matchedService = detectService(text);
    if (matchedService) {
        return {
            type: "service",
            content: `Recommended service: ${matchedService.label}\n\n${matchedService.description}\n\nEstimated timeline: ${matchedService.timeline}\nTypical range: ${matchedService.price}\n\nNext step: ${matchedService.nextStep}`,
            meta: matchedService,
        };
    }

    if (text.includes("ai project") || text.includes("ai work")) {
        return {
            type: "portfolio",
            content: `${PORTFOLIO_GUIDES.ai.title}\n\n${PORTFOLIO_GUIDES.ai.text}`,
            link: PORTFOLIO_GUIDES.ai.link,
            linkLabel: "View work",
        };
    }

    if (text.includes("dashboard")) {
        return {
            type: "portfolio",
            content: `${PORTFOLIO_GUIDES.dashboard.title}\n\n${PORTFOLIO_GUIDES.dashboard.text}`,
            link: PORTFOLIO_GUIDES.dashboard.link,
            linkLabel: "View dashboard-style work",
        };
    }

    if (
        text.includes("what kind of websites") ||
        text.includes("website do you build") ||
        text.includes("websites")
    ) {
        return {
            type: "portfolio",
            content: `${PORTFOLIO_GUIDES.websites.title}\n\n${PORTFOLIO_GUIDES.websites.text}`,
            link: PORTFOLIO_GUIDES.websites.link,
            linkLabel: "Explore websites",
        };
    }

    if (
        text.includes("pricing") ||
        text.includes("price") ||
        text.includes("cost") ||
        text.includes("budget")
    ) {
        return {
            type: "pricing",
            content:
                "Here’s a rough guide:\n\n• Portfolio Website: ₹20K – ₹45K\n• Startup Landing Page: ₹25K – ₹60K\n• Business Website: ₹35K – ₹90K\n• Branding + Website: ₹50K – ₹1.2L\n• Dashboard UI / Web App: ₹60K – ₹2L+\n• AI Tool / Assistant: ₹70K – ₹2.5L+\n\nFor a tighter estimate, I can qualify your project in a few steps.",
        };
    }

    if (
        text.includes("quote") ||
        text.includes("consultation") ||
        text.includes("book a call") ||
        text.includes("contact")
    ) {
        return {
            type: "lead-start",
            content:
                "Let’s qualify your project.\n\nTell me:\n1. What are you building?\n2. Do you already have branding?\n3. Do you need design only or design + development?\n4. What timeline are you targeting?",
        };
    }

    return {
        type: "fallback",
        content:
            "Tell me what you’re building and I’ll point you to the right service, timeline, pricing range, and next step.",
    };
}

export default function MindBuildChatbot({ isMenuOpen = false }) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        {
            id: "welcome",
            role: "bot",
            type: "welcome",
            content:
                "I’m MindBuild AI.\n\nTell me what you’re building and I’ll help you choose the right service, timeline, pricing range, and next step.",
        },
    ]);

    const [leadForm, setLeadForm] = useState({
        name: "",
        email: "",
        projectType: "",
        budget: "",
    });

    const [showLeadForm, setShowLeadForm] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (open) {
            const t = setTimeout(() => {
                messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 120);
            return () => clearTimeout(t);
        }
    }, [messages, open]);

    // auto-close chatbot when menu opens
    useEffect(() => {
        if (isMenuOpen) {
            setOpen(false);
        }
    }, [isMenuOpen]);

    const canSubmitLead = useMemo(() => {
        return (
            leadForm.name.trim() &&
            leadForm.email.trim() &&
            leadForm.projectType.trim() &&
            leadForm.budget.trim()
        );
    }, [leadForm]);

    const sendMessage = (text) => {
        const value = text.trim();
        if (!value) return;

        const userMsg = {
            id: `u-${Date.now()}`,
            role: "user",
            content: value,
        };

        const botReply = getBotReply(value);
        const botMsg = {
            id: `b-${Date.now() + 1}`,
            role: "bot",
            ...botReply,
        };

        setMessages((prev) => [...prev, userMsg, botMsg]);

        const lower = value.toLowerCase();
        if (
            lower.includes("quote") ||
            lower.includes("book a call") ||
            lower.includes("contact") ||
            lower.includes("consultation")
        ) {
            setShowLeadForm(true);
        }

        setInput("");
    };

    const handleLeadSubmit = (e) => {
        e.preventDefault();

        const summary = `Lead captured:\n\nName: ${leadForm.name}\nEmail: ${leadForm.email}\nProject type: ${leadForm.projectType}\nBudget: ${leadForm.budget}\n\nNext step: Redirect to your contact page or Calendly.`;

        setMessages((prev) => [
            ...prev,
            {
                id: `lead-${Date.now()}`,
                role: "bot",
                type: "lead-summary",
                content: summary,
            },
        ]);

        setShowLeadForm(false);
        console.log("Lead data:", leadForm);

        setLeadForm({
            name: "",
            email: "",
            projectType: "",
            budget: "",
        });
    };

    // hide chatbot completely when menu overlay is open
    if (isMenuOpen) return null;

    return (
        <>
            <motion.button
                onClick={() => setOpen((prev) => !prev)}
                className="fixed bottom-6 right-6 z-[190] group"
                whileTap={{ scale: 0.96 }}
            >
                <div className="relative overflow-hidden rounded-full border border-white/10 bg-[#0d0a16]/80 px-4 py-3 text-white shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                    <div
                        className="pointer-events-none absolute inset-0 opacity-80"
                        style={{
                            background:
                                "radial-gradient(circle at 20% 50%, rgba(135,88,255,0.24), transparent 45%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08), transparent 35%)",
                        }}
                    />
                    <div className="relative flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
                            <Sparkles size={15} />
                        </div>
                        <div className="text-left">
                            <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                                MindBuild
                            </div>
                            <div className="text-sm tracking-[0.06em] text-white/90">
                                Ask AI Assistant
                            </div>
                        </div>
                    </div>
                </div>
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 18, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.985 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed bottom-24 right-6 z-[200] flex h-[min(720px,calc(100vh-160px))] max-h-[calc(100vh-160px)] w-[420px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[#09070f]/92 text-white shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
                    >
                        <div className="pointer-events-none absolute inset-0">
                            <div
                                className="absolute -top-16 left-1/2 h-56 w-[24rem] -translate-x-1/2 rounded-full"
                                style={{
                                    background:
                                        "radial-gradient(circle at center, rgba(125,80,255,0.32), rgba(125,80,255,0.05) 55%, transparent 75%)",
                                    filter: "blur(28px)",
                                }}
                            />
                            <div
                                className="absolute inset-0 opacity-[0.06]"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                                    backgroundSize: "20px 20px",
                                }}
                            />
                        </div>

                        <div className="relative border-b border-white/10 px-5 py-4">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                                        <Bot size={18} />
                                    </div>

                                    <div>
                                        <div className="text-base font-medium text-white/95">
                                            MindBuild AI
                                        </div>
                                        <div className="text-xs text-white/50">
                                            Services, pricing, portfolio, next steps
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setOpen(false)}
                                    className="rounded-full border border-white/10 bg-white/[0.03] p-2 text-white/65 transition hover:bg-white/[0.06] hover:text-white"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="relative px-5 pt-4">
                            <div className="mb-2 text-[10px] uppercase tracking-[0.24em] text-white/35">
                                Quick Start
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {QUICK_ACTIONS.map((action) => (
                                    <button
                                        key={action}
                                        onClick={() => sendMessage(action)}
                                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-white/72 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                                    >
                                        {action}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div
                            className="relative mt-4 flex-1 overflow-y-auto overscroll-contain scroll-smooth px-5 pb-5"
                            onWheelCapture={(e) => e.stopPropagation()}
                            onTouchMove={(e) => e.stopPropagation()}
                            style={{ WebkitOverflowScrolling: "touch" }}
                        >
                            <div className="space-y-4">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                    >
                                        {msg.role === "bot" ? (
                                            <div className="max-w-[88%]">
                                                <div className="mb-1 flex items-center gap-2 pl-1">
                                                    <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.05]">
                                                        <Bot size={12} className="text-white/70" />
                                                    </div>
                                                    <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                                                        MindBuild AI
                                                    </span>
                                                </div>

                                                <div className="whitespace-pre-line rounded-[22px] rounded-tl-md border border-white/10 bg-white/[0.045] px-4 py-3 text-[13px] leading-6 text-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                                                    {msg.content}

                                                    {msg.link && (
                                                        <a
                                                            href={msg.link}
                                                            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-white transition hover:bg-white/[0.08]"
                                                        >
                                                            {msg.linkLabel || "View"}
                                                            <ChevronRight size={13} />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="max-w-[82%] whitespace-pre-line rounded-[22px] rounded-tr-md bg-white px-4 py-3 text-[13px] leading-6 text-black shadow-[0_10px_30px_rgba(255,255,255,0.08)]">
                                                {msg.content}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {showLeadForm && (
                                    <form
                                        onSubmit={handleLeadSubmit}
                                        className="rounded-[24px] border border-white/10 bg-white/[0.045] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                                    >
                                        <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-white/40">
                                            Project Intake
                                        </div>
                                        <div className="mb-4 text-sm text-white/85">
                                            Share your details and I’ll prepare the next step.
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
                                                <User size={15} className="text-white/40" />
                                                <input
                                                    type="text"
                                                    placeholder="Your name"
                                                    value={leadForm.name}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, name: e.target.value }))
                                                    }
                                                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
                                                />
                                            </div>

                                            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
                                                <Mail size={15} className="text-white/40" />
                                                <input
                                                    type="email"
                                                    placeholder="Email address"
                                                    value={leadForm.email}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, email: e.target.value }))
                                                    }
                                                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
                                                />
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-black/20 px-3">
                                                <input
                                                    type="text"
                                                    placeholder="Project type"
                                                    value={leadForm.projectType}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({
                                                            ...prev,
                                                            projectType: e.target.value,
                                                        }))
                                                    }
                                                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
                                                />
                                            </div>

                                            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3">
                                                <IndianRupee size={15} className="text-white/40" />
                                                <input
                                                    type="text"
                                                    placeholder="Budget range"
                                                    value={leadForm.budget}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, budget: e.target.value }))
                                                    }
                                                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/28"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={!canSubmitLead}
                                            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Continue
                                            <ArrowRight size={15} />
                                        </button>
                                    </form>
                                )}

                                <div ref={messagesEndRef} />
                            </div>
                        </div>

                        <div className="relative border-t border-white/10 bg-black/10 p-4">
                            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                                <div className="flex items-end gap-2">
                                    <input
                                        type="text"
                                        placeholder="Tell me what you're building..."
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") sendMessage(input);
                                        }}
                                        className="h-11 w-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/28"
                                    />

                                    <button
                                        onClick={() => sendMessage(input)}
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-[1.03]"
                                    >
                                        <Send size={15} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}