// import { motion } from "framer-motion";

// const steps = [
//     {
//         id: "01",
//         title: "Discover & Define",
//         desc: "We dive deep into your goals, audience, and brand to uncover insights and define a clear direction.",
//         visual: "discover",
//     },
//     {
//         id: "02",
//         title: "Design & Build",
//         desc: "With strategy in place, we craft stunning visuals and high-performing digital solutions tailored to your needs.",
//         visual: "design",
//     },
//     {
//         id: "03",
//         title: "Launch & Grow",
//         desc: "We bring your vision to life, optimize for performance, and support your ongoing success post-launch.",
//         visual: "launch",
//     },
// ];

// function Pretitle() {
//     return (
//         <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 uppercase">
//             <span className="inline-flex h-4 w-4 items-center justify-center text-[10px]">
//                 ✦
//             </span>
//             From concept to launch
//         </div>
//     );
// }

// function CountIcons() {
//     return (
//         <div className="flex items-center gap-2">
//             <span className="text-white text-[18px]">✦</span>
//             <span className="text-white/65 text-[18px]">✦</span>
//             <span className="text-white/28 text-[18px]">✦</span>
//         </div>
//     );
// }

// function DiscoverVisual() {
//     return (
//         <div className="relative h-[210px] w-[170px]">
//             <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="relative h-[174px] w-[174px] rounded-full border-[5px] border-white/95 bg-black/70 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
//                     <div className="absolute inset-[16px] rounded-full border border-white/10" />
//                     <div className="absolute left-1/2 top-[22px] h-[62px] w-[8px] -translate-x-1/2 rounded-full bg-white origin-bottom rotate-[8deg]" />
//                     <div className="absolute left-1/2 top-[72px] h-[48px] w-[4px] -translate-x-1/2 rounded-full bg-white/70 origin-top -rotate-[28deg]" />
//                     <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
//                     <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[12px] font-semibold text-white/80">
//                         N
//                     </div>
//                     <div className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[12px] font-semibold text-white/80">
//                         E
//                     </div>
//                     <div className="absolute left-1/2 bottom-[14px] -translate-x-1/2 text-[12px] font-semibold text-white/80">
//                         S
//                     </div>
//                     <div className="absolute left-[16px] top-1/2 -translate-y-1/2 text-[12px] font-semibold text-white/80">
//                         W
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// function DesignVisual() {
//     return (
//         <div className="relative h-[210px] w-[230px]">
//             <div className="absolute left-1/2 top-[28px] h-[110px] w-[150px] -translate-x-1/2 rounded-[16px] border-[4px] border-white bg-black/70" />
//             <div className="absolute left-1/2 top-[136px] h-[10px] w-[46px] -translate-x-1/2 rounded-full bg-white" />
//             <div className="absolute left-1/2 top-[146px] h-[32px] w-[8px] -translate-x-1/2 rounded-full bg-white/90" />
//             <div className="absolute left-1/2 top-[175px] h-[8px] w-[58px] -translate-x-1/2 rounded-full border border-white bg-black/50" />

//             <div className="absolute left-[122px] top-[110px] h-[78px] w-[58px] rounded-[10px] border-[4px] border-white bg-black/75" />
//             <div className="absolute left-[137px] top-[122px] text-[26px] font-medium text-white/90">
//                 &lt;/&gt;
//             </div>

//             <div className="absolute left-[78px] top-[76px] h-[44px] w-[44px] rounded-full border-2 border-white/80 bg-transparent" />
//             <div className="absolute left-[98px] top-[58px] h-[2px] w-[34px] bg-white/80" />
//             <div className="absolute left-[130px] top-[56px] h-[6px] w-[6px] rounded-full border border-white bg-black" />
//         </div>
//     );
// }

// function LaunchVisual() {
//     return (
//         <div className="relative h-[210px] w-[210px]">
//             <div className="absolute left-[22px] top-[116px] text-[20px] text-white">
//                 ✦
//             </div>
//             <div className="absolute left-[46px] top-[76px] text-[12px] text-white/85">
//                 ✦
//             </div>
//             <div className="absolute left-[82px] top-[44px] text-[10px] text-white/80">
//                 ✦
//             </div>
//             <div className="absolute left-[124px] top-[26px] text-[8px] text-white/70">
//                 ✦
//             </div>
//             <div className="absolute left-[66px] top-[156px] text-[10px] text-white/75">
//                 ✦
//             </div>
//             <div className="absolute left-[112px] top-[170px] text-[12px] text-white/70">
//                 ✦
//             </div>

