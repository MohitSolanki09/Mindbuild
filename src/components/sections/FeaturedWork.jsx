// import Button from "../ui/Button";
// import { Link } from "react-router-dom";

// const WORK = [
//     {
//         title: "ONE STEP",
//         tags: "WEB DESIGN, MARKETING",
//         img: "https://images.unsplash.com/photo-1520975958225-8a3a3b2b7c21?auto=format&fit=crop&w=1400&q=80",
//         tone: "warm",
//     },
//     {
//         title: "BOLD MOVES",
//         tags: "WEB DESIGN, MARKETING",
//         img: "https://images.unsplash.com/photo-1520975867597-0f916a3d9a47?auto=format&fit=crop&w=1400&q=80",
//         tone: "mono",
//     },
//     {
//         title: "STUDIO FOCUS",
//         tags: "WEB DESIGN, MARKETING",
//         img: "https://images.unsplash.com/photo-1520975740838-48d6c900cc7a?auto=format&fit=crop&w=1400&q=80",
//         tone: "magenta",
//     },
//     {
//         title: "DESIGN DEPTH",
//         tags: "CONCEPT, WEB DESIGN",
//         img: "https://images.unsplash.com/photo-1520975732137-7c507e1f7f4a?auto=format&fit=crop&w=1400&q=80",
//         tone: "sport",
//     },
// ];

// function WorkCard({ item }) {
//     return (
//         <div className="juno-work-card">
//             <div className={`juno-work-media ${item.tone}`}>
//                 <img
//                     src={item.img}
//                     alt={item.title}
//                     className="h-full w-full object-cover"
//                     draggable={false}
//                 />
//             </div>

//             <div className="juno-work-meta">
//                 <div className="juno-work-title">{item.title}</div>
//                 <div className="juno-work-tags">{item.tags}</div>
//             </div>
//         </div>
//     );
// }

// export default function FeaturedWork() {
//     return (
//         <section className="relative py-20 md:py-28">
//             {/* subtle top/bottom bands like other sections */}
//             <div className="pointer-events-none absolute inset-x-0 top-0 h-44 juno-band-top" />
//             <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 juno-band-bottom" />

//             <div className="mx-auto max-w-[1200px] px-6">
//                 {/* heading */}
//                 <div className="text-center">
//                     <div className="juno-eyebrow">[ FEATURED WORK ]</div>

//                     <h2 className="juno-featured-title">
//                         <span className="juno-title-strong">EXCELLENCE</span>{" "}
//                         <span className="juno-title-fade">ISN'T OUR</span>
//                         <br />
//                         <span className="juno-title-strong">GOAL</span>{" "}
//                         <span className="juno-title-fade">— IT'S OUR BASELINE</span>
//                     </h2>
//                 </div>

//                 {/* grid */}
//                 <div className="mt-12 grid gap-7 md:gap-8 grid-cols-1 md:grid-cols-2 max-w-[720px] mx-auto">
//                     {WORK.map((w) => (
//                         <WorkCard key={w.title} item={w} />
//                     ))}
//                 </div>

//                 {/* CTA */}
//                 <div className="mt-12 flex justify-center">
//                     <Link to="/work">
//                         <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/80 hover:bg-white/10 transition">
//                             VIEW ALL WORK
//                         </button>
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     );
// }







































import React from "react";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
// import milanbrass from '../../../public/assets/images/milanbrass.jpeg'
import interior from '../../../public/assets/images/interior_main.jpg';
import milanbrass from '../../../public/assets/images/milanbrass_left.png'
import ecommerce from '../../../public/assets/images/ecommerce.jpeg'
import techno from '../../../public/assets/images/techno.jpeg'



const WORK = [
    // {
    //     title: "Vancouver Lookout",
    //     tags: "Tourism, Digital Experience",
    //     img: vancouver,
    // },
    // {
    //     title: "Milanbrass",
    //     tags: "Industrial Manufacturing, Web Design",
    //     img: milanbrass,
    // },
    {
        slug: "Interior Renovation",
        title: "Interior Renovation",
        tags: "Interior Design",
        img: interior,
    },
    {
        slug: "milanbrass",
        title: "Milanbrass",
        tags: "Industrial Manufacturing, Web Design",
        img: milanbrass,
    },
];

