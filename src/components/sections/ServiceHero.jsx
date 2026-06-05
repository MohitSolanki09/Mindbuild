// import React from "react";
// import { motion } from "framer-motion";

// /* ---------- UI / UX VECTOR ---------- */
// function UIUXVector() {
//     return (
//         <svg
//             viewBox="0 0 24 24"
//             className="w-10 h-10 text-white/85"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//         >
//             <rect x="3" y="4" width="18" height="14" rx="2" />
//             <line x1="3" y1="9" x2="21" y2="9" />
//             <circle cx="7" cy="6.5" r="0.6" fill="currentColor" />
//             <circle cx="9" cy="6.5" r="0.6" fill="currentColor" />
//             <circle cx="11" cy="6.5" r="0.6" fill="currentColor" />
//             <rect x="5" y="11" width="6" height="4" rx="1" />
//             <rect x="13" y="11" width="6" height="4" rx="1" />
//         </svg>
//     );
// }

// /* ---------- DEV VECTOR ---------- */
// function DevVector() {
//     return (
//         <svg
//             viewBox="0 0 24 24"
//             className="w-10 h-10 text-white/85"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//         >
//             <rect x="3" y="4" width="18" height="14" rx="2" />
//             <path d="M9 15L6 12L9 9" />
//             <path d="M15 9L18 12L15 15" />
//         </svg>
//     );
// }

// /* ---------- SERVICE HERO ---------- */
// export default function ServiceHero() {
//     // Variants for the text reveal
//     const textReveal = {
//         hidden: { y: "100%" },
//         visible: {
//             y: 0,
//             transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
//         }
//     };

//     return (
//         <section className="relative py-28 md:py-36 overflow-hidden">
//             <div className="relative mx-auto max-w-[1400px] px-6 text-center">

//                 {/* top tag */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 uppercase"
//                 >
//                     <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
//                     OUR SERVICES
//                 </motion.div>

//                 {/* heading */}
//                 <h1 className="mt-10 text-[42px] sm:text-[64px] md:text-[88px] lg:text-[88px] leading-[0.95] tracking-[-0.05em] text-white font-medium">

//                     <span className="inline-block overflow-hidden align-bottom">
//                         <motion.span
//                             className="inline-block"
//                             initial="hidden"
//                             whileInView="visible"
//                             viewport={{ once: true }}
//                             variants={textReveal}
//                         >
//                             Turning
//                         </motion.span>
//                     </span>

//                     {/* floating cards */}
//                     <span className="relative inline-flex items-center mx-4 align-middle">
//                         {/* UI/UX CARD */}
//                         <motion.span
//                             initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
//                             whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
//                             viewport={{ once: true }}
//                             transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
//                             className="relative flex items-center justify-center h-[78px] w-[78px] sm:h-[96px] sm:w-[96px] md:h-[110px] md:w-[110px] rounded-[24px] border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
//                         >
//                             <span className="absolute inset-0 rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_60%)]" />
//                             <UIUXVector />
//                         </motion.span>

//                         {/* DEV CARD */}
//                         <motion.span
//                             initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
//                             whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
//                             viewport={{ once: true }}
//                             transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
//                             className="relative flex items-center justify-center -ml-4 h-[78px] w-[78px] sm:h-[96px] sm:w-[96px] md:h-[110px] md:w-[110px] rounded-[24px] border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
//                         >
//                             <span className="absolute inset-0 rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_60%)]" />
//                             <DevVector />
//                         </motion.span>

//                         {/* arrow */}
//                         <motion.span
//                             initial={{ opacity: 0, scale: 0 }}
//                             whileInView={{ opacity: 1, scale: 1 }}
//                             viewport={{ once: true }}
//                             transition={{ delay: 0.9 }}
//                             className="absolute -top-8 left-1/2 -translate-x-1/2 text-white/80 text-[28px] md:text-[34px]"
//                         >
//                             ↷
//                         </motion.span>
//                     </span>

//                     <span className="inline-block overflow-hidden align-bottom">
//                         <motion.span
//                             className="inline-block"
//                             initial="hidden"
//                             whileInView="visible"
//                             viewport={{ once: true }}
//                             transition={{ delay: 0.2 }}
//                             variants={textReveal}
//                         >
//                             Ideas into
//                         </motion.span>
//                     </span>

//                     <br />

