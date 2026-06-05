// import React, { useRef, useState } from "react";
// import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";

// const items = [
//     "Creative Vision",
//     "Professionalism",
//     "Passion",
//     "Adaptability",
// ];

// export default function ServiceTraitsSection() {
//     const ref = useRef(null);
//     const [active, setActive] = useState(0);

//     const { scrollYProgress } = useScroll({
//         target: ref,
//         offset: ["start start", "end end"],
//     });

//     // Map scroll progress to the index of our items
//     useMotionValueEvent(scrollYProgress, "change", (v) => {
//         const index = Math.min(Math.floor(v * items.length), items.length - 1);
//         setActive(index);
//     });

//     return (
//         <section ref={ref} className="relative h-[400vh] text-white">
//             <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">

//                 {/* Heading */}
//                 <div className="mb-12 text-center">
//                     <p className="text-xl md:text-5xl font-light tracking-tight text-white/700 mb-12">
//                         What you will find in us
//                     </p>
//                 </div>

//                 {/* Stack Container */}
//                 <div className="relative flex h-[250px] w-full max-w-[900px] items-center justify-center px-4">

//                     {/* Background Ghost Cards (The "Deck" effect) */}
//                     <GhostCard rotation={-6} offset={-10} delay={0} progress={scrollYProgress} />
//                     <GhostCard rotation={4} offset={5} delay={0.1} progress={scrollYProgress} />
//                     <GhostCard rotation={-2} offset={0} delay={0.2} progress={scrollYProgress} />

//                     {/* Main Active Card */}
//                     <AnimatePresence mode="wait">
//                         <motion.div
//                             key={active}
//                             initial={{ y: 20, opacity: 0, scale: 0.95 }}
//                             animate={{ y: 0, opacity: 1, scale: 1 }}
//                             exit={{ y: -20, opacity: 0, scale: 1.05 }}
//                             transition={{ duration: 0.4, ease: "easeOut" }}
//                             className="absolute inset-0 z-10 flex items-center justify-center rounded-xl border border-white/30 bg-white/5 backdrop-blur-md"
//                         >
//                             <h3 className="text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl">
//                                 {items[active]}
//                             </h3>
//                         </motion.div>
//                     </AnimatePresence>
//                 </div>             
//             </div>
//         </section>
//     );
// }

// function GhostCard({ rotation, offset, progress }) {
//     // Subtly shift rotation as user scrolls to give a "fluid" deck feel
//     const dynamicRotate = useTransform(progress, [0, 1], [rotation, rotation * -1.5]);

//     return (
//         <motion.div
//             style={{ rotate: dynamicRotate, y: offset }}
//             className="absolute inset-0 rounded-xl border border-white/20 bg-transparent"
//         />
//     );
// }
























import React, { useRef, useState } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
    AnimatePresence,
} from "framer-motion";

const items = [
    "Creative Vision",
    "Professionalism",
    "Passion",
    "Adaptability",
];

export default function ServiceTraitsSection() {
    const ref = useRef(null);
    const [active, setActive] = useState(0);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const index = Math.min(Math.floor(v * items.length), items.length - 1);
        setActive(index);
    });

    return (
        <section ref={ref} className="relative h-[320vh] sm:h-[360vh] md:h-[400vh] text-white">
            <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6">
                {/* Heading */}
                <div className="mb-8 sm:mb-10 md:mb-12 text-center">
                    <p className="text-[20px] sm:text-[32px] md:text-5xl font-light tracking-tight text-white/70">
                        What you will find in us
                    </p>
                </div>

                {/* Stack Container */}
                <div className="relative flex h-[180px] sm:h-[210px] md:h-[250px] w-full max-w-[900px] items-center justify-center px-2 sm:px-4">
                    {/* Background Ghost Cards */}
                    <GhostCard rotation={-6} offset={-10} progress={scrollYProgress} />
                    <GhostCard rotation={4} offset={5} progress={scrollYProgress} />
                    <GhostCard rotation={-2} offset={0} progress={scrollYProgress} />

                    {/* Main Active Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ y: 20, opacity: 0, scale: 0.95 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ y: -20, opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute inset-0 z-10 flex items-center justify-center rounded-xl border border-white/30 bg-white/5 backdrop-blur-md"
                        >
                            <h3 className="px-4 text-center text-[28px] font-bold tracking-tighter sm:text-5xl md:text-7xl">
                                {items[active]}
                            </h3>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

function GhostCard({ rotation, offset, progress }) {
    const dynamicRotate = useTransform(progress, [0, 1], [rotation, rotation * -1.5]);

    return (
        <motion.div
            style={{ rotate: dynamicRotate, y: offset }}
            className="absolute inset-0 rounded-xl border border-white/20 bg-transparent"
        />
    );
}