//             <div className="absolute left-[96px] top-[34px] h-[108px] w-[42px] rotate-[36deg] rounded-t-[24px] rounded-b-[18px] border-[4px] border-white bg-black/75" />
//             <div className="absolute left-[127px] top-[20px] h-[18px] w-[14px] rotate-[36deg] rounded-t-full rounded-b-sm bg-white" />
//             <div className="absolute left-[110px] top-[58px] flex h-[22px] w-[22px] items-center justify-center rounded-full border-[3px] border-white bg-black">
//                 <div className="h-[8px] w-[8px] rounded-full bg-white/90" />
//             </div>

//             <div className="absolute left-[78px] top-[102px] h-[34px] w-[24px] rotate-[24deg] skew-y-[24deg] border-[4px] border-white bg-black" />
//             <div className="absolute left-[132px] top-[120px] h-[38px] w-[24px] rotate-[58deg] skew-y-[-20deg] border-[4px] border-white bg-black" />
//             <div className="absolute left-[102px] top-[128px] h-[24px] w-[20px] rotate-[36deg] border-[4px] border-white bg-black" />

//             <div className="absolute left-[88px] top-[148px] h-[52px] w-[26px] rotate-[36deg] rounded-b-full rounded-t-[18px] border-[4px] border-white bg-white" />
//             <div className="absolute left-[95px] top-[158px] h-[30px] w-[12px] rotate-[36deg] rounded-b-full rounded-t-[10px] bg-black" />
//         </div>
//     );
// }

// function StepVisual({ type }) {
//     if (type === "discover") return <DiscoverVisual />;
//     if (type === "design") return <DesignVisual />;
//     return <LaunchVisual />;
// }

// function StepCard({ step, idx }) {
//     return (
//         <motion.div
//             initial={{ opacity: 0, y: 36 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: false, amount: 0.35 }}
//             transition={{ duration: 0.55, delay: idx * 0.05 }}
//             className="relative rounded-[30px] border border-white/10 bg-white/[0.04] px-8 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl"
//         >
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_30%,rgba(255,255,255,0.02))]" />
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_85%_100%,rgba(59,130,246,0.16),transparent_60%)]" />
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_20%_0%,rgba(168,85,247,0.18),transparent_65%)]" />

//             <div className="relative z-10">
//                 <div className="flex items-start justify-between gap-5">
//                     <h3 className="max-w-[270px] text-[32px] leading-[1.02] tracking-[-0.04em] text-white/95">
//                         {step.title}
//                     </h3>
//                     <CountIcons />
//                 </div>

//                 <div className="mt-8 flex justify-center">
//                     <StepVisual type={step.visual} />
//                 </div>

//                 <p className="mt-6 max-w-[470px] text-[16px] leading-[1.55] text-white/62">
//                     {step.desc}
//                 </p>
//             </div>
//         </motion.div>
//     );
// }

// export default function OurProcessStickyDark() {
//     return (
//         <section id="step" className="relative overflow-hidden py-24 md:py-32">
//             {/* <div className="pointer-events-none absolute inset-0">
//                 <div
//                     className="absolute left-1/2 top-[-180px] h-[480px] w-[980px] -translate-x-1/2 rounded-full blur-[110px] opacity-70"
//                     style={{
//                         background:
//                             "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.22), rgba(59,130,246,0.10) 56%, transparent 74%)",
//                     }}
//                 />
//                 <div
//                     className="absolute inset-0 opacity-[0.08]"
//                     style={{
//                         backgroundImage:
//                             "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
//                         backgroundSize: "48px 48px",
//                     }}
//                 />
//                 <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_0%,rgba(255,255,255,0.04),rgba(0,0,0,0.0))]" />
//             </div> */}

//             <div className="relative z-10 mx-auto max-w-[1380px] px-6">
//                 <div className="flex justify-center">
//                     <Pretitle />
//                 </div>

