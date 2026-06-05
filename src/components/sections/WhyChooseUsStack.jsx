// import { useMemo, useRef, useState } from "react";
// import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
// import Container from "../ui/Container";

// // Simple inline icon (no lucide needed)
// function CubeIcon() {
//     return (
//         <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
//             <path
//                 d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"
//                 stroke="currentColor"
//                 strokeWidth="1.6"
//                 opacity="0.9"
//             />
//             <path
//                 d="M12 22V12"
//                 stroke="currentColor"
//                 strokeWidth="1.6"
//                 opacity="0.7"
//             />
//             <path
//                 d="M20 6.5l-8 5-8-5"
//                 stroke="currentColor"
//                 strokeWidth="1.6"
//                 opacity="0.7"
//             />
//         </svg>
//     );
// }

// export default function WhyChooseUsStack() {
//     const steps = useMemo(
//         () => [
//             {
//                 step: "Step 1",
//                 title: "Discovery",
//                 desc: "We align on goals, scope, timelines, and your brand vibe — so execution is fast and clear.",
//                 chips: ["Strategy", "Research"],
//                 glow: "radial-gradient(520px 260px at 78% 88%, rgba(80,120,255,0.55), transparent 60%)",
//             },
//             {
//                 step: "Step 2",
//                 title: "Design + Build",
//                 desc: "We design the system, then build it cleanly with scalable components — no messy hacks.",
//                 chips: ["UI System", "Development"],
//                 glow: "radial-gradient(520px 260px at 78% 88%, rgba(160,70,255,0.45), transparent 60%)",
//             },
//             {
//                 step: "Step 3",
//                 title: "Handoff",
//                 desc: "After design and development are complete, we deliver assets, documentation, and support — so you can launch smoothly.",
//                 chips: ["Ongoing Support", "Documentation"],
//                 glow: "radial-gradient(520px 260px at 78% 88%, rgba(80,120,255,0.55), transparent 60%)",
//             },
//         ],
//         []
//     );

//     const [active, setActive] = useState(2); // default like your screenshot (Step 3)
//     const cardRef = useRef(null);

//     // Mouse tilt
//     const mx = useMotionValue(0);
//     const my = useMotionValue(0);

//     const mxSpring = useSpring(mx, { stiffness: 220, damping: 22 });
//     const mySpring = useSpring(my, { stiffness: 220, damping: 22 });

//     const rotateY = useTransform(mxSpring, [-0.5, 0.5], [-10, 10]);
//     const rotateX = useTransform(mySpring, [-0.5, 0.5], [10, -10]);

//     function onMove(e) {
//         const el = cardRef.current;
//         if (!el) return;

//         const r = el.getBoundingClientRect();
//         const px = (e.clientX - r.left) / r.width - 0.5;
//         const py = (e.clientY - r.top) / r.height - 0.5;

//         mx.set(px);
//         my.set(py);
//     }

//     function onLeave() {
//         mx.set(0);
//         my.set(0);
//     }

//     const s = steps[active];

//     return (
//         <section className="relative py-20">
//             <Container>
//                 {/* Top heading (you can rename) */}
//                 <div className="mb-10 text-center">
//                     <div className="text-[11px] tracking-[0.28em] text-white/60 uppercase">
//                         Why Choose Us
//                     </div>
//                     <h2 className="mt-3 text-[34px] md:text-[44px] leading-[1.05] tracking-[-0.02em]">
//                         A clean process for{" "}
//                         <span className="italic font-light text-white/80">real delivery</span>
//                     </h2>
//                 </div>