function WorkCard({ item }) {
    return (
        <div className="group relative overflow-hidden rounded-[30px]">
            <div
                className={[
                    // ✅ smaller height
                    "relative h-[380px] sm:h-[420px] md:h-[520px] w-full overflow-hidden rounded-[34px]",
                    "border border-white/10 bg-white/[0.03] shadow-[0_40px_120px_rgba(0,0,0,0.70)]",
                    "transition-all duration-700 group-hover:border-white/20",
                ].join(" ")}
            >
                {/* top glass layer */}
                <div className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_35%,rgba(255,255,255,0.03))]" />
                <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(900px_450px_at_50%_0%,rgba(255,255,255,0.05),transparent_60%)]" />

                {/* image */}
                <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    draggable={false}
                />

                {/* vignette for readability */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_50%_20%,rgba(0,0,0,0.15),rgba(0,0,0,0.72))]" />

                {/* bottom meta */}
                <div className="absolute bottom-6 left-6 right-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20 backdrop-blur-xl p-5 transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="flex items-center justify-between gap-6">
                        <div>
                            <div className="text-[10px] tracking-[0.2em] uppercase text-white/55 mb-1">
                                {item.tags}
                            </div>
                            <div className="text-[20px] md:text-[22px] font-medium tracking-tight text-white/90">
                                {item.title}
                            </div>
                        </div>

                        {/* arrow bubble */}
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/90 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* bottom glow like your theme */}
                {/* <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(620px_260px_at_85%_95%,rgba(59,130,246,0.18),transparent_60%)]" />
                <div className="pointer-events-none absolute inset-0 opacity-55 bg-[radial-gradient(620px_260px_at_20%_95%,rgba(168,85,247,0.14),transparent_62%)]" /> */}
            </div>
        </div>
    );
}

export default function FeaturedWork() {
    return (
        <section className="relative overflow-hidden py-24 md:py-32 ">
            {/* background haze (same vibe as your other sections) */}
            <div className="pointer-events-none absolute inset-0">
                {/* <div
                    className="absolute left-1/2 top-[-280px] h-[760px] w-[1200px] -translate-x-1/2 rounded-full blur-[110px] opacity-80"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 40%, rgba(168,85,247,0.22), rgba(59,130,246,0.12) 55%, transparent 75%)",
                    }}
                /> */}
                {/* <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_0%,rgba(255,255,255,0.05),rgba(0,0,0,0.92))]" /> */}
            </div>

            {/* ✅ FIX: use your project container width */}
            <div className="mx-auto max-w-[1200px] px-6 relative z-10">
                {/* header */}
                <div className="mb-16">
                    <div className="text-[11px] tracking-[0.3em] uppercase text-white/45 mb-6">
                        [ SELECTED WORKS ]
                    </div>

                    <h2 className="text-4xl md:text-7xl font-medium tracking-tighter leading-[0.95]">
                        <span className="text-white/90">CRAFTING</span>
                        <br />
                        <span className="text-white/35 italic font-light">
                            DIGITAL PRECISION.
                        </span>
                    </h2>
                </div>

                {/* grid */}
                <div className="grid gap-10 md:gap-14 grid-cols-1 md:grid-cols-2">
                    {/* {WORK.map((w, index) => (
                        <div key={w.title} className={index % 2 !== 0 ? "md:mt-20" : ""}>
                            <WorkCard item={w} />
                        </div>
                    ))} */}
                    {WORK.map((w, index) => (
                        <div key={w.slug} className={index % 2 !== 0 ? "md:mt-20" : ""}>
                            <Link to={`/work/${w.slug}`}>
                                <WorkCard item={w} />
                            </Link>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-20 flex flex-col items-center">
                    {/* <p className="text-white/45 text-sm mb-8 tracking-wide">
                        Ready to see more of our capabilities?
                    </p> */}

                    <Link to="/work">
                        <Button>EXPLORE ALL PROJECTS</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}