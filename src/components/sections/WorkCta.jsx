// import Button from "../ui/Button";
// import Container from "../ui/Container";

// export default function WorkCta() {
//     return (
//         <section className="relative py-20">
//             <Container>
//                 <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-8 py-14 md:px-14">
//                     {/* glow blobs */}
//                     <div
//                         className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[980px] rounded-full opacity-80"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.60), rgba(120,40,220,0.18) 55%, transparent 75%)",
//                             filter: "blur(34px)",
//                         }}
//                     />
//                     <div
//                         className="pointer-events-none absolute -bottom-44 right-[-120px] h-[520px] w-[520px] rounded-full opacity-50"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 35% 35%, rgba(120,140,255,0.55), rgba(80,90,255,0.10) 55%, transparent 75%)",
//                             filter: "blur(44px)",
//                         }}
//                     />

//                     <div className="relative z-10 text-center">
//                         <h3 className="text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.02em]">
//                             Refresh your brand and get <br className="hidden md:block" />
//                             ready for what’s next.
//                         </h3>

//                         <p className="mt-4 text-white/70 max-w-2xl mx-auto">
//                             A modern studio workflow built for speed, clarity, and momentum — without
//                             losing the craft.
//                         </p>

//                         <div className="mt-8 flex items-center justify-center gap-3">
//                             <a
//                                 href="/about"
//                                 className="mt-1 rounded-full bg-white/5 border border-white/12 px-6 py-3 text-sm text-white/80 hover:bg-white/10 transition"
//                             >
//                                 Let’s talk
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     );
// }



















// import Button from "../ui/Button";
// import Container from "../ui/Container";

// function FloatingCube({ className = "", rotate = "", glow = "" }) {
//     return (
//         <div
//             className={`pointer-events-none absolute hidden lg:block ${className}`}
//         >
//             <div
//                 className={`relative h-[180px] w-[180px] rounded-[28px] border border-white/10 bg-[linear-gradient(145deg,rgba(172,132,255,0.42),rgba(62,34,112,0.88))] shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl ${rotate}`}
//             >
//                 <div className="absolute inset-0 rounded-[28px] bg-[linear-gradient(145deg,rgba(255,255,255,0.22),transparent_40%,rgba(255,255,255,0.04))]" />
//                 <div className="absolute inset-[10px] rounded-[22px] border border-white/6" />
//                 <div
//                     className={`absolute -inset-6 rounded-[36px] blur-[34px] opacity-70 ${glow}`}
//                 />
//             </div>
//         </div>
//     );
// }

// export default function WorkCta() {
//     return (
//         <section className="relative overflow-hidden py-24 md:py-32">
//             {/* full section theme background */}
//             <div className="pointer-events-none absolute inset-0">
//                 {/* top purple glow */}
//                 {/* <div
//                     className="absolute left-1/2 top-[-180px] h-[420px] w-[1100px] -translate-x-1/2 rounded-full blur-[90px] opacity-75"
//                     style={{
//                         background:
//                             "radial-gradient(circle at center, rgba(162,78,255,0.30), rgba(96,54,255,0.14) 42%, transparent 72%)",
//                     }}
//                 /> */}

//                 {/* center haze */}
//                 <div
//                     className="absolute left-1/2 top-1/2 h-[520px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle at center, rgba(103,76,255,0.16), transparent 72%)",
//                     }}
//                 />

//                 {/* subtle grid */}
//                 <div
//                     className="absolute inset-0 opacity-[0.05]"
//                     style={{
//                         backgroundImage: `
//               linear-gradient(rgba(140,120,255,0.12) 1px, transparent 1px),
//               linear-gradient(90deg, rgba(140,120,255,0.12) 1px, transparent 1px)
//             `,
//                         backgroundSize: "44px 44px",
//                     }}
//                 />

//                 {/* vignette */}
//                 {/* <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_35%,rgba(255,255,255,0.03),rgba(0,0,0,0.82))]" /> */}
//             </div>

//             <Container>
//                 <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-8 py-16 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-14 md:py-20">
//                     {/* inner glow blobs */}
//                     <div
//                         className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-80 blur-[40px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.52), rgba(120,40,220,0.14) 55%, transparent 75%)",
//                         }}
//                     />

//                     <div
//                         className="pointer-events-none absolute -bottom-32 right-[-100px] h-[360px] w-[360px] rounded-full opacity-50 blur-[48px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 35% 35%, rgba(120,140,255,0.45), rgba(80,90,255,0.08) 55%, transparent 75%)",
//                         }}
//                     />

//                     <div
//                         className="pointer-events-none absolute -bottom-28 left-[-80px] h-[300px] w-[300px] rounded-full opacity-40 blur-[44px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.26), transparent 74%)",
//                         }}
//                     />

