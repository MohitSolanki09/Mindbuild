// import React from "react";

// const services = [
//     {
//         title: "UI / UX Design",
//         desc: "We craft intuitive interfaces and thoughtful user journeys that feel smooth, modern, and conversion-focused.",
//         icon: "design",
//         rotate: "-rotate-[4deg]",
//         col: "left",
//     },
//     {
//         title: "Website Development",
//         desc: "Fast, responsive, and scalable websites built with clean code and strong performance from the ground up.",
//         icon: "dev",
//         rotate: "rotate-[4deg]",
//         col: "right",
//     },
//     {
//         title: "Brand Strategy",
//         desc: "We shape brand direction, positioning, and visual consistency so your business stands out with clarity.",
//         icon: "strategy",
//         rotate: "rotate-[4deg]",
//         col: "left",
//     },
//     {
//         title: "Growth Optimization",
//         desc: "From SEO basics to conversion improvements, we refine your digital presence to support real business growth.",
//         icon: "growth",
//         rotate: "-rotate-[4deg]",
//         col: "right",
//     },
//     {
//         title: "Landing Pages",
//         desc: "Conversion-focused landing pages built for campaigns, lead generation, launches, and stronger click-to-action performance.",
//         icon: "landing",
//         rotate: "-rotate-[3deg]",
//         col: "left",
//     },
//     {
//         title: "Web Applications",
//         desc: "Custom dashboards, admin panels, internal tools, and scalable web apps tailored to real business workflows.",
//         icon: "app",
//         rotate: "rotate-[3deg]",
//         col: "right",
//     },
//     {
//         title: "E-commerce Development",
//         desc: "Online stores, checkout flows, product experience, and conversion improvements built for modern digital commerce.",
//         icon: "commerce",
//         rotate: "rotate-[4deg]",
//         col: "left",
//     },
//     {
//         title: "API Integration",
//         desc: "We connect third-party tools, payment gateways, CRMs, CMS platforms, and backend systems into one smooth workflow.",
//         icon: "api",
//         rotate: "-rotate-[4deg]",
//         col: "right",
//     },
//     {
//         title: "SEO & Technical Audit",
//         desc: "On-page SEO, technical cleanup, structure improvements, and performance tuning to improve search visibility.",
//         icon: "seo",
//         rotate: "-rotate-[3deg]",
//         col: "left",
//     },
//     {
//         title: "Website Maintenance",
//         desc: "Ongoing updates, fixes, monitoring, content changes, and technical support to keep your digital presence healthy.",
//         icon: "support",
//         rotate: "rotate-[3deg]",
//         col: "right",
//     },
//     {
//         title: "CMS Development",
//         desc: "Flexible content systems that make it easier for your team to manage pages, blogs, case studies, and updates.",
//         icon: "cms",
//         rotate: "rotate-[4deg]",
//         col: "left",
//     },
//     {
//         title: "Analytics & Tracking Setup",
//         desc: "We implement tracking, event monitoring, analytics, and reporting systems so decisions can be made with real data.",
//         icon: "analytics",
//         rotate: "-rotate-[4deg]",
//         col: "right",
//     },
// ];

// function IconCircle({ type }) {
//     return (
//         <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
//             {type === "design" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <circle cx="12" cy="12" r="7" />
//                     <path d="M12 8v4l3 2" />
//                     <path d="M16.5 7.5 18 6" />
//                 </svg>
//             )}

//             {type === "dev" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <rect x="4" y="4" width="16" height="16" rx="3" />
//                     <path d="M9 10 7 12l2 2" />
//                     <path d="M15 10l2 2-2 2" />
//                     <path d="M10 17h4" />
//                 </svg>
//             )}

//             {type === "strategy" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <circle cx="8" cy="8" r="2.2" />
//                     <path d="M10.2 9.2 15 12" />
//                     <path d="M15 12l-2 3" />
//                     <path d="M15 12h4" />
//                     <path d="M17.5 7.5c1.2 1.2 1.8 2.7 1.8 4.5" />
//                 </svg>
//             )}

