// import { motion, AnimatePresence } from "framer-motion";

// export default function GlassSplit({ isTransitioning }) {
//     const transition = { duration: 0.95, ease: [0.22, 1, 0.36, 1] };

//     return (
//         <AnimatePresence mode="wait">
//             {isTransitioning && (
//                 <motion.div className="fixed inset-0 z-[600] pointer-events-none">

//                     {/* TOP PANEL GROUP */}
//                     <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden">
//                         <motion.div
//                             className="absolute inset-0 bg-violet-500/10"
//                             initial={{ y: "-100%" }}
//                             animate={{ y: "0%" }}
//                             exit={{ y: "-100%" }}
//                             transition={{ ...transition, delay: 0.03 }}
//                         />
//                         <motion.div
//                             className="absolute inset-0 bg-[#050816] border-b border-white/10"
//                             initial={{ y: "-100%" }}
//                             animate={{ y: "0%" }}
//                             exit={{ y: "-100%" }}
//                             transition={transition}
//                         />
//                     </div>

//                     {/* BOTTOM PANEL GROUP */}
//                     <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden">
//                         <motion.div
//                             className="absolute inset-0 bg-cyan-400/10"
//                             initial={{ y: "100%" }}
//                             animate={{ y: "0%" }}
//                             exit={{ y: "100%" }}
//                             transition={{ ...transition, delay: 0.03 }}
//                         />
//                         <motion.div
//                             className="absolute inset-0 bg-[#050816] border-t border-white/10"
//                             initial={{ y: "100%" }}
//                             animate={{ y: "0%" }}
//                             exit={{ y: "100%" }}
//                             transition={transition}
//                         />
//                     </div>

//                     {/* CONTENT LAYER */}
//                     <div className="absolute inset-0 flex flex-col items-center justify-center">
//                         <div className="overflow-hidden py-2">
//                             {/* <motion.h2
//                                 className="text-white text-5xl md:text-7xl font-black italic tracking-tighter"
//                                 initial={{ y: 24, opacity: 0, scale: 0.96 }}
//                                 animate={{ y: 0, opacity: 1, scale: 1 }}
//                                 exit={{ y: -16, opacity: 0, scale: 1.02 }}
//                                 transition={{ delay: 0.22, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//                                 style={{
//                                     textShadow:
//                                         "0 0 20px rgba(168,85,247,0.18), 0 0 40px rgba(59,130,246,0.12)",
//                                 }}
//                             >
//                                 MINDBUILD
//                             </motion.h2> */}
//                             <motion.h2
//                                 className="relative text-white text-[4vw] md:text-[6vw] font-black italic tracking-tighter leading-none select-none"
//                                 initial={{ y: 60, opacity: 0, skewY: 6 }}
//                                 animate={{
//                                     y: 0,
//                                     opacity: 1,
//                                     skewY: 0,
//                                     filter: [
//                                         "drop-shadow(0 0 0px rgba(168,85,247,0))",
//                                         "drop-shadow(0 0 30px rgba(168,85,247,0.35))",
//                                         "drop-shadow(0 0 15px rgba(59,130,246,0.2))"
//                                     ]
//                                 }}
//                                 exit={{ y: -40, opacity: 0, skewY: -3, scale: 1.05 }}
//                                 transition={{
//                                     delay: 0.2,
//                                     duration: 0.8,
//                                     ease: [0.22, 1, 0.36, 1]
//                                 }}
//                                 style={{
//                                     width: "100vw",
//                                     textAlign: "center",
//                                     textTransform: "uppercase",
//                                     // The "D-Cut" Stencil Style
//                                     WebkitTextStroke: "1px rgba(255,255,255,0.1)",
//                                     background: "linear-gradient(to right, #fff, #a855f7, #3b82f6, #fff)",
//                                     WebkitBackgroundClip: "text",
//                                     backgroundSize: "200% auto",
//                                 }}
//                             >
//                                 MINDBUILD
//                             </motion.h2>
//                         </div>

//                         <motion.div
//                             className="h-[2px] bg-gradient-to-r from-violet-400 via-cyan-400 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.35)]"
//                             initial={{ scaleX: 0, opacity: 0 }}
//                             animate={{ scaleX: 1, opacity: 1 }}
//                             exit={{ scaleX: 0.85, opacity: 0 }}
//                             transition={{ delay: 0.32, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//                             style={{ width: "200px", transformOrigin: "center" }}
//                         />
//                     </div>

//                     {/* SCANLINE OVERLAY */}
//                     <motion.div
//                         className="absolute inset-0 z-[601] pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(255,255,255,0.03)_50%),linear-gradient(90deg,rgba(168,85,247,0.03),rgba(59,130,246,0.015),rgba(255,255,255,0.02))]"
//                         style={{ backgroundSize: "100% 2px, 3px 100%" }}
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 0.12 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.4 }}
//                     />