//                 <div className="mt-14 hidden xl:grid xl:grid-cols-[280px_620px_280px] xl:justify-center xl:gap-8">
//                     {/* left fixed/sticky text */}
//                     <div className="relative">
//                         <div className="sticky top-[220px] flex justify-end">
//                             <div
//                                 className="text-left"
//                                 style={{ transform: "translateX(110px)" }}
//                             >
//                                 <div className="text-[76px] leading-[0.9] tracking-[-0.07em] text-white">
//                                     <div>Your ideas</div>
//                                 </div>

//                                 <div className="mt-2 text-[76px] leading-[0.9] tracking-[-0.07em] text-white">
//                                     <span>into </span>
//                                     <span className="italic font-light text-white/72">Brand</span>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* center cards scroll normally */}
//                     <div className="space-y-10">
//                         {steps.map((step, idx) => (
//                             <StepCard key={step.id} step={step} idx={idx} />
//                         ))}
//                     </div>

//                     {/* right fixed/sticky text */}
//                     <div className="relative">
//                         <div className="sticky top-[240px] flex justify-start">
//                             <div
//                                 className="text-left"
//                                 style={{ transform: "translateX(-110px)" }}
//                             >
//                                 <div className="text-[76px] leading-[0.9] tracking-[-0.07em] text-white">
//                                     <div>transform</div>
//                                     <div>stories</div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* mobile / tablet */}
//                 <div className="mt-10 xl:hidden">
//                     <div className="text-center">
//                         <div className="text-[42px] sm:text-[58px] leading-[0.95] tracking-[-0.05em] text-white">
//                             <div>Your ideas</div>
//                             <div>
//                                 into <span className="italic font-light text-white/72">Brand</span>
//                             </div>
//                             <div>stories</div>
//                         </div>
//                     </div>

//                     <div className="mt-10 space-y-6">
//                         {steps.map((step, idx) => (
//                             <StepCard key={step.id} step={step} idx={idx} />
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }








































import { motion } from "framer-motion";

const steps = [
    {
        id: "01",
        title: "Discover & Define",
        desc: "We dive deep into your goals, audience, and brand to uncover insights and define a clear direction.",
        visual: "discover",
    },
    {
        id: "02",
        title: "Design & Build",
        desc: "With strategy in place, we craft stunning visuals and high-performing digital solutions tailored to your needs.",
        visual: "design",
    },
    {
        id: "03",
        title: "Launch & Grow",
        desc: "We bring your vision to life, optimize for performance, and support your ongoing success post-launch.",
        visual: "launch",
    },
];

function Pretitle() {
    return (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 uppercase">
            <span className="inline-flex h-4 w-4 items-center justify-center text-[10px]">
                ✦
            </span>
            From concept to launch
        </div>
    );
}

function CountIcons() {
    return (
        <div className="flex items-center gap-2">
            <span className="text-white text-[18px]">✦</span>
            <span className="text-white/65 text-[18px]">✦</span>
            <span className="text-white/28 text-[18px]">✦</span>
        </div>
    );
}

function DiscoverVisual() {
    return (
        <div className="relative h-[210px] w-[170px]">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-[174px] w-[174px] rounded-full border-[5px] border-white/95 bg-black/70 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
                    <div className="absolute inset-[16px] rounded-full border border-white/10" />
                    <div className="absolute left-1/2 top-[22px] h-[62px] w-[8px] -translate-x-1/2 rounded-full bg-white origin-bottom rotate-[8deg]" />
                    <div className="absolute left-1/2 top-[72px] h-[48px] w-[4px] -translate-x-1/2 rounded-full bg-white/70 origin-top -rotate-[28deg]" />
                    <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                    <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[12px] font-semibold text-white/80">
                        N
                    </div>
                    <div className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[12px] font-semibold text-white/80">
                        E
                    </div>
                    <div className="absolute left-1/2 bottom-[14px] -translate-x-1/2 text-[12px] font-semibold text-white/80">
                        S
                    </div>
                    <div className="absolute left-[16px] top-1/2 -translate-y-1/2 text-[12px] font-semibold text-white/80">
                        W
                    </div>
                </div>
            </div>
        </div>
    );
}