//             {type === "growth" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <path d="M6 16V11" />
//                     <path d="M10 16V8" />
//                     <path d="M14 16v-4" />
//                     <path d="M18 16V6" />
//                     <path d="M7 7c2 0 3.5-.3 5-1.5 1.2-1 2.6-1.5 5-1.5" />
//                 </svg>
//             )}

//             {type === "landing" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <rect x="3" y="4" width="18" height="16" rx="2" />
//                     <path d="M6 8h12M6 12h7M6 16h5" />
//                 </svg>
//             )}

//             {type === "app" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <rect x="4" y="4" width="16" height="16" rx="3" />
//                     <path d="M8 8h8M8 12h3M8 16h5" />
//                 </svg>
//             )}

//             {type === "commerce" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <circle cx="9" cy="19" r="1.5" />
//                     <circle cx="17" cy="19" r="1.5" />
//                     <path d="M4 5h2l2 9h10l2-7H7" />
//                 </svg>
//             )}

//             {type === "api" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <rect x="4" y="6" width="6" height="6" rx="1.5" />
//                     <rect x="14" y="6" width="6" height="6" rx="1.5" />
//                     <rect x="9" y="14" width="6" height="6" rx="1.5" />
//                     <path d="M10 9h4M12 12v2" />
//                 </svg>
//             )}

//             {type === "seo" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <circle cx="11" cy="11" r="6" />
//                     <path d="m20 20-4.2-4.2" />
//                     <path d="M8 11h6M11 8v6" />
//                 </svg>
//             )}

//             {type === "support" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <path d="M12 3a7 7 0 0 0-7 7v3a2 2 0 0 0 2 2h2v-5H7a5 5 0 1 1 10 0h-2v5h2a2 2 0 0 0 2-2v-3a7 7 0 0 0-7-7Z" />
//                 </svg>
//             )}

//             {type === "cms" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <rect x="4" y="5" width="16" height="14" rx="2" />
//                     <path d="M8 9h8M8 13h5M8 17h3" />
//                 </svg>
//             )}

//             {type === "analytics" && (
//                 <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
//                     <path d="M5 18V9" />
//                     <path d="M10 18V6" />
//                     <path d="M15 18v-4" />
//                     <path d="M20 18V8" />
//                     <path d="M3 18h18" />
//                 </svg>
//             )}
//         </div>
//     );
// }

// function ServiceCard({ item }) {
//     return (
//         <div
//             className={[
//                 "relative overflow-hidden rounded-[30px] border border-white/10",
//                 "bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]",
//                 "backdrop-blur-xl shadow-[0_30px_100px_rgba(0,0,0,0.30)]",
//                 "px-8 py-10 md:px-10 md:py-12 text-center",
//                 "transition duration-500 hover:-translate-y-1 hover:border-white/15",
//                 item.rotate,
//             ].join(" ")}
//         >
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_180px_at_50%_0%,rgba(168,85,247,0.10),transparent_60%)]" />
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_200px_at_80%_100%,rgba(59,130,246,0.08),transparent_60%)]" />

//             <div className="relative z-10">
//                 <IconCircle type={item.icon} />

//                 <h3 className="text-[28px] md:text-[34px] font-medium tracking-[-0.03em] text-white/95">
//                     {item.title}
//                 </h3>

//                 <p className="mx-auto mt-4 max-w-[420px] text-[16px] md:text-[17px] leading-[1.6] text-white/68">
//                     {item.desc}
//                 </p>
//             </div>
//         </div>
//     );
// }

// import { motion, useScroll, useTransform } from "framer-motion";

// function CenterLineDesign({ targetRef }) {

//     const { scrollYProgress } = useScroll({
//         target: targetRef,
//         offset: ["start center", "end center"],
//     });

//     const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

//     return (
//         <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[60px] -translate-x-1/2 lg:block">

//             {/* base rail */}
//             <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-white/10 rounded-full" />

//             {/* glow rail */}
//             <div className="absolute left-1/2 top-0 h-full w-[16px] -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.25),transparent_70%)] blur-xl opacity-60" />