//                     {/* left cube */}
//                     <FloatingCube
//                         className="left-[-54px] bottom-[22px]"
//                         rotate="-rotate-[28deg]"
//                         glow="bg-[radial-gradient(circle,rgba(146,102,255,0.38),transparent_70%)]"
//                     />

//                     {/* right cube */}
//                     <FloatingCube
//                         className="right-[-46px] top-[18px]"
//                         rotate="rotate-[24deg]"
//                         glow="bg-[radial-gradient(circle,rgba(126,108,255,0.34),transparent_70%)]"
//                     />

//                     {/* content */}
//                     <div className="relative z-10 text-center">
//                         <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/70 backdrop-blur-md">
//                             <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
//                             Let’s Build
//                         </div>

//                         <h3 className="mx-auto mt-7 max-w-[900px] text-[30px] leading-[1.02] tracking-[-0.04em] text-white md:text-[54px]">
//                             Refresh your brand and get
//                             <br className="hidden md:block" />
//                             <span className="font-light italic text-white/72">
//                                 ready for what’s next.
//                             </span>
//                         </h3>

//                         <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.8] text-white/62 md:text-[16px]">
//                             A modern studio workflow built for speed, clarity, and momentum —
//                             without losing the craft, personality, or premium feel your brand
//                             deserves.
//                         </p>

//                         <div className="mt-9 flex items-center justify-center gap-4">
//                             <a
//                                 href="/about"
//                                 className="rounded-full border border-white/12 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white/88 backdrop-blur-md transition hover:bg-white/[0.10] hover:text-white"
//                             >
//                                 Let’s talk
//                             </a>

//                             {/* <Button>
//                                 View our work
//                             </Button> */}
//                         </div>
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     );
// }








































// import Button from "../ui/Button";
// import Container from "../ui/Container";

// const cubes = [
//     {
//         src: "https://framerusercontent.com/images/aHC1AwKUGzUXSQUHp3sCLEGhZs.png",
//         className:
//             "right-[110px] top-[-30px] w-[150px] md:w-[180px] lg:w-[220px]",
//     },
//     {
//         src: "https://framerusercontent.com/images/1d9YmYOF0Xu4b84WA6F3S81jKU.png",
//         className:
//             "left-[8%] top-[14%] w-[110px] md:w-[140px] lg:w-[170px]",
//     },
//     {
//         src: "https://framerusercontent.com/images/MR5hm9BdcJU9w1QFgj1UkYSwDZs.png",
//         className:
//             "right-[12%] top-[42%] w-[100px] md:w-[130px] lg:w-[155px]",
//     },
//     {
//         src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
//         className:
//             "left-[16%] bottom-[10%] w-[120px] md:w-[150px] lg:w-[180px]",
//     },
//     {
//         src: "https://framerusercontent.com/images/Khs59QbHeEIC7OPTvPLuLPAScwo.png",
//         className:
//             "left-[-40px] bottom-[-36px] w-[110px] md:w-[135px] lg:w-[165px]",
//     },
//     {
//         src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
//         className:
//             "right-[24%] bottom-[-24px] w-[90px] md:w-[110px] lg:w-[130px]",
//     },
// ];

// function CubeField() {
//     return (
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//             {cubes.map((c, i) => (
//                 <img
//                     key={i}
//                     src={c.src}
//                     alt=""
//                     draggable="false"
//                     className={`absolute hidden select-none lg:block ${c.className}`}
//                     style={{
//                         filter: "drop-shadow(0 28px 40px rgba(0,0,0,0.52))",
//                         transform: "translateZ(0)",
//                     }}
//                 />
//             ))}
//         </div>
//     );
// }

// export default function WorkCta() {
//     return (
//         <section className="relative overflow-hidden py-24 md:py-32">
//             {/* full section theme background */}
//             <div className="pointer-events-none absolute inset-0">
//                 {/* top purple glow */}
//                 {/* <div
//                     className="absolute left-1/2 top-[-180px] h-[420px] w-[1100px] -translate-x-1/2 blur-[90px] opacity-75"
//                     style={{
//                         background:
//                             "radial-gradient(circle at center, rgba(162,78,255,0.30), rgba(96,54,255,0.14) 42%, transparent 72%)",
//                     }}
//                 /> */}

//                 {/* center haze */}
//                 <div
//                     className="absolute left-1/2 top-1/2 h-[520px] w-[1200px] -translate-x-1/2 -translate-y-1/2 blur-[120px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle at center, rgba(103,76,255,0.16), transparent 72%)",
//                     }}
//                 />