//                 {/* Card stack area */}
//                 <div className="relative mx-auto max-w-4xl">
//                     {/* Back cards (stack) */}
//                     <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//                         <div
//                             className="h-[320px] w-full max-w-[820px] rounded-3xl border border-white/10 bg-white/[0.03]"
//                             style={{
//                                 transform: "translateY(18px) rotate(-1.5deg) scale(0.98)",
//                                 filter: "blur(0px)",
//                                 opacity: 0.45,
//                             }}
//                         />
//                     </div>
//                     <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//                         <div
//                             className="h-[320px] w-full max-w-[820px] rounded-3xl border border-white/10 bg-white/[0.04]"
//                             style={{
//                                 transform: "translateY(10px) rotate(1deg) scale(0.99)",
//                                 opacity: 0.6,
//                             }}
//                         />
//                     </div>

//                     {/* Main interactive card */}
//                     <motion.div
//                         ref={cardRef}
//                         onMouseMove={onMove}
//                         onMouseLeave={onLeave}
//                         style={{
//                             rotateX,
//                             rotateY,
//                             transformStyle: "preserve-3d",
//                         }}
//                         className="relative mx-auto h-[320px] w-full max-w-[820px] rounded-3xl border border-white/12 bg-white/[0.06] shadow-[0_40px_120px_rgba(0,0,0,0.65)] overflow-hidden"
//                         whileHover={{ scale: 1.01 }}
//                         transition={{ type: "spring", stiffness: 240, damping: 18 }}
//                     >
//                         {/* Glass blur layer */}
//                         <div
//                             className="absolute inset-0"
//                             style={{
//                                 backdropFilter: "blur(22px)",
//                                 WebkitBackdropFilter: "blur(22px)",
//                             }}
//                         />

//                         {/* Glow like video (bottom right) */}
//                         <div className="absolute inset-0" style={{ background: s.glow }} />
//                         <div
//                             className="absolute inset-0"
//                             style={{
//                                 background:
//                                     "radial-gradient(900px 500px at 40% 10%, rgba(255,255,255,0.06), transparent 60%), rgba(0,0,0,0.25)",
//                             }}
//                         />

//                         {/* Content */}
//                         <div className="relative z-10 h-full p-8 md:p-10">
//                             <div className="flex items-start justify-between">
//                                 <div className="flex items-center gap-3 text-white/85">
//                                     <CubeIcon />
//                                 </div>

//                                 <div className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[12px] tracking-[0.08em] text-white/80">
//                                     {s.step}
//                                 </div>
//                             </div>

//                             <h3 className="mt-7 text-[38px] md:text-[44px] leading-[1.05] tracking-[-0.02em] text-white/90">
//                                 {s.title}
//                             </h3>

//                             <p className="mt-5 max-w-[62ch] text-[14px] md:text-[15px] leading-[1.75] text-white/55">
//                                 {s.desc}
//                             </p>

//                             <div className="mt-8 flex flex-wrap gap-3">
//                                 {s.chips.map((c) => (
//                                     <button
//                                         key={c}
//                                         className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-[12px] text-white/75 hover:text-white hover:bg-white/[0.09] transition"
//                                         type="button"
//                                     >
//                                         {c}
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Subtle highlight edge */}
//                         <div
//                             className="pointer-events-none absolute inset-0 opacity-60"
//                             style={{
//                                 background:
//                                     "linear-gradient(180deg, rgba(255,255,255,0.10), transparent 22%, transparent 70%, rgba(255,255,255,0.06))",
//                             }}
//                         />
//                     </motion.div>

//                     {/* Step switch (optional) */}
//                     <div className="mt-8 flex justify-center gap-2">
//                         {steps.map((x, i) => (
//                             <button
//                                 key={x.step}
//                                 onClick={() => setActive(i)}
//                                 className={`h-2.5 w-2.5 rounded-full transition ${i === active ? "bg-white/80" : "bg-white/20 hover:bg-white/40"
//                                     }`}
//                                 aria-label={`Show ${x.step}`}
//                                 type="button"
//                             />
//                         ))}
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     );
// }





























import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";

// optional: use your own background image later
// import lightImg from "../../assets/images/light.png";