//             {/* scroll progress line */}
//             <motion.div
//                 style={{ height }}
//                 className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full
//                 bg-gradient-to-b from-violet-400 via-sky-300 to-violet-400
//                 shadow-[0_0_18px_rgba(139,92,246,0.3)]"
//             />

//             {/* square markers */}
//             <span className="absolute left-1/2 top-[0%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/50 bg-violet-400/20 backdrop-blur-sm" />
//             <span className="absolute left-1/2 top-[25%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/50 bg-violet-400/20 backdrop-blur-sm" />

//             <span className="absolute left-1/2 top-[40%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/50 bg-violet-400/25" />

//             <span className="absolute left-1/2 top-[60%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/50 bg-violet-400/25" />

//             <span className="absolute left-1/2 top-[75%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/60 bg-violet-400/35 " />
//             <span className="absolute left-1/2 top-[92%] h-3 w-3 -translate-x-1/2 rotate-45 border border-violet-400/60 bg-violet-400/35 " />
//         </div>
//     );
// }


// export default function ServicesWeProvideSection() {
//     return (
//         <section className="relative overflow-hidden py-24 md:py-32">
//             {/* background glow */}
//             <div className="pointer-events-none absolute inset-0">
//                 <div
//                     className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle at center, rgba(59,130,246,0.12), rgba(168,85,247,0.10) 45%, transparent 75%)",
//                     }}
//                 />
//             </div>

//             <div className="relative mx-auto max-w-[1320px] px-6">
//                 {/* heading */}
//                 <div className="mb-16 text-center">
//                     <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
//                         Services We Provide
//                     </div>
//                     <h2 className="mt-4 text-[36px] md:text-[56px] leading-[1] tracking-[-0.04em] text-white">
//                         What We <span className="italic text-white/60">Deliver</span>
//                     </h2>
//                     <p className="mx-auto mt-5 max-w-[760px] text-[16px] md:text-[18px] leading-relaxed text-white/65">
//                         From design and development to strategy, optimization, content systems, support,
//                         and integrations — we build digital experiences that help brands launch stronger and grow faster.
//                     </p>
//                 </div>

//                 {/* stage */}
//                 <div className="relative">
//                     <CenterLineDesign />

//                     <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
//                         {services.map((item, i) => (
//                             <div
//                                 key={item.title}
//                                 className={item.col === "left" ? "lg:pr-8" : "lg:pl-8 lg:mt-8"}
//                             >
//                                 <ServiceCard item={item} />
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }





import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const services = [
    {
        title: "UI / UX Design",
        desc: "We craft intuitive interfaces and thoughtful user journeys that feel smooth, modern, and conversion-focused.",
        icon: "design",
        rotate: "-rotate-[4deg]",
        col: "left",
    },
    {
        title: "Website Development",
        desc: "Fast, responsive, and scalable websites built with clean code and strong performance from the ground up.",
        icon: "dev",
        rotate: "rotate-[4deg]",
        col: "right",
    },
    {
        title: "Brand Strategy",
        desc: "We shape brand direction, positioning, and visual consistency so your business stands out with clarity.",
        icon: "strategy",
        rotate: "rotate-[4deg]",
        col: "left",
    },
    {
        title: "Growth Optimization",
        desc: "From SEO basics to conversion improvements, we refine your digital presence to support real business growth.",
        icon: "growth",
        rotate: "-rotate-[4deg]",
        col: "right",
    },
    {
        title: "Landing Pages",
        desc: "Conversion-focused landing pages built for campaigns, lead generation, launches, and stronger click-to-action performance.",
        icon: "landing",
        rotate: "-rotate-[3deg]",
        col: "left",
    },
    {
        title: "Web Applications",
        desc: "Custom dashboards, admin panels, internal tools, and scalable web apps tailored to real business workflows.",
        icon: "app",
        rotate: "rotate-[3deg]",
        col: "right",
    },
    {
        title: "E-commerce Development",
        desc: "Online stores, checkout flows, product experience, and conversion improvements built for modern digital commerce.",
        icon: "commerce",
        rotate: "rotate-[4deg]",
        col: "left",
    },
    {
        title: "API Integration",
        desc: "We connect third-party tools, payment gateways, CRMs, CMS platforms, and backend systems into one smooth workflow.",
        icon: "api",
        rotate: "-rotate-[4deg]",
        col: "right",
    },
    {
        title: "SEO & Technical Audit",
        desc: "On-page SEO, technical cleanup, structure improvements, and performance tuning to improve search visibility.",
        icon: "seo",
        rotate: "-rotate-[3deg]",
        col: "left",
    },
    {
        title: "Website Maintenance",
        desc: "Ongoing updates, fixes, monitoring, content changes, and technical support to keep your digital presence healthy.",
        icon: "support",
        rotate: "rotate-[3deg]",
        col: "right",
    },
    {
        title: "CMS Development",
        desc: "Flexible content systems that make it easier for your team to manage pages, blogs, case studies, and updates.",
        icon: "cms",
        rotate: "rotate-[4deg]",
        col: "left",
    },
    {
        title: "Analytics & Tracking Setup",
        desc: "We implement tracking, event monitoring, analytics, and reporting systems so decisions can be made with real data.",
        icon: "analytics",
        rotate: "-rotate-[4deg]",
        col: "right",
    },
];

