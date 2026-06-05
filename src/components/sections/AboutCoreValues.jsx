// import { useMemo, useState } from "react";

// const data = [
//     {
//         key: "mission",
//         title: "Our Mission",
//         image:
//             "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Deliver premium design systems and high-performing experiences that make brands feel inevitable.",
//     },
//     {
//         key: "vision",
//         title: "Our Vision",
//         image:
//             "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Build a studio known for futuristic craft, fast delivery, and calm execution — no chaos, no fluff.",
//     },
//     {
//         key: "goals",
//         title: "Our Goals",
//         image:
//             "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Launch bold identities, scalable UI kits, and conversion-first pages — consistently.",
//     },
// ];

// export default function AboutCoreValues() {
//     const [active, setActive] = useState("goals");
//     const current = useMemo(() => data.find((x) => x.key === active), [active]);

//     return (
//         <section className="relative rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10 overflow-hidden">
//             {/* glow */}
//             <div className="pointer-events-none absolute -top-32 right-[-140px] h-[420px] w-[420px] rounded-full blur-3xl opacity-30"
//                 style={{
//                     background:
//                         "radial-gradient(circle at 30% 30%, rgba(160,70,255,0.6), transparent 60%)",
//                 }}
//             />

//             <div className="text-center">
//                 <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] tracking-[0.22em] text-white/70">
//                     OUR VALUES
//                 </div>
//                 <h2 className="mt-4 text-[28px] md:text-[40px] tracking-[-0.02em]">
//                     CORE <span className="text-white/70 italic">VALUES.</span>
//                 </h2>
//             </div>

//             <div className="mt-10 grid grid-cols-12 gap-6 items-stretch">
//                 {/* left tabs */}
//                 <div className="col-span-12 md:col-span-4">
//                     <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
//                         {data.map((t) => {
//                             const isActive = t.key === active;
//                             return (
//                                 <button
//                                     key={t.key}
//                                     onClick={() => setActive(t.key)}
//                                     className={[
//                                         "w-full text-left rounded-xl px-4 py-3 text-sm transition",
//                                         isActive
//                                             ? "bg-white text-black"
//                                             : "text-white/80 hover:bg-white/5",
//                                     ].join(" ")}
//                                 >
//                                     {t.title}
//                                 </button>
//                             );
//                         })}
//                     </div>
//                 </div>

//                 {/* right preview */}
//                 <div className="col-span-12 md:col-span-8">
//                     <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-black/30">
//                         <img
//                             src={current.image}
//                             alt={current.title}
//                             className="absolute inset-0 h-full w-full object-cover opacity-70"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

//                         <div className="relative p-6 md:p-8">
//                             <div className="text-white/90 text-lg md:text-xl font-medium">
//                                 {current.title}
//                             </div>

//                             <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5 max-w-[520px]">
//                                 <div className="text-[12px] tracking-[0.18em] text-white/60">
//                                     Description:
//                                 </div>
//                                 <p className="mt-2 text-white/80 leading-relaxed">
//                                     {current.desc}
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }














// import { useMemo, useState } from "react";

// const data = [
//     {
//         key: "mission",
//         title: "Our Mission",
//         image:
//             "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Deliver premium design systems and high-performing experiences that make brands feel inevitable.",
//     },
//     {
//         key: "vision",
//         title: "Our Vision",
//         image:
//             "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Build a studio known for futuristic craft, fast delivery, and calm execution — no chaos, no fluff.",
//     },
//     {
//         key: "goals",
//         title: "Our Goals",
//         image:
//             "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=70",
//         desc:
//             "Launch bold identities, scalable UI kits, and conversion-first pages — consistently.",
//     },
// ];

// export default function AboutCoreValues() {
//     const [active, setActive] = useState("goals");
//     const current = useMemo(() => data.find((x) => x.key === active), [active]);

//     return (
//         <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] px-5 py-8 md:px-10 md:py-12 shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl">
//             {/* premium layered background */}
//             <div className="pointer-events-none absolute inset-0">
//                 <div
//                     className="absolute left-1/2 top-[-180px] h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[90px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.28), transparent 65%)",
//                     }}
//                 />
//                 <div
//                     className="absolute right-[-120px] top-[-60px] h-[320px] w-[320px] rounded-full blur-[80px] opacity-25"
//                     style={{
//                         background:
//                             "radial-gradient(circle at 40% 40%, rgba(59,130,246,0.20), transparent 65%)",
//                     }}
//                 />
//                 <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_30%,rgba(255,255,255,0.02))]" />
//             </div>