//                 {/* subtle grid */}
//                 {/* <div
//                     className="absolute inset-0 opacity-[0.05]"
//                     style={{
//                         backgroundImage: `
//               linear-gradient(rgba(140,120,255,0.12) 1px, transparent 1px),
//               linear-gradient(90deg, rgba(140,120,255,0.12) 1px, transparent 1px)
//             `,
//                         backgroundSize: "44px 44px",
//                     }}
//                 /> */}

//                 {/* vignette */}
//                 {/* <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_35%,rgba(255,255,255,0.03),rgba(0,0,0,0.82))]" /> */}
//             </div>

//             <Container>
//                 <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-8 py-16 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-14 md:py-20">
//                     {/* cubes */}
//                     <CubeField />

//                     {/* glow blobs inside CTA */}
//                     <div
//                         className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[900px] -translate-x-1/2 opacity-80 blur-[40px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.52), rgba(120,40,220,0.14) 55%, transparent 75%)",
//                         }}
//                     />

//                     <div
//                         className="pointer-events-none absolute -bottom-32 right-[-100px] h-[360px] w-[360px] opacity-50 blur-[48px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 35% 35%, rgba(120,140,255,0.45), rgba(80,90,255,0.08) 55%, transparent 75%)",
//                         }}
//                     />

//                     <div
//                         className="pointer-events-none absolute -bottom-28 left-[-80px] h-[300px] w-[300px] opacity-40 blur-[44px]"
//                         style={{
//                             background:
//                                 "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.26), transparent 74%)",
//                         }}
//                     />

//                     {/* content */}
//                     <div className="relative z-10 text-center">
//                         <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/70 backdrop-blur-md">
//                             <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
//                             Let’s Build
//                         </div>

//                         <h3 className="mx-auto mt-7 max-w-[900px] text-[30px] leading-[1.02] tracking-[-0.04em] text-white md:text-[54px]">
//                             Refresh your brand and get
//                             <br className="hidden md:block" />
//                             <span className="font-light italic text-white/72">
//                                 ready for what’s next.
//                             </span>
//                         </h3>

//                         <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.8] text-white/62 md:text-[16px]">
//                             A modern studio workflow built for speed, clarity, and momentum —
//                             without losing the craft, personality, or premium feel your brand
//                             deserves.
//                         </p>

//                         <div className="mt-9 flex items-center justify-center gap-4">
//                             <a
//                                 href="/about"
//                                 className="rounded-full border border-white/12 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white/88 backdrop-blur-md transition hover:bg-white/[0.10] hover:text-white"
//                             >
//                                 Let’s talk
//                             </a>

//                             {/* <Button>View our work</Button> */}
//                         </div>
//                     </div>
//                 </div>
//             </Container>
//         </section>
//     );
// }






































import Button from "../ui/Button";
import Container from "../ui/Container";
import { Link } from 'react-router-dom';

const cubes = [
    {
        src: "https://framerusercontent.com/images/aHC1AwKUGzUXSQUHp3sCLEGhZs.png",
        className:
            "right-[18px] top-[8px] w-[64px] sm:right-[34px] sm:top-[0px] sm:w-[84px] md:right-[70px] md:top-[-18px] md:w-[120px] lg:right-[110px] lg:top-[-30px] lg:w-[220px]",
    },
    {
        src: "https://framerusercontent.com/images/1d9YmYOF0Xu4b84WA6F3S81jKU.png",
        className:
            "left-[2%] top-[11%] w-[52px] sm:left-[4%] sm:top-[12%] sm:w-[72px] md:left-[6%] md:top-[13%] md:w-[100px] lg:left-[8%] lg:top-[14%] lg:w-[170px]",
    },
    {
        src: "https://framerusercontent.com/images/MR5hm9BdcJU9w1QFgj1UkYSwDZs.png",
        className:
            "right-[4%] top-[40%] w-[48px] sm:right-[7%] sm:top-[40%] sm:w-[62px] md:right-[10%] md:top-[41%] md:w-[88px] lg:right-[12%] lg:top-[42%] lg:w-[155px]",
    },
    {
        src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
        className:
            "left-[8%] bottom-[11%] w-[56px] sm:left-[10%] sm:bottom-[10%] sm:w-[78px] md:left-[13%] md:bottom-[10%] md:w-[105px] lg:left-[16%] lg:bottom-[10%] lg:w-[180px]",
    },
    {
        src: "https://framerusercontent.com/images/Khs59QbHeEIC7OPTvPLuLPAScwo.png",
        className:
            "left-[-16px] bottom-[-12px] w-[54px] sm:left-[-22px] sm:bottom-[-18px] sm:w-[72px] md:left-[-30px] md:bottom-[-24px] md:w-[96px] lg:left-[-40px] lg:bottom-[-36px] lg:w-[165px]",
    },
    {
        src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
        className:
            "right-[16%] bottom-[-10px] w-[44px] sm:right-[18%] sm:bottom-[-14px] sm:w-[58px] md:right-[21%] md:bottom-[-18px] md:w-[78px] lg:right-[24%] lg:bottom-[-24px] lg:w-[130px]",
    },
];