function IconCircle({ type }) {
    return (
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
            {type === "design" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="7" />
                    <path d="M12 8v4l3 2" />
                    <path d="M16.5 7.5 18 6" />
                </svg>
            )}

            {type === "dev" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path d="M9 10 7 12l2 2" />
                    <path d="M15 10l2 2-2 2" />
                    <path d="M10 17h4" />
                </svg>
            )}

            {type === "strategy" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="8" cy="8" r="2.2" />
                    <path d="M10.2 9.2 15 12" />
                    <path d="M15 12l-2 3" />
                    <path d="M15 12h4" />
                    <path d="M17.5 7.5c1.2 1.2 1.8 2.7 1.8 4.5" />
                </svg>
            )}

            {type === "growth" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M6 16V11" />
                    <path d="M10 16V8" />
                    <path d="M14 16v-4" />
                    <path d="M18 16V6" />
                    <path d="M7 7c2 0 3.5-.3 5-1.5 1.2-1 2.6-1.5 5-1.5" />
                </svg>
            )}

            {type === "landing" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M6 8h12M6 12h7M6 16h5" />
                </svg>
            )}

            {type === "app" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path d="M8 8h8M8 12h3M8 16h5" />
                </svg>
            )}

            {type === "commerce" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="9" cy="19" r="1.5" />
                    <circle cx="17" cy="19" r="1.5" />
                    <path d="M4 5h2l2 9h10l2-7H7" />
                </svg>
            )}

            {type === "api" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="6" width="6" height="6" rx="1.5" />
                    <rect x="14" y="6" width="6" height="6" rx="1.5" />
                    <rect x="9" y="14" width="6" height="6" rx="1.5" />
                    <path d="M10 9h4M12 12v2" />
                </svg>
            )}

            {type === "seo" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="11" cy="11" r="6" />
                    <path d="m20 20-4.2-4.2" />
                    <path d="M8 11h6M11 8v6" />
                </svg>
            )}

            {type === "support" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M12 3a7 7 0 0 0-7 7v3a2 2 0 0 0 2 2h2v-5H7a5 5 0 1 1 10 0h-2v5h2a2 2 0 0 0 2-2v-3a7 7 0 0 0-7-7Z" />
                </svg>
            )}

            {type === "cms" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="5" width="16" height="14" rx="2" />
                    <path d="M8 9h8M8 13h5M8 17h3" />
                </svg>
            )}

            {type === "analytics" && (
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/85" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M5 18V9" />
                    <path d="M10 18V6" />
                    <path d="M15 18v-4" />
                    <path d="M20 18V8" />
                    <path d="M3 18h18" />
                </svg>
            )}
        </div>
    );
}

