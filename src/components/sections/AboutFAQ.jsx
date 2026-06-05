// import { useState } from "react";
// import Button from "../ui/Button";

// const faqs = [
//     {
//         q: "What services does JUNO provide?",
//         a: "Brand identity, UI/UX, landing pages, web design, design systems, and performance-focused builds (depending on your stack).",
//     },
//     {
//         q: "How long does it take to complete a project?",
//         a: "Timelines depend on scope. Typical brand + landing is 2–4 weeks. Bigger sites are 4–8+ weeks.",
//     },
//     {
//         q: "Do you work with startups or only established brands?",
//         a: "Both. Startups love us because we move fast. Bigger brands love us because we stay consistent and clean.",
//     },
//     {
//         q: "How much does it cost to work with JUNO?",
//         a: "We quote per scope. If you want, we can also do monthly retainers for ongoing design + iterations.",
//     },
//     {
//         q: "Can you redesign my existing website?",
//         a: "Yes. We can modernize visuals, refactor UX, and improve conversion without nuking your brand.",
//     },
// ];

// export default function AboutFAQ() {
//     const [active, setActive] = useState(1);

//     return (
//         <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10 relative overflow-hidden">
//             <div
//                 className="pointer-events-none absolute -top-32 left-[-160px] h-[420px] w-[420px] rounded-full blur-3xl opacity-25"
//                 style={{
//                     background:
//                         "radial-gradient(circle at 40% 40%, rgba(120,140,255,0.55), transparent 60%)",
//                 }}
//             />

//             <div className="grid grid-cols-12 gap-8 items-end">
//                 {/* left */}
//                 <div className="col-span-12 md:col-span-6">
//                     <div className="text-[11px] tracking-[0.22em] text-white/60">FAQ</div>
//                     <h2 className="mt-2 text-[30px] md:text-[42px] tracking-[-0.02em]">
//                         FREQUENTLY ASKED <span className="text-white/70 italic">QUESTIONS!</span>
//                     </h2>

//                     <div className="mt-6 space-y-3">
//                         {faqs.map((f, idx) => {
//                             const isActive = idx === active;
//                             return (
//                                 <button
//                                     key={idx}
//                                     onClick={() => setActive(idx)}
//                                     className={[
//                                         "w-full text-left rounded-2xl border px-5 py-4 transition flex items-center justify-between gap-4",
//                                         isActive
//                                             ? "border-white/20 bg-white text-black"
//                                             : "border-white/10 bg-black/20 text-white/80 hover:bg-white/5",
//                                     ].join(" ")}
//                                 >
//                                     <span className="text-sm md:text-[15px]">{idx + 1}. {f.q}</span>
//                                     <span className="text-lg leading-none">{isActive ? "–" : "+"}</span>
//                                 </button>
//                             );
//                         })}
//                     </div>
//                 </div>

//                 {/* right */}
//                 <div className="col-span-12 md:col-span-6">
//                     <div className="rounded-2xl border border-white/10 bg-black/25 p-6 md:p-8">
//                         <div className="text-[12px] tracking-[0.18em] text-white/60">
//                             Question Answer:
//                         </div>
//                         <p className="mt-3 text-white/80 leading-relaxed">
//                             {faqs[active]?.a}
//                         </p>

//                         <button className="mt-6 rounded-full bg-white/5 border border-white/12 px-6 py-3 text-sm text-white/80 hover:bg-white/10 transition">
//                             More About Us
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }












import { useState } from "react";
import Button from "../ui/Button";
import { Link } from 'react-router-dom';

const faqs = [
    {
        q: "What services does Mindbuild provide?",
        a: "Brand identity, UI/UX, landing pages, web design, design systems, and performance-focused builds (depending on your stack).",
    },
    {
        q: "How long does it take to complete a project?",
        a: "Timelines depend on scope. Typical brand + landing is 2–4 weeks. Bigger sites are 4–8+ weeks.",
    },
    {
        q: "Do you work with startups or only established brands?",
        a: "Both. Startups love us because we move fast. Bigger brands love us because we stay consistent and clean.",
    },
    {
        q: "How much does it cost to work with Mindbuild?",
        a: "We quote per scope. If you want, we can also do monthly retainers for ongoing design + iterations.",
    },
    {
        q: "Can you redesign my existing website?",
        a: "Yes. We can modernize visuals, refactor UX, and improve conversion without nuking your brand.",
    },
];

export default function AboutFAQ() {
    const [active, setActive] = useState(1);

    return (
        <section className="relative overflow-hidden rounded-[24px] md:rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6 md:p-10">
            <div
                className="pointer-events-none absolute -top-32 left-[-160px] h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] md:h-[420px] md:w-[420px] rounded-full blur-3xl opacity-25"
                style={{
                    background:
                        "radial-gradient(circle at 40% 40%, rgba(120,140,255,0.55), transparent 60%)",
                }}
            />

            <div className="grid grid-cols-12 items-end gap-5 sm:gap-6 md:gap-8">
                {/* left */}
                <div className="col-span-12 md:col-span-6">
                    <div className="text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.22em] text-white/60">
                        FAQ
                    </div>

                    <h2 className="mt-2 text-[24px] leading-[1.08] tracking-[-0.02em] sm:text-[28px] md:text-[42px]">
                        FREQUENTLY ASKED{" "}
                        <span className="text-white/70 italic">QUESTIONS!</span>
                    </h2>

                    <div className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
                        {faqs.map((f, idx) => {
                            const isActive = idx === active;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => setActive(idx)}
                                    className={[
                                        "w-full text-left rounded-[18px] md:rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 transition flex items-center justify-between gap-3 sm:gap-4",
                                        isActive
                                            ? "border-white/20 bg-white text-black"
                                            : "border-white/10 bg-black/20 text-white/80 hover:bg-white/5",
                                    ].join(" ")}
                                >
                                    <span className="pr-2 text-[13px] leading-[1.35] sm:text-sm md:text-[15px]">
                                        {idx + 1}. {f.q}
                                    </span>
                                    <span className="shrink-0 text-[18px] sm:text-lg leading-none">
                                        {isActive ? "–" : "+"}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* right */}
                <div className="col-span-12 md:col-span-6">
                    <div className="rounded-[20px] md:rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6 md:p-8">
                        <div className="text-[11px] sm:text-[12px] tracking-[0.14em] sm:tracking-[0.18em] text-white/60">
                            Question Answer:
                        </div>

                        <p className="mt-3 text-[14px] leading-[1.7] sm:text-[15px] md:text-base text-white/80">
                            {faqs[active]?.a}
                        </p>
                        <Link to="/contact#faq">
                            <button className="mt-5 sm:mt-6 rounded-full bg-white/5 border border-white/12 px-5 py-2.5 sm:px-6 sm:py-3 text-[13px] sm:text-sm text-white/80 hover:bg-white/10 transition">
                                More About Us
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}