function DesignVisual() {
    return (
        <div className="relative h-[210px] w-[230px]">
            <div className="absolute left-1/2 top-[28px] h-[110px] w-[150px] -translate-x-1/2 rounded-[16px] border-[4px] border-white bg-black/70" />
            <div className="absolute left-1/2 top-[136px] h-[10px] w-[46px] -translate-x-1/2 rounded-full bg-white" />
            <div className="absolute left-1/2 top-[146px] h-[32px] w-[8px] -translate-x-1/2 rounded-full bg-white/90" />
            <div className="absolute left-1/2 top-[175px] h-[8px] w-[58px] -translate-x-1/2 rounded-full border border-white bg-black/50" />

            <div className="absolute left-[122px] top-[110px] h-[78px] w-[58px] rounded-[10px] border-[4px] border-white bg-black/75" />
            <div className="absolute left-[137px] top-[122px] text-[26px] font-medium text-white/90">
                &lt;/&gt;
            </div>

            <div className="absolute left-[78px] top-[76px] h-[44px] w-[44px] rounded-full border-2 border-white/80 bg-transparent" />
            <div className="absolute left-[98px] top-[58px] h-[2px] w-[34px] bg-white/80" />
            <div className="absolute left-[130px] top-[56px] h-[6px] w-[6px] rounded-full border border-white bg-black" />
        </div>
    );
}

function LaunchVisual() {
    return (
        <div className="relative h-[210px] w-[210px]">
            <div className="absolute left-[22px] top-[116px] text-[20px] text-white">
                ✦
            </div>
            <div className="absolute left-[46px] top-[76px] text-[12px] text-white/85">
                ✦
            </div>
            <div className="absolute left-[82px] top-[44px] text-[10px] text-white/80">
                ✦
            </div>
            <div className="absolute left-[124px] top-[26px] text-[8px] text-white/70">
                ✦
            </div>
            <div className="absolute left-[66px] top-[156px] text-[10px] text-white/75">
                ✦
            </div>
            <div className="absolute left-[112px] top-[170px] text-[12px] text-white/70">
                ✦
            </div>

            <div className="absolute left-[96px] top-[34px] h-[108px] w-[42px] rotate-[36deg] rounded-t-[24px] rounded-b-[18px] border-[4px] border-white bg-black/75" />
            <div className="absolute left-[127px] top-[20px] h-[18px] w-[14px] rotate-[36deg] rounded-t-full rounded-b-sm bg-white" />
            <div className="absolute left-[110px] top-[58px] flex h-[22px] w-[22px] items-center justify-center rounded-full border-[3px] border-white bg-black">
                <div className="h-[8px] w-[8px] rounded-full bg-white/90" />
            </div>

            <div className="absolute left-[78px] top-[102px] h-[34px] w-[24px] rotate-[24deg] skew-y-[24deg] border-[4px] border-white bg-black" />
            <div className="absolute left-[132px] top-[120px] h-[38px] w-[24px] rotate-[58deg] skew-y-[-20deg] border-[4px] border-white bg-black" />
            <div className="absolute left-[102px] top-[128px] h-[24px] w-[20px] rotate-[36deg] border-[4px] border-white bg-black" />

            <div className="absolute left-[88px] top-[148px] h-[52px] w-[26px] rotate-[36deg] rounded-b-full rounded-t-[18px] border-[4px] border-white bg-white" />
            <div className="absolute left-[95px] top-[158px] h-[30px] w-[12px] rotate-[36deg] rounded-b-full rounded-t-[10px] bg-black" />
        </div>
    );
}

function StepVisual({ type }) {
    if (type === "discover") return <DiscoverVisual />;
    if (type === "design") return <DesignVisual />;
    return <LaunchVisual />;
}

// function StepCard({ step, idx }) {
//     return (
//         <motion.div
//             initial={{ opacity: 0, y: 36 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: false, amount: 0.35 }}
//             transition={{ duration: 0.55, delay: idx * 0.05 }}
//             className="relative rounded-[30px] border border-white/10 bg-white/[0.04] px-8 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl"
//         >
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_30%,rgba(255,255,255,0.02))]" />
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_85%_100%,rgba(59,130,246,0.16),transparent_60%)]" />
//             <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_20%_0%,rgba(168,85,247,0.18),transparent_65%)]" />

//             <div className="relative z-10">
//                 <div className="flex items-start justify-between gap-5">
//                     <h3 className="max-w-[270px] text-[32px] leading-[1.02] tracking-[-0.04em] text-white/95">
//                         {step.title}
//                     </h3>
//                     <CountIcons />
//                 </div>

//                 <div className="mt-8 flex justify-center">
//                     <StepVisual type={step.visual} />
//                 </div>