function Icon({ type = 1 }) {
    // simple inline icons (no extra libs)
    if (type === 2) {
        return (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 12h16" stroke="currentColor" strokeWidth="1.6" opacity="0.8" />
                <path d="M12 4v16" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
            </svg>
        );
    }
    if (type === 3) {
        return (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                    d="M21 8v8a2 2 0 0 1-1.1 1.8l-7 3.5a2 2 0 0 1-1.8 0l-7-3.5A2 2 0 0 1 3 16V8a2 2 0 0 1 1.1-1.8l7-3.5a2 2 0 0 1 1.8 0l7 3.5A2 2 0 0 1 21 8Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    opacity="0.85"
                />
            </svg>
        );
    }
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
                d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"
                stroke="currentColor"
                strokeWidth="1.6"
                opacity="0.9"
            />
            <path d="M12 22V12" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
            <path d="M20 6.5l-8 5-8-5" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
        </svg>
    );
}

function Tag({ children }) {
    return (
        <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12px] text-white/70">
            {children}
        </div>
    );
}

function ProcessCard({
    card,
    idx,
    activeIdx,
    setActiveIdx,
    onLeaveArea,
}) {
    const isActive = activeIdx === idx;

    // base positions like the Framer section (overlap + slight rotation)
    const base = [
        { x: -180, y: 0, rotate: -4, scale: 1 },
        { x: 0, y: 0, rotate: 4, scale: 1 },
        { x: 180, y: 0, rotate: -4, scale: 1 },
    ][idx];

    // when one is active, bring it front and calm rotation
    const active = { x: 0, y: -6, rotate: 0, scale: 1.02 };

    // when some other card is active, push non-active slightly away
    const pushed = [
        { x: -210, y: 10, rotate: -6, scale: 0.98 },
        { x: 0, y: 16, rotate: 6, scale: 0.98 },
        { x: 210, y: 10, rotate: -6, scale: 0.98 },
    ][idx];

    const target =
        activeIdx === null ? base : isActive ? active : pushed;

    return (
        <motion.div
            className="absolute left-1/2 top-0 w-full max-w-[420px]"
            style={{ translateX: "-50%" }}
            initial={false}
            animate={target}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={onLeaveArea}
        >
            <motion.div
                className="relative rounded-[14px] border border-white/10 overflow-hidden"
                style={{
                    backgroundColor: "rgba(255,255,255,0.01)",
                    boxShadow: "0px 40px 120px rgba(0,0,0,0.65)",
                }}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
            >
                {/* layers like inspect (Linear + Radial + BG + Color glow) */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 47%, rgba(255,255,255,0.04) 100%)",
                    }}
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0) 0%, rgba(86,152,255,0.06) 0%, rgba(86,152,255,0) 100%)",
                    }}
                />
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundColor: "rgb(2,3,8)",
                    }}
                />
                <div
                    className="absolute inset-0 opacity-[0.82]"
                    style={{
                        background:
                            "radial-gradient(53% 80% at 50% 110%, rgb(179, 219, 255) 0%, rgba(86, 152, 255, 0.82) 15%, rgba(47, 110, 255, 0.48) 51%, rgba(0, 0, 0, 0) 100%)",
                    }}
                />

                {/* content */}
                <div className="relative z-10 p-6">
                    <div className="flex items-start justify-between">
                        <div className="text-white/85">
                            <Icon type={idx + 1} />
                        </div>

                        <div className="rounded-full bg-black/0 px-3 py-1 text-[12px] text-white/80"
                            style={{ boxShadow: "inset 0 0 1px rgba(255,255,255,0.32)" }}>
                            {card.step}
                        </div>
                    </div>

                    <h4
                        className="mt-4 text-[22px] md:text-[24px] font-semibold"
                        style={{
                            backgroundImage:
                                "linear-gradient(0deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.96) 100%)",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        {card.title}
                    </h4>

                    <div
                        className="mt-4 h-[1px] w-full"
                        style={{
                            background:
                                "linear-gradient(270deg, rgba(255,255,255,0) 0.2%, rgba(255,255,255,0.1) 45.39%, rgba(255,255,255,0.1) 53.54%, rgba(255,255,255,0) 100%)",
                        }}
                    />

                    <p className="mt-4 text-[13px] leading-[1.7] text-white/60">
                        {card.desc}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {card.tags.map((t) => (
                            <Tag key={t}>{t}</Tag>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function WhyChooseUsStack() {
    const cards = useMemo(
        () => [
            {
                step: "Step 1",
                title: "Kickoff",
                desc:
                    "The first step is all about alignment. We take time to understand your business, audience, and needs — setting the foundation through dialogue, discovery, and strategic insights.",
                tags: ["Comprehensive Consultation", "Project Roadmap"],
            },
            {
                step: "Step 2",
                title: "Execution",
                desc:
                    "With a clear plan in place, we move into building. This is where concepts become designs, and ideas evolve into visuals — all through close teamwork and high design precision.",
                tags: ["Seamless Integration", "Real Time Collaboration"],
            },
            {
                step: "Step 3",
                title: "Handoff",
                desc:
                    "After design and no-code development are complete, we deliver assets, documentation, and live prototypes — ensuring you’re ready to launch smoothly, with full clarity.",
                tags: ["Ongoing Support", "Documentation"],
            },
        ],
        []
    );

    const [activeIdx, setActiveIdx] = useState(null);

    return (
        <section className="relative py-20 overflow-hidden">
            {/* bg light image feel (optional) */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.55]">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(900px 520px at 50% 20%, rgba(90,140,255,0.25), transparent 60%), radial-gradient(1000px 700px at 20% 70%, rgba(160,70,255,0.16), transparent 60%), rgba(0,0,0,0.2)",
                    }}
                />
            </div>

            <Container>
                {/* heading like inspect */}
                <div className="mb-10 text-center">
                    <div className="text-[12px] tracking-[0.12em] text-white/60">
                        How we work?
                    </div>
                    <h2 className="mt-3 text-[34px] md:text-[44px] leading-[1.05]">
                        <span
                            style={{
                                backgroundImage:
                                    "linear-gradient(0deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.96) 100%)",
                                WebkitBackgroundClip: "text",
                                backgroundClip: "text",
                                color: "transparent",
                            }}
                        >
                            We Simplify The Journey From Design To Launch.
                        </span>
                    </h2>
                </div>

                {/* cards area */}
                <div
                    className="relative mx-auto"
                    style={{ height: 280, maxWidth: 980 }}
                    onMouseLeave={() => setActiveIdx(null)}
                >
                    {/* order / zIndex */}
                    {cards.map((card, idx) => (
                        <div
                            key={card.step}
                            className="absolute inset-0"
                            style={{
                                zIndex:
                                    activeIdx === null ? idx : activeIdx === idx ? 50 : 10,
                            }}
                        >
                            <ProcessCard
                                card={card}
                                idx={idx}
                                activeIdx={activeIdx}
                                setActiveIdx={setActiveIdx}
                                onLeaveArea={() => setActiveIdx(null)}
                            />
                        </div>
                    ))}
                </div>

                {/* mobile fallback (stack vertically) */}
                <div className="mt-10 grid gap-6 md:hidden">
                    {cards.map((c) => (
                        <div
                            key={c.step}
                            className="rounded-[14px] border border-white/10 bg-white/[0.02] p-6"
                        >
                            <div className="flex items-center justify-between">
                                <div className="text-white/85">
                                    <Icon />
                                </div>
                                <div className="rounded-full px-3 py-1 text-[12px] text-white/80"
                                    style={{ boxShadow: "inset 0 0 1px rgba(255,255,255,0.32)" }}>
                                    {c.step}
                                </div>
                            </div>
                            <div className="mt-4 text-[22px] font-semibold text-white/90">
                                {c.title}
                            </div>
                            <p className="mt-3 text-[13px] leading-[1.7] text-white/60">
                                {c.desc}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {c.tags.map((t) => (
                                    <Tag key={t}>{t}</Tag>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

