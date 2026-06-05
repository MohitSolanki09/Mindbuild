// import { motion } from "framer-motion";
// import Container from "../ui/Container";

// const benefits = [
//     {
//         title: "Kickoff clarity",
//         desc: "We align on goals, scope, and direction fast — so you don’t waste weeks on confusion.",
//         icon: "⚡",
//         accent: "rgba(160,70,255,0.55)",
//     },
//     {
//         title: "Lightning fast delivery",
//         desc: "Receive polished sections and pages in short cycles. Momentum stays high.",
//         icon: "⟲",
//         accent: "rgba(80,140,255,0.55)",
//     },
//     {
//         title: "Fixed & predictable",
//         desc: "No surprise drama. Clear scope, clean phases, and smooth delivery checkpoints.",
//         icon: "₹",
//         accent: "rgba(160,70,255,0.45)",
//     },
//     {
//         title: "High-converting design",
//         desc: "We build layouts that guide attention and action — not just pretty pixels.",
//         icon: "↗",
//         accent: "rgba(80,140,255,0.45)",
//     },
//     {
//         title: "Flexible & scalable",
//         desc: "We design components so your site can grow without breaking the vibe.",
//         icon: "◉",
//         accent: "rgba(140,100,255,0.45)",
//     },
//     {
//         title: "Unique and all yours",
//         desc: "Custom-made work for your brand — not recycled templates with a new logo.",
//         icon: "◎",
//         accent: "rgba(80,140,255,0.40)",
//     },
// ];

// function PreviewPanel({ icon, accent }) {
//     return (
//         <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
//             {/* grid lines (very subtle like reference) */}
//             <div
//                 className="absolute inset-0 opacity-[0.10]"
//                 style={{
//                     backgroundImage:
//                         "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
//                     backgroundSize: "42px 42px",
//                 }}
//             />

//             {/* glow */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background: `radial-gradient(520px 240px at 50% 40%, ${accent}, transparent 60%)`,
//                     opacity: 0.55,
//                     filter: "blur(10px)",
//                 }}
//             />

//             {/* inner vignette */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(800px 320px at 50% 30%, rgba(255,255,255,0.08), rgba(0,0,0,0.92))",
//                     opacity: 0.9,
//                 }}
//             />

//             {/* icon circle */}
//             <div className="relative flex h-[160px] items-center justify-center">
//                 <div className="relative">
//                     <div className="absolute inset-0 rounded-full blur-xl opacity-60"
//                         style={{ background: accent }}
//                     />
//                     <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-black/40 text-[26px] text-white/90">
//                         {icon}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default function WhyChooseUsBenefits() {
//     return (
//         <section className="relative py-20">
//             {/* soft background haze */}
//             <div className="pointer-events-none absolute inset-0">
//                 <div
//                     className="absolute left-1/2 top-[-140px] h-[520px] w-[980px] -translate-x-1/2 rounded-full"
//                     style={{
//                         background:
//                             "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.45), rgba(80,140,255,0.18) 55%, transparent 75%)",
//                         filter: "blur(44px)",
//                         opacity: 0.75,
//                     }}
//                 />
//                 <div
//                     className="absolute inset-0"
//                     style={{
//                         background:
//                             "radial-gradient(1200px 900px at 50% 20%, rgba(0,0,0,0.25), rgba(0,0,0,0.92))",
//                     }}
//                 />
//             </div>

//             <Container className="relative z-10">
//                 {/* Heading like reference */}
//                 <div className="mx-auto max-w-3xl text-center">
//                     <h2 className="text-[34px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white/90">
//                         The <span className="text-white/70">MindBuild</span> benefits.
//                     </h2>

//                     <p className="mt-3 text-[14px] md:text-[15px] leading-[1.7] text-white/55">
//                         Once you work with MindBuild, you’ll stop chasing random designs and start
//                         shipping clean, consistent, high-impact pages. Seriously.
//                     </p>
//                 </div>

//                 {/* Grid */}
//                 <div className="mx-auto mt-12 max-w-6xl">
//                     <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
//                         {benefits.map((b) => (
//                             <motion.div
//                                 key={b.title}
//                                 whileHover={{ y: -6 }}
//                                 transition={{ type: "spring", stiffness: 240, damping: 20 }}
//                                 className="group"
//                             >
//                                 <PreviewPanel icon={b.icon} accent={b.accent} />

//                                 <div className="mt-6 text-center">
//                                     <h3 className="text-[20px] md:text-[22px] font-medium text-white/90">
//                                         {b.title}
//                                     </h3>
//                                     <p className="mt-2 text-[13px] leading-[1.7] text-white/55 px-3">
//                                         {b.desc}
//                                     </p>
//                                 </div>