//                     {/* SOFT CENTER GLOW */}
//                     <motion.div
//                         className="absolute inset-0 flex items-center justify-center pointer-events-none"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.5 }}
//                     >
//                         <motion.div
//                             className="h-[280px] w-[280px] rounded-full blur-[90px]"
//                             style={{
//                                 background:
//                                     "radial-gradient(circle, rgba(168,85,247,0.18), rgba(59,130,246,0.12), transparent 72%)",
//                             }}
//                             initial={{ scale: 0.9 }}
//                             animate={{ scale: 1.08 }}
//                             exit={{ scale: 1.15 }}
//                             transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//                         />
//                     </motion.div>

//                 </motion.div>
//             )}
//         </AnimatePresence>
//     );
// }


























































import { motion, AnimatePresence } from "framer-motion";

export default function GlassSplit({ isTransitioning }) {
    const transition = { duration: 0.95, ease: [0.22, 1, 0.36, 1] };

    return (
        <AnimatePresence mode="wait" initial={false}>
            {isTransitioning && (
                <motion.div
                    className="fixed inset-0 z-[600] pointer-events-none"
                    initial={false}
                >

                    {/* TOP PANEL GROUP */}
                    <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden">
                        <motion.div
                            className="absolute inset-0 bg-violet-500/10"
                            initial={{ y: "-100%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: "-100%" }}
                            transition={{ ...transition, delay: 0.03 }}
                        />
                        <motion.div
                            className="absolute inset-0 bg-[#050816] border-b border-white/10"
                            initial={{ y: "-100%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: "-100%" }}
                            transition={transition}
                        />
                    </div>

                    {/* BOTTOM PANEL GROUP */}
                    <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden">
                        <motion.div
                            className="absolute inset-0 bg-cyan-400/10"
                            initial={{ y: "100%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: "100%" }}
                            transition={{ ...transition, delay: 0.03 }}
                        />
                        <motion.div
                            className="absolute inset-0 bg-[#050816] border-t border-white/10"
                            initial={{ y: "100%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: "100%" }}
                            transition={transition}
                        />
                    </div>

                    {/* CONTENT LAYER */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="overflow-hidden py-2">
                            <motion.h2
                                className="relative text-white text-[4vw] md:text-[6vw] font-black italic tracking-tighter leading-none select-none"
                                initial={{ y: 60, opacity: 0, skewY: 6 }}
                                animate={{
                                    y: 0,
                                    opacity: 1,
                                    skewY: 0,
                                    filter: [
                                        "drop-shadow(0 0 0px rgba(168,85,247,0))",
                                        "drop-shadow(0 0 30px rgba(168,85,247,0.35))",
                                        "drop-shadow(0 0 15px rgba(59,130,246,0.2))"
                                    ]
                                }}
                                exit={{ y: -40, opacity: 0, skewY: -3, scale: 1.05 }}
                                transition={{
                                    delay: 0.2,
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                                style={{
                                    width: "100vw",
                                    textAlign: "center",
                                    textTransform: "uppercase",
                                    WebkitTextStroke: "1px rgba(255,255,255,0.1)",
                                    background: "linear-gradient(to right, #fff, #a855f7, #3b82f6, #fff)",
                                    WebkitBackgroundClip: "text",
                                    backgroundSize: "200% auto",
                                }}
                            >
                                MINDBUILD
                            </motion.h2>
                        </div>

                        <motion.div
                            className="h-[2px] bg-gradient-to-r from-violet-400 via-cyan-400 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.35)]"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            exit={{ scaleX: 0.85, opacity: 0 }}
                            transition={{ delay: 0.32, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            style={{ width: "200px", transformOrigin: "center" }}
                        />
                    </div>

                    {/* SCANLINE OVERLAY */}
                    <motion.div
                        className="absolute inset-0 z-[601] pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(255,255,255,0.03)_50%),linear-gradient(90deg,rgba(168,85,247,0.03),rgba(59,130,246,0.015),rgba(255,255,255,0.02))]"
                        style={{ backgroundSize: "100% 2px, 3px 100%" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.12 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    />

                    {/* SOFT CENTER GLOW */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="h-[280px] w-[280px] rounded-full blur-[90px]"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(168,85,247,0.18), rgba(59,130,246,0.12), transparent 72%)",
                            }}
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1.08 }}
                            exit={{ scale: 1.15 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </motion.div>

                </motion.div>
            )}
        </AnimatePresence>
    );
}