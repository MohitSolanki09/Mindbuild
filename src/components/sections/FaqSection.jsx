import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";

const FAQS = [
    {
        q: "WHAT SERVICES DOES YOUR AGENCY OFFER?",
        a: "We specialize in branding, website design & development, social media marketing, paid ads, SEO, and content strategy.",
    },
    {
        q: "HOW DO YOU DETERMINE THE RIGHT STRATEGY?",
        a: "We start with discovery (goals, audience, competitors). Then we build a roadmap with timelines, priorities, and measurable outcomes.",
    },
    {
        q: "HOW LONG DOES A TYPICAL PROJECT TAKE?",
        a: "Most websites take 2–6 weeks depending on scope. Landing pages can be done in 5–10 days. Complex platforms may take longer.",
    },
    {
        q: "DO YOU WORK WITH BUSINESSES IN ANY INDUSTRY?",
        a: "Yes — we adapt to your niche. Startups, real estate, services, creators, local brands — we’ve built for all.",
    },
    {
        q: "WHAT DOES YOUR PRICING STRUCTURE LOOK LIKE?",
        a: "We offer project-based pricing and retainers. After scope is finalized, you get a fixed quote — no surprises.",
    },
    {
        q: "WHAT MAKES YOUR AGENCY DIFFERENT FROM OTHERS?",
        a: "We don’t just design. We deliver: clean UI, fast builds, strong communication, and launch-ready execution.",
    },
];

export default function ContactFaqSection() {
    const [open, setOpen] = useState(-1);

    return (
        <section id="faq" className="relative overflow-hidden py-24">
            {/* Background like screenshot */}
            <div className="pointer-events-none absolute inset-0">
                {/* top purple glow */}
                {/* <div
                    className="absolute left-1/2 top-[-260px] h-[700px] w-[1400px] -translate-x-1/2 rounded-full blur-[110px]"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 35%, rgba(168,85,247,0.55), rgba(59,130,246,0.22) 55%, transparent 75%)",
                    }}
                /> */}
                {/* grid */}
                {/* <div
                    className="absolute inset-0 opacity-[0.16]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                    }}
                />
                
                <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_10%,rgba(0,0,0,0.08),rgba(0,0,0,0.96))]" /> */}
            </div>

            <Container className="relative z-10">
                {/* Header */}
                <div className="text-center">
                    <div className="text-[12px] tracking-[0.28em] uppercase text-white/55">
                        [ FAQ ]
                    </div>

                    <h2 className="mt-4 text-[34px] md:text-[54px] leading-[1.05] tracking-[-0.02em]">
                        <span className="text-white/90">FREQUENTLY ASKED </span>
                        <span className="text-white/55">QUESTION</span>
                    </h2>

                    <div className="mt-8 flex justify-center">
                        {/* <button
                            type="button"
                            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[12px] font-semibold text-black shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
                        >
                            LET&apos;S TALK
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-black/10 transition group-hover:bg-black/15">
                                ↗
                            </span>
                        </button> */}
                        {/* <Button>
                            LET&apos;S TALK
                        </Button> */}
                    </div>
                </div>

                {/* Accordion list (thin bars like screenshot) */}
                <div className="mx-auto mt-14 max-w-4xl space-y-3">
                    {FAQS.map((f, i) => {
                        const isOpen = open === i;

                        return (
                            <div
                                key={f.q}
                                className={`overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]
                ${isOpen ? "bg-white/[0.06]" : "bg-white/[0.04]"}`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpen(isOpen ? -1 : i)}
                                    className="flex w-full items-center justify-between gap-6 px-7 py-5 text-left"
                                >
                                    <span className="text-[14px] md:text-[15px] font-semibold tracking-[0.03em] text-white/85">
                                        {f.q}
                                    </span>

                                    <span className="text-white/70 text-[22px] leading-none">
                                        {isOpen ? "−" : "+"}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                        >
                                            <div className="px-7 pb-6 text-[13px] md:text-[14px] leading-[1.75] text-white/55">
                                                {f.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}