//                     <span className="inline-block overflow-hidden pb-2">
//                         <motion.span
//                             className="block text-white/95"
//                             initial="hidden"
//                             whileInView="visible"
//                             viewport={{ once: true }}
//                             transition={{ delay: 0.4 }}
//                             variants={textReveal}
//                         >
//                             Popular Brands
//                         </motion.span>
//                     </span>
//                 </h1>

//                 {/* description */}
//                 <motion.p
//                     initial={{ opacity: 0 }}
//                     whileInView={{ opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: 1, duration: 1 }}
//                     className="mt-8 max-w-[760px] mx-auto text-[18px] md:text-[20px] leading-relaxed text-white/70"
//                 >
//                     Transforming ideas into elegant, user-centered digital experiences
//                     with purpose and precision.
//                 </motion.p>

//             </div>
//         </section>
//     );
// }



































import React from "react";
import { motion } from "framer-motion";

/* ---------- UI / UX VECTOR ---------- */
function UIUXVector() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-white/85"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <circle cx="7" cy="6.5" r="0.6" fill="currentColor" />
            <circle cx="9" cy="6.5" r="0.6" fill="currentColor" />
            <circle cx="11" cy="6.5" r="0.6" fill="currentColor" />
            <rect x="5" y="11" width="6" height="4" rx="1" />
            <rect x="13" y="11" width="6" height="4" rx="1" />
        </svg>
    );
}

/* ---------- DEV VECTOR ---------- */
function DevVector() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-white/85"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M9 15L6 12L9 9" />
            <path d="M15 9L18 12L15 15" />
        </svg>
    );
}

/* ---------- SERVICE HERO ---------- */
export default function ServiceHero() {
    const textReveal = {
        hidden: { y: "100%" },
        visible: {
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <section className="relative overflow-hidden pt-36 sm:py-20 md:py-28 lg:py-36">
            <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 text-center">
                {/* top tag */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] tracking-[0.18em] text-white/70 uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.22em]"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                    OUR SERVICES
                </motion.div>

                {/* heading */}
                <h1 className="mt-7 sm:mt-8 md:mt-10 text-[30px] sm:text-[44px] md:text-[88px] lg:text-[88px] leading-[0.96] md:leading-[0.95] tracking-[-0.05em] text-white font-medium">
                    <span className="inline-block overflow-hidden align-bottom">
                        <motion.span
                            className="inline-block"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={textReveal}
                        >
                            Turning
                        </motion.span>
                    </span>

                    {/* floating cards */}
                    <span className="relative mx-1 inline-flex items-center align-middle sm:mx-2 md:mx-4">
                        {/* UI/UX CARD */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                            className="relative flex h-[52px] w-[52px] sm:h-[68px] sm:w-[68px] md:h-[110px] md:w-[110px] items-center justify-center rounded-[16px] sm:rounded-[20px] md:rounded-[24px] border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
                        >
                            <span className="absolute inset-0 rounded-[16px] sm:rounded-[20px] md:rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_60%)]" />
                            <UIUXVector />
                        </motion.span>

                        {/* DEV CARD */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                            className="relative -ml-3 flex h-[52px] w-[52px] sm:-ml-3 sm:h-[68px] sm:w-[68px] md:-ml-4 md:h-[110px] md:w-[110px] items-center justify-center rounded-[16px] sm:rounded-[20px] md:rounded-[24px] border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
                        >
                            <span className="absolute inset-0 rounded-[16px] sm:rounded-[20px] md:rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.15),transparent_60%)]" />
                            <DevVector />
                        </motion.span>

                        {/* arrow */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.9 }}
                            className="absolute -top-4 left-1/2 -translate-x-1/2 text-[16px] sm:-top-5 sm:text-[20px] md:-top-8 md:text-[34px] text-white/80"
                        >
                            ↷
                        </motion.span>
                    </span>

                    <span className="inline-block overflow-hidden align-bottom">
                        <motion.span
                            className="inline-block"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            variants={textReveal}
                        >
                            Ideas into
                        </motion.span>
                    </span>

                    <br />

                    <span className="inline-block overflow-hidden pb-2">
                        <motion.span
                            className="block text-white/95"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            variants={textReveal}
                        >
                            Popular Brands
                        </motion.span>
                    </span>
                </h1>

                {/* description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mx-auto mt-6 max-w-[320px] text-[15px] leading-[1.65] text-white/70 sm:mt-7 sm:max-w-[560px] sm:text-[17px] md:mt-8 md:max-w-[760px] md:text-[20px] md:leading-relaxed"
                >
                    Transforming ideas into elegant, user-centered digital experiences
                    with purpose and precision.
                </motion.p>
            </div>
        </section>
    );
}