//             {/* heading */}
//             <div className="relative z-10 text-center">
//                 <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 uppercase">
//                     Our Values
//                 </div>

//                 <h2 className="mt-5 text-[34px] md:text-[56px] leading-[1.02] tracking-[-0.03em] text-white/92">
//                     CORE <span className="italic font-light text-white/55">VALUES.</span>
//                 </h2>
//             </div>

//             {/* content */}
//             <div className="relative z-10 mt-10 grid grid-cols-12 gap-6 md:gap-8 items-stretch">
//                 {/* left menu */}
//                 <div className="col-span-12 md:col-span-4">
//                     <div className="h-full rounded-[28px] border border-white/10 bg-black/20 p-4 md:p-5">
//                         <div className="space-y-3">
//                             {data.map((item) => {
//                                 const isActive = item.key === active;

//                                 return (
//                                     <button
//                                         key={item.key}
//                                         onClick={() => setActive(item.key)}
//                                         className={[
//                                             "w-full rounded-2xl px-5 py-4 text-left transition-all duration-300",
//                                             "border",
//                                             isActive
//                                                 ? "border-white/20 bg-white text-black shadow-[0_10px_40px_rgba(255,255,255,0.08)]"
//                                                 : "border-transparent bg-transparent text-white/80 hover:border-white/10 hover:bg-white/[0.04]",
//                                         ].join(" ")}
//                                     >
//                                         <span className="block text-[15px] md:text-[16px] font-medium">
//                                             {item.title}
//                                         </span>
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 </div>

//                 {/* right preview */}
//                 <div className="col-span-12 md:col-span-8">
//                     <div className="relative h-full min-h-[320px] md:min-h-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
//                         {/* image */}
//                         <img
//                             src={current.image}
//                             alt={current.title}
//                             className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500"
//                         />

//                         {/* overlays */}
//                         <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10),rgba(0,0,0,0.55))]" />
//                         <div className="absolute inset-0 bg-[radial-gradient(700px_280px_at_50%_100%,rgba(0,0,0,0.55),transparent_65%)]" />
//                         <div className="absolute inset-0 ring-1 ring-white/10 rounded-[28px] pointer-events-none" />

//                         {/* content */}
//                         <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
//                             <div>
//                                 <div className="text-white/95 text-[28px] md:text-[36px] font-medium tracking-[-0.02em]">
//                                     {current.title}
//                                 </div>
//                             </div>

//                             <div className="max-w-[620px] rounded-[24px] border border-white/10 bg-white/[0.06] p-5 md:p-6 backdrop-blur-md">
//                                 <div className="text-[12px] tracking-[0.18em] uppercase text-white/60">
//                                     Description
//                                 </div>
//                                 <p className="mt-3 text-[15px] md:text-[16px] leading-[1.8] text-white/82">
//                                     {current.desc}
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }














































import { useMemo, useState } from "react";

const data = [
    {
        key: "mission",
        title: "Our Mission",
        tagline: "Premium systems. Clear execution.",
        image:
            "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=70",
        desc:
            "Deliver premium design systems and high-performing experiences that make brands feel inevitable.",
        points: [
            "Build refined digital experiences",
            "Prioritize clarity and performance",
            "Turn ideas into scalable systems",
        ],
    },
    {
        key: "vision",
        title: "Our Vision",
        tagline: "Future-focused, calm, and precise.",
        image:
            "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=70",
        desc:
            "Build a studio known for futuristic craft, fast delivery, and calm execution — no chaos, no fluff.",
        points: [
            "Lead with timeless aesthetics",
            "Deliver with speed and control",
            "Create work that stays relevant",
        ],
    },
    {
        key: "goals",
        title: "Our Goals",
        tagline: "Design with impact. Launch with purpose.",
        image:
            "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=70",
        desc:
            "Launch bold identities, scalable UI kits, and conversion-first pages — consistently.",
        points: [
            "Strengthen brand presence",
            "Improve conversion and trust",
            "Ship scalable UI foundations",
        ],
    },
    {
        key: "approach",
        title: "Our Approach",
        tagline: "Strategic thinking. Elegant execution.",
        image:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70",
        desc:
            "Combine thoughtful strategy, refined design, and modern technology to craft experiences that feel effortless yet powerful.",
        points: [
            "Research before design decisions",
            "Focus on clarity and usability",
            "Deliver polished, production-ready systems",
        ],
    }
];