function ServiceCard({ item }) {
    return (
        <div
            className={[
                "relative overflow-hidden rounded-[30px] border border-white/10",
                "bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]",
                "backdrop-blur-xl shadow-[0_30px_100px_rgba(0,0,0,0.30)]",
                "px-8 py-10 md:px-10 md:py-12 text-center",
                "transition duration-500 hover:-translate-y-1 hover:border-white/15",
                item.rotate,
            ].join(" ")}
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_180px_at_50%_0%,rgba(168,85,247,0.10),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_200px_at_80%_100%,rgba(59,130,246,0.08),transparent_60%)]" />

            <div className="relative z-10">
                <IconCircle type={item.icon} />

                <h3 className="text-[28px] md:text-[34px] font-medium tracking-[-0.03em] text-white/95">
                    {item.title}
                </h3>

                <p className="mx-auto mt-4 max-w-[420px] text-[16px] md:text-[17px] leading-[1.6] text-white/68">
                    {item.desc}
                </p>
            </div>
        </div>
    );
}

function SquareMarker({ position, scrollYProgress }) {
    const active = useTransform(
        scrollYProgress,
        [position / 100 - 0.05, position / 100],
        [0, 1]
    );

    const borderColor = useTransform(active, [0, 1], ["rgba(167, 139, 250, 0.2)", "rgba(167, 139, 250, 1)"]);
    const backgroundColor = useTransform(active, [0, 1], ["rgba(139, 92, 246, 0.05)", "rgba(139, 92, 246, 0.3)"]);
    const glow = useTransform(active, [0, 1], ["0px 0px 0px rgba(0,0,0,0)", "0px 0px 12px rgba(139, 92, 246, 0.6)"]);

    return (
        <motion.span
            style={{
                top: `${position}%`,
                borderColor,
                backgroundColor,
                boxShadow: glow
            }}
            className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-2 backdrop-blur-sm z-20 transition-colors duration-200"
        />
    );
}

function CenterLineDesign({ targetRef }) {
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start 70%", "end 30%"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const height = useTransform(smoothProgress, [0, 1], ["0%", "92%"]);
    const markers = [0, 25, 40, 60, 75, 92];

    return (
        <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[60px] -translate-x-1/2 lg:block">
            {/* base rail */}
            <div className="absolute left-1/2 top-0 h-[92%] w-[2px] -translate-x-1/2 bg-white/10 rounded-full" />

            {/* glow rail */}
            <div className="absolute left-1/2 top-0 h-full w-[16px] -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15),transparent_70%)] blur-xl opacity-50" />

            {/* scroll progress line */}
            <motion.div
                style={{ height }}
                className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full
                bg-gradient-to-b from-violet-400 via-sky-300 to-violet-500
                shadow-[0_0_20px_rgba(139,92,246,0.5)] z-10"
            />

            {/* square markers */}
            {markers.map((pos) => (
                <SquareMarker
                    key={pos}
                    position={pos}
                    scrollYProgress={smoothProgress}
                />
            ))}
        </div>
    );
}

export default function ServicesWeProvideSection() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="relative overflow-hidden py-24 md:py-32">
            {/* background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] opacity-35"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(59,130,246,0.12), rgba(168,85,247,0.10) 45%, transparent 75%)",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-[1320px] px-6">
                {/* heading */}
                <div className="mb-16 text-center">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                        Services We Provide
                    </div>
                    <h2 className="mt-4 text-[36px] md:text-[56px] leading-[1] tracking-[-0.04em] text-white">
                        What We <span className="italic text-white/60">Deliver</span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-[760px] text-[16px] md:text-[18px] leading-relaxed text-white/65">
                        From design and development to strategy, optimization, content systems, support,
                        and integrations — we build digital experiences that help brands launch stronger and grow faster.
                    </p>
                </div>

                {/* stage */}
                <div className="relative">
                    <CenterLineDesign targetRef={containerRef} />

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
                        {services.map((item, i) => (
                            <div
                                key={item.title}
                                className={item.col === "left" ? "lg:pr-8" : "lg:pl-8 lg:mt-8"}
                            >
                                <ServiceCard item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}