//                                 {/* subtle hover underline glow */}
//                                 <div className="mx-auto mt-6 h-[1px] w-[72%] opacity-0 group-hover:opacity-100 transition">
//                                     <div
//                                         className="h-full w-full"
//                                         style={{
//                                             background:
//                                                 "linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)",
//                                         }}
//                                     />
//                                 </div>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     );
// }















import { motion } from "framer-motion";
import Container from "../ui/Container";

// Put your image URLs here (can be local imports too)
const cards = [
    {
        title: "Design board",
        desc: "Get your very own design board where you can add as many requests as you'd like.",
        img: "https://framerusercontent.com/images/LQOr2rjaKZ91st61MANrRakJSs.png?width=790&height=470",
    },
    {
        title: "Lightning fast delivery",
        desc: "Receive your completed designs one at a time in just a few days on average.",
        img: "https://framerusercontent.com/images/c6rgRH4BzzBgDJs2Dalw3CEhc8g.png?width=790&height=470",
    },
    {
        title: "Fixed monthly rate",
        desc: "We don't do unexpected surprises. Pay the same fixed price every month.",
        img: "https://framerusercontent.com/images/IzS5kjBfuTw1vzS5sVV8eJHbyF4.png?width=790&height=470",
    },
    {
        title: "High-converting designs",
        desc: "Get more customers with designs created with conversion in mind.",
        img: "https://framerusercontent.com/images/PZGLD0FU2Wruw4LnUDe8LYNlmzM.png?width=790&height=470",
    },
    {
        title: "Flexible & scalable",
        desc: "Scale up or down as needed and pause or cancel at anytime. No strings attached.",
        img: "https://framerusercontent.com/images/z6W28Qs37BE6Lw3Flu10iCfHz0.png?width=790&height=470",
    },
    {
        title: "Unique and all yours",
        desc: "All your designs are crafted especially for you and are yours and yours only.",
        img: "https://framerusercontent.com/images/IM5XWWiqv0vx01NYO0ps2DLSiyQ.png?width=790&height=470",
    },
];

function GridOverlay() {
    return (
        <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
                backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.20) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.20) 1px, transparent 1px)",
                backgroundSize: "46px 46px",
            }}
        />
    );
}

function Card({ title, desc, img }) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="group"
        >
            {/* TOP IMAGE CARD */}
            <div className="relative rounded-2xl">
                {/* rotating conic border */}
                <div className="mb-conic-border opacity-70 group-hover:opacity-100 transition-opacity" />

                {/* main card */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[rgb(1,2,8)]">
                    {/* image */}
                    <div className="relative h-[220px]">
                        <img
                            src={img}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-90"
                            loading="lazy"
                            decoding="async"
                        />

                        {/* subtle grid overlay like framer */}
                        <GridOverlay />

                        {/* soft vignette */}
                        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_20%,rgba(255,255,255,0.08)_0%,rgba(0,0,0,0.92)_75%)] opacity-80" />

                        {/* bottom fade overlay like inspect */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(22,22,22,0)_0%,rgb(1,2,8)_100%)] opacity-95" />
                    </div>
                </div>

                {/* hover glow (blue/purple like your theme) */}
                <div className="pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-60"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 60%, rgba(120,90,255,0.35), rgba(60,140,255,0.18), transparent 70%)",
                    }}
                />
            </div>

            {/* TEXT BELOW */}
            <div className="mt-6 text-center">
                <h3 className="text-[20px] md:text-[22px] font-medium text-white/90">
                    {title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.75] text-white/55 px-4">
                    {desc}
                </p>
            </div>
        </motion.div>
    );
}

export default function WhyChooseUsBenefits() {
    return (
        <section className="relative py-20">
            {/* background haze like screenshot */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute left-1/2 top-[-220px] h-[650px] w-[1100px] -translate-x-1/2 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 40%, rgba(140,90,255,0.25), rgba(60,140,255,0.12) 55%, transparent 75%)",
                        filter: "blur(55px)",
                        opacity: 0.9,
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(1400px_900px_at_50%_18%,rgba(0,0,0,0.25),rgba(0,0,0,0.92))]" />
            </div>

            <Container className="relative z-10">
                {/* heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-[34px] md:text-[56px] leading-[1.08] tracking-[-0.02em] text-white/90">
                        The <span className="text-white/55">MindBuild</span>{" "}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    "linear-gradient(45deg, rgba(255,255,255,0.98), rgba(255,255,255,0.45))",
                            }}
                        >
                            benefits.
                        </span>
                    </h2>

                    <p className="mt-3 text-[14px] md:text-[16px] leading-[1.7] text-white/55">
                        Once you try MindBuild, you’ll never go anywhere else for design. Seriously.
                    </p>
                </div>

                {/* grid */}
                <div className="mx-auto mt-12 max-w-6xl">
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                        {cards.map((c) => (
                            <Card key={c.title} {...c} />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}