export default function AboutCoreValues() {
    const [active, setActive] = useState("goals");
    const current = useMemo(() => data.find((x) => x.key === active), [active]);

    return (
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] px-5 py-8 md:px-10 md:py-12 shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            {/* premium layered background */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute left-1/2 top-[-180px] h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[90px] opacity-35"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.28), transparent 65%)",
                    }}
                />
                <div
                    className="absolute right-[-120px] top-[-60px] h-[320px] w-[320px] rounded-full blur-[80px] opacity-25"
                    style={{
                        background:
                            "radial-gradient(circle at 40% 40%, rgba(59,130,246,0.20), transparent 65%)",
                    }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_30%,rgba(255,255,255,0.02))]" />
            </div>

            {/* heading */}
            <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 uppercase">
                    Our Values
                </div>

                <h2 className="mt-5 text-[34px] md:text-[56px] leading-[1.02] tracking-[-0.03em] text-white/92">
                    CORE <span className="italic font-light text-white/55">VALUES.</span>
                </h2>
            </div>

            {/* content */}
            <div className="relative z-10 mt-10 grid grid-cols-12 gap-6 md:gap-8 items-stretch">
                {/* left menu */}
                <div className="col-span-12 md:col-span-4">
                    <div className="h-full rounded-[28px] border border-white/10 bg-black/20 p-4 md:p-5">
                        <div className="space-y-3">
                            {data.map((item) => {
                                const isActive = item.key === active;

                                return (
                                    <button
                                        key={item.key}
                                        onClick={() => setActive(item.key)}
                                        className={[
                                            "w-full rounded-2xl px-5 py-4 text-left transition-all duration-300",
                                            "border",
                                            isActive
                                                ? "border-white/20 bg-white text-black shadow-[0_10px_40px_rgba(255,255,255,0.08)]"
                                                : "border-transparent bg-transparent text-white/80 hover:border-white/10 hover:bg-white/[0.04]",
                                        ].join(" ")}
                                    >
                                        <span className="block text-[15px] md:text-[16px] font-medium">
                                            {item.title}
                                        </span>
                                        <span
                                            className={`mt-1 block text-[12px] ${isActive ? "text-black/60" : "text-white/45"
                                                }`}
                                        >
                                            {item.tagline}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* right preview */}
                <div className="col-span-12 md:col-span-8">
                    <div className="relative h-full min-h-[320px] md:min-h-[420px] overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
                        {/* image */}
                        <img
                            src={current.image}
                            alt={current.title}
                            className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500"
                        />

                        {/* overlays */}
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10),rgba(0,0,0,0.55))]" />
                        <div className="absolute inset-0 bg-[radial-gradient(700px_280px_at_50%_100%,rgba(0,0,0,0.55),transparent_65%)]" />
                        <div className="absolute inset-0 ring-1 ring-white/10 rounded-[28px] pointer-events-none" />

                        {/* content */}
                        <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
                            <div>
                                <div className="text-white/95 text-[28px] md:text-[36px] font-medium tracking-[-0.02em]">
                                    {current.title}
                                </div>
                                {/* <div className="mt-2 text-[13px] md:text-[14px] tracking-[0.16em] uppercase text-white/55">
                                    {current.tagline}
                                </div> */}
                                <div className="mt-2 text-[13px] md:text-[14px] tracking-[0.16em] uppercase text-white/55 pb-2 sm:pb-3 md:pb-0">
                                    {current.tagline}
                                </div>
                            </div>

                            <div className="max-w-[680px] rounded-[24px] border border-white/10 bg-white/[0.06] p-5 md:p-6 backdrop-blur-md">
                                <div className="text-[12px] tracking-[0.18em] uppercase text-white/60">
                                    Description
                                </div>
                                <p className="mt-3 text-[15px] md:text-[16px] leading-[1.8] text-white/82">
                                    {current.desc}
                                </p>

                                <div className="mt-5 grid gap-3 md:grid-cols-3">
                                    {current.points.map((point, index) => (
                                        <div
                                            key={index}
                                            className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-[13px] leading-[1.6] text-white/75"
                                        >
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}