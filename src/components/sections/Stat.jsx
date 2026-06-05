// import stat from '../../../public/assets/images/ai_stat.png'

// export default function Stat() {
//     return (
//         <section className="relative py-20 md:py-28">
//             {/* top + bottom blur bands (the effect you pointed) */}
//             <div className="pointer-events-none absolute inset-x-0 top-0 h-44 juno-band-top" />
//             <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 juno-band-bottom" />

//             <div className="mx-auto max-w-[1200px] px-6">
//                 <div className="juno-stat-cards">
//                     {/* LEFT: photo */}
//                     <div className="juno-stat-photo">
//                         <img
//                             src={stat}
//                             alt="Client"
//                             className="h-[400px] w-full object-cover"
//                             draggable={false}
//                         />

//                         {/* logo overlay */}
//                         {/* <div className="juno-stat-logo">
//                             <img
//                                 src={stat}
//                                 alt="Logo"
//                                 className="h-full w-full object-contain"
//                                 draggable={false}
//                             />
//                         </div> */}
//                     </div>

//                     {/* RIGHT: content */}
//                     <div className="juno-stat-content">
//                         <p className="juno-stat-quote">
//                             “FROM THE INITIAL CONSULTATION TO FINAL DEPLOYMENT, THEIR TECHNICAL EXPERTISE WAS CLEAR. OUR NEW PLATFORM IS FAST, RESPONSIVE, AND EXACTLY WHAT WE ENVISIONED„
//                         </p>

//                         {/* bottom client row */}
//                         <div className="juno-stat-client">
//                             <div className="juno-stat-avatar">
//                                 <img
//                                     src="https://framerusercontent.com/images/FKBsQkIhTss8u1zfa9WkaPQo8.png"
//                                     alt="John Morales"
//                                     className="h-full w-full object-cover filter brightness-0 invert"
//                                     draggable={false}
//                                 />
//                             </div>

//                             <div className="leading-tight">
//                                 <div className="juno-stat-name">THE MINDBUILD MANIFESTO</div>
//                                 <div className="juno-stat-role">CRAFTING DIGITAL PERFECTION SINCE 2025</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }











import stat from '../../../public/assets/images/ai_stat.png'

export default function Stat() {
    return (
        <section className="relative py-16 sm:py-20 md:py-28">
            {/* top + bottom blur bands */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-44 juno-band-top" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 juno-band-bottom" />

            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
                {/* =========================
                    DESKTOP / TABLET VERSION
                ========================= */}
                <div className="hidden md:block">
                    <div className="juno-stat-cards">
                        {/* LEFT: photo */}
                        <div className="juno-stat-photo">
                            <img
                                src={stat}
                                alt="Client"
                                className="h-[400px] w-full object-cover"
                                draggable={false}
                            />

                            {/* logo overlay */}
                            {/* <div className="juno-stat-logo">
                                <img
                                    src={stat}
                                    alt="Logo"
                                    className="h-full w-full object-contain"
                                    draggable={false}
                                />
                            </div> */}
                        </div>

                        {/* RIGHT: content */}
                        <div className="juno-stat-content">
                            <p className="juno-stat-quote">
                                “FROM THE INITIAL CONSULTATION TO FINAL DEPLOYMENT, THEIR TECHNICAL EXPERTISE WAS CLEAR. OUR NEW PLATFORM IS FAST, RESPONSIVE, AND EXACTLY WHAT WE ENVISIONED„
                            </p>

                            {/* bottom client row */}
                            <div className="juno-stat-client">
                                <div className="juno-stat-avatar">
                                    <img
                                        src="https://framerusercontent.com/images/FKBsQkIhTss8u1zfa9WkaPQo8.png"
                                        alt="John Morales"
                                        className="h-full w-full object-cover filter brightness-0 invert"
                                        draggable={false}
                                    />
                                </div>

                                <div className="leading-tight">
                                    <div className="juno-stat-name">
                                        THE MINDBUILD MANIFESTO
                                    </div>
                                    <div className="juno-stat-role">
                                        CRAFTING DIGITAL PERFECTION SINCE 2025
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* =========================
                    MOBILE ONLY VERSION
                ========================= */}
                <div className="block md:hidden">
                    <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                        {/* image */}
                        <div className="overflow-hidden">
                            <img
                                src={stat}
                                alt="Client"
                                className="h-[240px] w-full object-cover"
                                draggable={false}
                            />
                        </div>

                        {/* content */}
                        <div className="px-4 py-5">
                            <p className="text-[0.98rem] leading-[1.28] tracking-[-0.01em] text-white">
                                “FROM THE INITIAL CONSULTATION TO FINAL DEPLOYMENT, THEIR TECHNICAL EXPERTISE WAS CLEAR. OUR NEW PLATFORM IS FAST, RESPONSIVE, AND EXACTLY WHAT WE ENVISIONED„
                            </p>

                            {/* bottom client row */}
                            <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04]">
                                    <img
                                        src="https://framerusercontent.com/images/FKBsQkIhTss8u1zfa9WkaPQo8.png"
                                        alt="John Morales"
                                        className="h-full w-full object-cover brightness-0 invert"
                                        draggable={false}
                                    />
                                </div>

                                <div className="min-w-0 flex-1 leading-tight">
                                    <div className="text-[0.68rem] font-medium uppercase tracking-[0.13em] text-white">
                                        THE MINDBUILD MANIFESTO
                                    </div>
                                    <div className="mt-1 text-[0.58rem] uppercase leading-[1.35] tracking-[0.1em] text-white/65">
                                        CRAFTING DIGITAL PERFECTION SINCE 2025
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}