function CubeField() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {cubes.map((c, i) => (
                <img
                    key={i}
                    src={c.src}
                    alt=""
                    draggable="false"
                    className={`absolute select-none ${c.className}`}
                    style={{
                        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.42))",
                        transform: "translateZ(0)",
                    }}
                />
            ))}
        </div>
    );
}

export default function WorkCta() {
    return (
        <section className="relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-32">
            {/* full section theme background */}
            <div className="pointer-events-none absolute inset-0">
                {/* center haze */}
                <div
                    className="absolute left-1/2 top-1/2 h-[280px] w-[92%] -translate-x-1/2 -translate-y-1/2 blur-[70px] opacity-30 sm:h-[360px] sm:w-[95%] sm:blur-[90px] md:h-[440px] md:w-[1100px] md:blur-[110px] lg:h-[520px] lg:w-[1200px] lg:blur-[120px]"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(103,76,255,0.16), transparent 72%)",
                    }}
                />
            </div>

            <Container>
                <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] md:rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-16 lg:px-14 lg:py-20 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                    {/* cubes */}
                    <CubeField />

                    {/* glow blobs inside CTA */}
                    <div
                        className="pointer-events-none absolute -top-20 left-1/2 h-[220px] w-[92%] -translate-x-1/2 opacity-75 blur-[28px] sm:-top-24 sm:h-[280px] sm:w-[95%] sm:blur-[32px] md:-top-28 md:h-[340px] md:w-[760px] md:blur-[36px] lg:-top-36 lg:h-[420px] lg:w-[900px] lg:blur-[40px]"
                        style={{
                            background:
                                "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.52), rgba(120,40,220,0.14) 55%, transparent 75%)",
                        }}
                    />

                    <div
                        className="pointer-events-none absolute -bottom-16 right-[-40px] h-[180px] w-[180px] opacity-45 blur-[28px] sm:-bottom-20 sm:right-[-55px] sm:h-[220px] sm:w-[220px] sm:blur-[34px] md:-bottom-24 md:right-[-75px] md:h-[280px] md:w-[280px] md:blur-[40px] lg:-bottom-32 lg:right-[-100px] lg:h-[360px] lg:w-[360px] lg:blur-[48px]"
                        style={{
                            background:
                                "radial-gradient(circle at 35% 35%, rgba(120,140,255,0.45), rgba(80,90,255,0.08) 55%, transparent 75%)",
                        }}
                    />

                    <div
                        className="pointer-events-none absolute -bottom-14 left-[-30px] h-[150px] w-[150px] opacity-35 blur-[26px] sm:-bottom-16 sm:left-[-40px] sm:h-[180px] sm:w-[180px] sm:blur-[30px] md:-bottom-20 md:left-[-55px] md:h-[230px] md:w-[230px] md:blur-[36px] lg:-bottom-28 lg:left-[-80px] lg:h-[300px] lg:w-[300px] lg:blur-[44px]"
                        style={{
                            background:
                                "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.26), transparent 74%)",
                        }}
                    />

                    {/* content */}
                    <div className="relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.24em]">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                            Let’s Build
                        </div>

                        <h3 className="mx-auto mt-5 max-w-[900px] text-[26px] leading-[1.04] tracking-[-0.04em] text-white sm:mt-6 sm:text-[34px] md:mt-7 md:text-[44px] lg:text-[54px] lg:leading-[1.02]">
                            Refresh your brand and get
                            <br className="hidden md:block" />
                            <span className="font-light italic text-white/72">
                                ready for what’s next.
                            </span>
                        </h3>

                        <p className="mx-auto mt-4 max-w-[300px] text-[14px] leading-[1.7] text-white/62 sm:mt-5 sm:max-w-[520px] sm:text-[15px] md:max-w-2xl md:text-[16px] md:leading-[1.8]">
                            A modern studio workflow built for speed, clarity, and momentum —
                            without losing the craft, personality, or premium feel your brand
                            deserves.
                        </p>

                        <div className="mt-7 flex items-center justify-center gap-3 sm:mt-8 sm:gap-4 md:mt-9">
                            <Link
                                to="/contact"
                                className="rounded-full border border-white/12 bg-white/[0.06] px-5 py-2.5 text-[13px] font-medium text-white/88 backdrop-blur-md transition hover:bg-white/[0.10] hover:text-white sm:px-6 sm:py-3 sm:text-sm"
                            >
                                Let’s talk
                            </Link>

                            {/* <Button>View our work</Button> */}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}