import React, { useMemo } from "react";
import Button from "../ui/Button";

// ===== logos (SimpleIcons CDN) =====
const integrations = [
    // Row 1
    { name: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs/ffffff" },
    { name: "React", src: "https://cdn.simpleicons.org/react/61dafb" },
    { name: "Tailwind", src: "https://cdn.simpleicons.org/tailwindcss/38bdf8" },
    { name: "Framer", src: "https://cdn.simpleicons.org/framer/ffffff" },
    { name: "Vite", src: "https://cdn.simpleicons.org/vite/ffd62e" },
    { name: "Node", src: "https://cdn.simpleicons.org/nodedotjs/5fa04e" },
    { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb/47a248" },
    { name: "Firebase", src: "https://cdn.simpleicons.org/firebase/ffcc32" },
    { name: "GitHub", src: "https://cdn.simpleicons.org/github/ffffff" },

    // Row 2
    { name: "Figma", src: "https://cdn.simpleicons.org/figma/ffffff" },
    { name: "Notion", src: "https://cdn.simpleicons.org/notion/ffffff" },
    { name: "Jira", src: "https://cdn.simpleicons.org/jirasoftware/2684ff" },
    { name: "Postman", src: "https://cdn.simpleicons.org/postman/ff6c37" },
    { name: "HubSpot", src: "https://cdn.simpleicons.org/hubspot/ff7a59" },
    { name: "Zapier", src: "https://cdn.simpleicons.org/zapier/ff4a00" },
    { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript/3178c6" },
    { name: "WhatsApp", src: "https://cdn.simpleicons.org/whatsapp/25d366" },
    { name: "Google", src: "https://cdn.simpleicons.org/google/ffffff" },
];

const capabilities = [
    "Next.js 15",
    "React Architecture",
    "Tailwind UI System",
    "Framer Motion",
    "Performance",
    "SEO + Core Web Vitals",
    "API Integration",
    "Scalable Components",
    "Responsive Design",
    "Custom Animations",
];

function Tile({ item, faded = false }) {
    return (
        <div
            className={[
                "group relative flex items-center justify-center",
                "h-[72px] w-[72px] sm:h-[80px] sm:w-[80px]",
                "rounded-[20px] sm:rounded-2xl border border-white/10 bg-white/[0.04]",
                "shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md",
                "transition will-change-transform hover:-translate-y-1 hover:bg-white/[0.06]",
                faded ? "opacity-35" : "opacity-100",
            ].join(" ")}
            title={item.name}
        >
            <img
                className="h-[24px] w-[24px] sm:h-[26px] sm:w-[26px] opacity-90 group-hover:opacity-100 transition"
                src={item.src}
                alt={item.name}
                draggable={false}
                loading="lazy"
            />

            <div className="pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-2xl opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(300px_150px_at_50%_120%,rgba(168,85,247,0.18),transparent_65%)]" />
        </div>
    );
}

function ProcessCard({ step, title, desc, tags }) {
    return (
        <div
            className={[
                "relative overflow-hidden rounded-2xl",
                "border border-white/10 bg-white/[0.04]",
                "shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl",
                "transition will-change-transform hover:-translate-y-1 hover:bg-white/[0.06]",
            ].join(" ")}
        >
            <div className="pointer-events-none absolute inset-0 opacity-70 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_45%,rgba(255,255,255,0.03))]" />
            <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(500px_240px_at_85%_95%,rgba(59,130,246,0.20),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(520px_260px_at_40%_10%,rgba(168,85,247,0.18),transparent_65%)]" />

            <div className="relative p-7">
                <div className="flex items-start justify-between gap-4">
                    <div className="text-[12px] tracking-[0.22em] uppercase text-white/55">
                        {step}
                    </div>

                    <div className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[12px] tracking-[0.08em] text-white/70">
                        Mindbuild
                    </div>
                </div>

                <h3 className="mt-6 text-[26px] md:text-[30px] leading-[1.05] tracking-[-0.02em] text-white/90">
                    {title}
                </h3>

                <div className="mt-4 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)]" />

                <p className="mt-4 text-[14px] leading-[1.75] text-white/55">
                    {desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] text-white/70"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function IntegrationsCapabilitiesProcess() {
    const top = useMemo(() => integrations.slice(0, 9), []);
    const bottom = useMemo(() => integrations.slice(9), []);

    return (
        <section className="relative overflow-hidden py-20 md:py-32">
            <div className="mx-auto max-w-[1220px] px-4 sm:px-6 relative z-10">
                {/* ===== Heading ===== */}
                <div className="flex flex-col items-center text-center">
                    <p className="text-xs tracking-[0.25em] uppercase text-white/60">
                        [ OUR TECH + INTEGRATIONS ]
                    </p>

                    <h2 className="mt-5 text-white text-4xl md:text-6xl leading-[1.02] font-[500] tracking-[-0.02em]">
                        Built to ship fast. <br />
                        <span className="text-white/55 italic font-light">Ready to scale.</span>
                    </h2>
                </div>

                {/* ===== Integrations grid ===== */}
                <div className="relative mt-14 md:mt-16">
                    {/* background extras */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="juno-int-haze-top" />
                        <div className="juno-int-orb" />
                        <div className="juno-int-orbGlow" />
                    </div>

                    {/* TOP ROW */}
                    <div className="flex justify-center">
                        <div className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:justify-center max-w-[980px]">
                            {top.map((a, idx) => (
                                <Tile
                                    key={a.name}
                                    item={a}
                                    faded={idx === 0 || idx === top.length - 1}
                                />
                            ))}
                        </div>
                    </div>

                    {/* BOTTOM ROW */}
                    <div className="mt-4 sm:mt-6 flex justify-center">
                        <div className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:justify-center max-w-[980px]">
                            {bottom.map((a, idx) => (
                                <Tile
                                    key={a.name}
                                    item={a}
                                    faded={idx === 0 || idx === bottom.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* ===== Capabilities text ===== */}
                <div className="relative mt-14 sm:mt-16">
                    <div className="flex flex-col items-center text-center">
                        <p className="mt-5 max-w-2xl text-white/55 text-[14px] md:text-[15px] leading-[1.8]">
                            We don’t just make websites. We build clean systems — design, code, performance,
                            and integrations — so your startup looks premium and runs like a machine.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

































// new code - new design only fix design


// import React from "react";

// const integrations = [
//     { name: "Framer", src: "https://cdn.simpleicons.org/framer/111111" },
//     { name: "OpenAI", src: "https://cdn.simpleicons.org/openai/111111" },
//     { name: "Loop", src: "https://cdn.simpleicons.org/webflow/7c3aed" }, // placeholder-ish visual
//     { name: "Stripe", src: "https://cdn.simpleicons.org/stripe/635bff" },
//     { name: "Zapier", src: "https://cdn.simpleicons.org/zapier/f97316" },
//     { name: "HubSpot", src: "https://cdn.simpleicons.org/hubspot/f97316" },
//     { name: "Dribbble", src: "https://cdn.simpleicons.org/dribbble/ea4c89" },
//     { name: "Slack", src: "https://cdn.simpleicons.org/slack" },
//     { name: "Notion", src: "https://cdn.simpleicons.org/notion/111111" },
//     { name: "Figma", src: "https://cdn.simpleicons.org/figma" },
// ];

// export default function IntegrationsAnimatedArch() {
//     const radius = 520;
//     const startAngle = -118;
//     const endAngle = -62;

//     return (
//         <section className="relative w-full overflow-hidden bg-[#090b14] py-24 md:py-28">
//             <style>
//                 {`
//           @keyframes slowSpin {
//             from { transform: rotate(0deg); }
//             to { transform: rotate(360deg); }
//           }

//           @keyframes counterSpin {
//             from { transform: rotate(0deg); }
//             to { transform: rotate(-360deg); }
//           }

//           @keyframes pulseGlow {
//             0%, 100% { opacity: 0.55; }
//             50% { opacity: 0.9; }
//           }
//         `}
//             </style>

//             {/* background */}
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(110,88,255,0.12),transparent_30%),radial-gradient(circle_at_50%_55%,rgba(116,64,255,0.08),transparent_38%)]" />
//             <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.015),transparent_30%,transparent_70%,rgba(255,255,255,0.02))]" />

//             <div className="relative mx-auto flex min-h-[650px] max-w-[1400px] items-center justify-center px-6">
//                 {/* arc/rings wrapper */}
//                 <div className="pointer-events-none absolute inset-0 flex items-start justify-center">
//                     <div className="relative h-[760px] w-[1280px]">
//                         {/* outer arc glow */}
//                         <div
//                             className="absolute left-1/2 top-[40px] h-[1040px] w-[1040px] -translate-x-1/2 rounded-full border border-white/5"
//                             style={{
//                                 clipPath: "inset(0 0 50% 0)",
//                                 boxShadow: "0 0 120px rgba(122,92,255,0.10)",
//                             }}
//                         />

//                         {/* ring 1 */}
//                         <div
//                             className="absolute left-1/2 top-[120px] h-[860px] w-[860px] -translate-x-1/2 rounded-full border border-white/[0.06]"
//                             style={{ clipPath: "inset(0 0 50% 0)" }}
//                         />
//                         {/* ring 2 */}
//                         <div
//                             className="absolute left-1/2 top-[185px] h-[730px] w-[730px] -translate-x-1/2 rounded-full border border-white/[0.05]"
//                             style={{ clipPath: "inset(0 0 50% 0)" }}
//                         />
//                         {/* ring 3 */}
//                         <div
//                             className="absolute left-1/2 top-[250px] h-[600px] w-[600px] -translate-x-1/2 rounded-full border border-white/[0.045]"
//                             style={{ clipPath: "inset(0 0 50% 0)" }}
//                         />
//                         {/* ring 4 */}
//                         <div
//                             className="absolute left-1/2 top-[315px] h-[470px] w-[470px] -translate-x-1/2 rounded-full border border-white/[0.04]"
//                             style={{ clipPath: "inset(0 0 50% 0)" }}
//                         />

//                         {/* rotating icons on top arc */}
//                         <div
//                             className="absolute left-1/2 top-[560px] h-0 w-0"
//                             style={{ animation: "slowSpin 42s linear infinite" }}
//                         >
//                             {integrations.map((item, idx) => {
//                                 const angle =
//                                     startAngle +
//                                     (idx * (endAngle - startAngle)) / (integrations.length - 1);

//                                 return (
//                                     <div
//                                         key={item.name}
//                                         className="absolute left-0 top-0"
//                                         style={{
//                                             transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(${-angle}deg)`,
//                                         }}
//                                     >
//                                         <div
//                                             className="flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
//                                             style={{ animation: "counterSpin 42s linear infinite" }}
//                                             title={item.name}
//                                         >
//                                             <img
//                                                 src={item.src}
//                                                 alt={item.name}
//                                                 className="h-8 w-8 object-contain"
//                                                 draggable={false}
//                                                 loading="lazy"
//                                             />
//                                         </div>
//                                     </div>
//                                 );
//                             })}
//                         </div>

//                         {/* left floating purple glass */}
//                         <div
//                             className="absolute left-[190px] top-[120px] h-[255px] w-[150px] rounded-[34px] border border-white/10"
//                             style={{
//                                 transform: "rotate(-34deg)",
//                                 background:
//                                     "linear-gradient(180deg, rgba(170,142,255,0.70) 0%, rgba(128,101,236,0.48) 55%, rgba(122,92,255,0.35) 100%)",
//                                 boxShadow:
//                                     "0 20px 60px rgba(123,92,255,0.18), inset 0 1px 0 rgba(255,255,255,0.10)",
//                                 backdropFilter: "blur(18px)",
//                                 WebkitBackdropFilter: "blur(18px)",
//                             }}
//                         >
//                             <div className="absolute inset-0 rounded-[34px] bg-[linear-gradient(145deg,rgba(255,255,255,0.18),transparent_45%,rgba(255,255,255,0.06))]" />
//                         </div>

//                         {/* right floating purple glass */}
//                         <div
//                             className="absolute right-[190px] top-[120px] h-[255px] w-[150px] rounded-[34px] border border-white/10"
//                             style={{
//                                 transform: "rotate(34deg)",
//                                 background:
//                                     "linear-gradient(180deg, rgba(170,142,255,0.70) 0%, rgba(128,101,236,0.48) 55%, rgba(122,92,255,0.35) 100%)",
//                                 boxShadow:
//                                     "0 20px 60px rgba(123,92,255,0.18), inset 0 1px 0 rgba(255,255,255,0.10)",
//                                 backdropFilter: "blur(18px)",
//                                 WebkitBackdropFilter: "blur(18px)",
//                             }}
//                         >
//                             <div className="absolute inset-0 rounded-[34px] bg-[linear-gradient(145deg,rgba(255,255,255,0.18),transparent_45%,rgba(255,255,255,0.06))]" />
//                         </div>

//                         {/* soft orb behind text */}
//                         <div
//                             className="absolute left-1/2 top-[305px] h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,92,255,0.16),rgba(122,92,255,0.04)_45%,transparent_70%)]"
//                             style={{ animation: "pulseGlow 5s ease-in-out infinite" }}
//                         />
//                     </div>
//                 </div>

//                 {/* content */}
//                 <div className="relative z-20 mt-28 flex max-w-[760px] flex-col items-center text-center">
//                     <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/8 px-4 py-2 backdrop-blur-md">
//                         <svg
//                             className="h-4 w-4 text-cyan-300"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                         >
//                             <path
//                                 d="M20 16.5V7.5A2.5 2.5 0 0 0 17.5 5h-11A2.5 2.5 0 0 0 4 7.5v9A2.5 2.5 0 0 0 6.5 19h11a2.5 2.5 0 0 0 2.5-2.5Z"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                             />
//                             <path
//                                 d="M8 12h8M12 8v8"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                             />
//                         </svg>
//                         <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
//                             Integrations
//                         </span>
//                     </div>

//                     <h2 className="max-w-[820px] text-4xl font-medium tracking-[-0.04em] text-white md:text-6xl md:leading-[0.95]">
//                         Integrate with Ease, Amplify
//                         <br />
//                         Performance
//                     </h2>

//                     <p className="mt-7 max-w-[640px] text-base leading-8 text-white/45 md:text-[17px]">
//                         Harness the power of integrations to take your performance to new
//                         heights.
//                     </p>

//                     <button className="mt-8 rounded-xl border border-white/10 bg-white/8 px-7 py-3 text-sm font-medium text-white/90 shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-md transition duration-300 hover:border-white/15 hover:bg-white/12 hover:text-white">
//                         See All Integrations
//                     </button>
//                 </div>
//             </div>
//         </section>
//     );
// }