//                 <p className="mt-6 max-w-[470px] text-[16px] leading-[1.55] text-white/62">
//                     {step.desc}
//                 </p>
//             </div>
//         </motion.div>
//     );
// }
function StepCard({ step, idx }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#120d1d]/95 px-8 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl"
        >
            {/* solid glass base */}
            <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.03)_32%,rgba(0,0,0,0.10)_100%)]" />

            {/* controlled glow layers */}
            <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_85%_100%,rgba(59,130,246,0.14),transparent_58%)]" />
            <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(520px_260px_at_20%_0%,rgba(168,85,247,0.16),transparent_62%)]" />

            {/* subtle inner ring */}
            <div className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-inset ring-white/8" />

            <div className="relative z-10">
                <div className="flex items-start justify-between gap-5">
                    <h3 className="max-w-[270px] text-[32px] leading-[1.02] tracking-[-0.04em] text-white/95">
                        {step.title}
                    </h3>
                    <CountIcons />
                </div>

                <div className="mt-8 flex justify-center">
                    <StepVisual type={step.visual} />
                </div>

                <p className="mt-6 max-w-[470px] text-[16px] leading-[1.55] text-white/68">
                    {step.desc}
                </p>
            </div>
        </motion.div>
    );
}

export default function OurProcessStickyDark() {
    return (
        <section id="step" className="relative py-24 md:py-32">
            {/* background */}
            {/* <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute left-1/2 top-[-180px] h-[480px] w-[980px] -translate-x-1/2 rounded-full blur-[110px] opacity-70"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.22), rgba(59,130,246,0.10) 56%, transparent 74%)",
                    }}
                />
                <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_0%,rgba(255,255,255,0.04),rgba(0,0,0,0.0))]" />
            </div> */}

            <div className="relative z-10 mx-auto max-w-[1380px] px-6">
                <div className="flex justify-center">
                    <Pretitle />
                </div>

                {/* desktop */}
                <div className="mt-14 hidden xl:grid xl:grid-cols-[280px_620px_280px] xl:justify-center xl:gap-8">
                    {/* left fixed/sticky text */}
                    <div className="relative">
                        <div className="sticky top-[220px] flex justify-end">
                            <div
                                className="text-left"
                                style={{ transform: "translateX(0px)" }}
                            >
                                <div className="text-[56px] leading-[0.9] tracking-[-0.07em] text-white">
                                    <div>Your ideas</div>
                                </div>

                                <div className="mt-2 text-[56px] leading-[0.9] tracking-[-0.07em] text-white">
                                    <span className="italic font-light text-white/72">into Brand</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* center sticky cards */}
                    {/* <div className="relative">
                        {steps.map((step, idx) => (
                            <div
                                key={step.id}
                                className="sticky"
                                style={{
                                    top: "120px",
                                    zIndex: idx + 1,
                                    marginBottom: idx === steps.length - 1 ? "0px" : "80px",
                                }}
                            >
                                <StepCard step={step} idx={idx} />
                            </div>
                        ))}
                    </div> */}
                    <div className="relative">
                        {steps.map((step, idx) => (
                            <div
                                key={step.id}
                                className="sticky"
                                style={{
                                    top: "120px",
                                    zIndex: idx + 1,
                                    marginBottom: idx === steps.length - 1 ? "0px" : "100px",
                                }}
                            >
                                <StepCard step={step} idx={idx} />
                            </div>
                        ))}
                    </div>

                    {/* right fixed/sticky text */}
                    <div className="relative">
                        <div className="sticky top-[240px] flex justify-start">
                            <div
                                className="text-left"
                                style={{ transform: "translateX(0px)" }}
                            >
                                <div className="text-[56px] leading-[0.9] tracking-[-0.07em] text-white">
                                    <div>transform</div>
                                    <div>stories</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* mobile / tablet */}
                <div className="mt-10 xl:hidden">
                    <div className="text-center">
                        <div className="text-[42px] sm:text-[58px] leading-[0.95] tracking-[-0.05em] text-white">
                            <div>Your ideas</div>
                            <div>
                                into <span className="italic font-light text-white/72">Brand</span>
                            </div>
                            <div>stories</div>
                        </div>
                    </div>

                    <div className="mt-10 space-y-6">
                        {steps.map((step, idx) => (
                            <StepCard key={step.id} step={step} idx={idx} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

