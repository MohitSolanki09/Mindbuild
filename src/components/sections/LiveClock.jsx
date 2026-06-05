// import { useEffect, useMemo, useState } from "react";
// import { motion } from "framer-motion";

// // Fixed 5x7 Dot Matrix Map (Optimized for consistent height)
// const DOT_MAP = {
//     "0": [0x1f, 0x11, 0x11, 0x11, 0x1f],
//     "1": [0x00, 0x00, 0x1f, 0x00, 0x00],
//     "2": [0x1d, 0x15, 0x15, 0x15, 0x17],
//     "3": [0x11, 0x15, 0x15, 0x15, 0x1f],
//     "4": [0x07, 0x04, 0x04, 0x04, 0x1f],
//     "5": [0x17, 0x15, 0x15, 0x15, 0x1d],
//     "6": [0x1f, 0x15, 0x15, 0x15, 0x1d],
//     "7": [0x01, 0x01, 0x01, 0x01, 0x1f],
//     "8": [0x1f, 0x15, 0x15, 0x15, 0x1f],
//     "9": [0x17, 0x15, 0x15, 0x15, 0x1f],
//     ":": [0x00, 0x0a, 0x00, 0x0a, 0x00], // Adjusted for centering
// };

// function DotDigit({ char, activeClass = "bg-white" }) {
//     const pattern = DOT_MAP[char] || [];
//     return (
//         <div className="flex gap-[3px] sm:gap-[4px]">
//             {pattern.map((col, i) => (
//                 <div key={i} className="flex flex-col gap-[3px] sm:gap-[4px]">
//                     {[...Array(5)].map((_, j) => (
//                         <span
//                             key={j}
//                             className={`h-[4px] w-[4px] rounded-full transition-all duration-300 sm:h-[5px] sm:w-[5px] ${(col >> j) & 1 ? `${activeClass} shadow-sm` : "bg-white/5"
//                                 }`}
//                         />
//                     ))}
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default function PerfectDotClock() {
//     const [now, setNow] = useState(new Date());

//     useEffect(() => {
//         // RequestAnimationFrame for silky smooth motion
//         const timer = setInterval(() => setNow(new Date()), 1000);
//         return () => clearInterval(timer);
//     }, []);

//     const { hours, minutes, date, day } = useMemo(() => {
//         const h = String(now.getHours()).padStart(2, '0');
//         const m = String(now.getMinutes()).padStart(2, '0');
//         const d = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
//         const dy = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
//         return { hours: h, minutes: m, date: d, day: dy };
//     }, [now]);

//     // Smoother rotation angles
//     const secondDeg = now.getSeconds() * 6;
//     const minuteDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
//     const hourDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;

//     return (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="relative w-fit overflow-hidden rounded-[30px] border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 backdrop-blur-xl shadow-2xl -left-[133px]"
//         >
//             {/* Background Accents */}
//             < div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.15),transparent_50%)]" />

//             <div className="relative z-10 flex flex-col sm:flex-row items-center gap-10">
//                 {/* Analog Section */}
//                 <div className="relative h-[120px] w-[120px] shrink-0 rounded-full bg-[#e5e5e5] shadow-inner">
//                     {/* Tick Markers */}
//                     {[0, 90, 180, 270].map((deg) => (
//                         <div key={deg} className="absolute inset-2.5" style={{ transform: `rotate(${deg}deg)` }}>
//                             <div className="mx-auto h-2 w-2 rounded-full bg-black/20" />
//                         </div>
//                     ))}

//                     {/* Precise Center-Anchored Hands */}
//                     <div className="absolute inset-0 flex items-center justify-center">
//                         {/* Hour */}
//                         <motion.div
//                             animate={{ rotate: hourDeg }}
//                             className="absolute w-1.5 h-10 bg-[#1a1a1a] rounded-full origin-bottom mb-10"
//                         />
//                         {/* Minute */}
//                         <motion.div
//                             animate={{ rotate: minuteDeg }}
//                             className="absolute w-1 h-14 bg-[#1a1a1a]/70 rounded-full origin-bottom mb-14"
//                         />
//                         {/* Second */}
//                         <motion.div
//                             animate={{ rotate: secondDeg }}
//                             className="absolute w-[2px] h-15 bg-[#ff640a] origin-bottom mb-15"
//                         />
//                         {/* Hub */}
//                         <div className="z-10 h-3.5 w-3.5 rounded-full bg-[#1a1a1a] border-2 border-white/20" />
//                     </div>
//                 </div>

//                 {/* Digital Section */}
//                 <div className="flex flex-col">
//                     <div className="mb-4 flex items-center gap-2">
//                         <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
//                         <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">India // Live</span>
//                     </div>

//                     <div className="flex items-center gap-4">
//                         <div className="flex gap-2">
//                             <DotDigit char={hours[0]} activeClass="bg-[#ff640a]" />
//                             <DotDigit char={hours[1]} activeClass="bg-[#ff640a]" />
//                         </div>
//                         <DotDigit char=":" activeClass="bg-[#ff640a] opacity-50" />
//                         <div className="flex gap-2">
//                             <DotDigit char={minutes[0]} activeClass="bg-white" />
//                             <DotDigit char={minutes[1]} activeClass="bg-white" />
//                         </div>
//                     </div>

//                     <div className="mt-6 flex items-center justify-between text-[11px] font-mono tracking-[0.2em] text-white/50">
//                         <span>{date}</span>
//                         <span>{day}</span>
//                     </div>

//                     <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
//                     <span className="mt-3 text-[9px] uppercase tracking-[0.4em] text-white/20">Design Studio</span>
//                 </div>
//             </div>
//         </motion.div >
//     );
// }







































import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

// Fixed 5x7 Dot Matrix Map (Optimized for consistent height)
const DOT_MAP = {
    "0": [0x1f, 0x11, 0x11, 0x11, 0x1f],
    "1": [0x00, 0x00, 0x1f, 0x00, 0x00],
    "2": [0x1d, 0x15, 0x15, 0x15, 0x17],
    "3": [0x11, 0x15, 0x15, 0x15, 0x1f],
    "4": [0x07, 0x04, 0x04, 0x04, 0x1f],
    "5": [0x17, 0x15, 0x15, 0x15, 0x1d],
    "6": [0x1f, 0x15, 0x15, 0x15, 0x1d],
    "7": [0x01, 0x01, 0x01, 0x01, 0x1f],
    "8": [0x1f, 0x15, 0x15, 0x15, 0x1f],
    "9": [0x17, 0x15, 0x15, 0x15, 0x1f],
    ":": [0x00, 0x0a, 0x00, 0x0a, 0x00],
};

function DotDigit({ char, activeClass = "bg-white" }) {
    const pattern = DOT_MAP[char] || [];
    return (
        <div className="flex gap-[3px] sm:gap-[4px]">
            {pattern.map((col, i) => (
                <div key={i} className="flex flex-col gap-[3px] sm:gap-[4px]">
                    {[...Array(5)].map((_, j) => (
                        <span
                            key={j}
                            className={`h-[4px] w-[4px] rounded-full transition-all duration-300 sm:h-[5px] sm:w-[5px] ${(col >> j) & 1 ? `${activeClass} shadow-sm` : "bg-white/5"
                                }`}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

export default function PerfectDotClock() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const { hours, minutes, date, day } = useMemo(() => {
        const h = String(now.getHours()).padStart(2, "0");
        const m = String(now.getMinutes()).padStart(2, "0");
        const d = now
            .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
            .toUpperCase();
        const dy = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
        return { hours: h, minutes: m, date: d, day: dy };
    }, [now]);

    const secondDeg = now.getSeconds() * 6;
    const minuteDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
    const hourDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            // className="relative -left-[133px] w-fit overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0912]/85 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
            className="relative mx-auto w-[calc(100vw-32px)] max-w-fit overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0912]/85 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:w-fit sm:rounded-[30px] sm:p-8 md:-left-[133px] md:mx-0"
        >
            {/* Background Accents */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(168,85,247,0.18),transparent_38%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_78%,rgba(59,130,246,0.12),transparent_34%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_28%,rgba(255,255,255,0.02))]" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-10 sm:flex-row">
                {/* Analog Section */}
                <div className="relative h-[120px] w-[120px] shrink-0 rounded-full border border-white/10 bg-[linear-gradient(180deg,#f3f4f8_0%,#dddfea_100%)] shadow-[inset_0_10px_24px_rgba(255,255,255,0.55),0_18px_40px_rgba(0,0,0,0.22)]">
                    {/* Tick Markers */}
                    {[0, 90, 180, 270].map((deg) => (
                        <div key={deg} className="absolute inset-2.5" style={{ transform: `rotate(${deg}deg)` }}>
                            <div className="mx-auto h-2 w-2 rounded-full bg-black/18" />
                        </div>
                    ))}

                    {/* Precise Center-Anchored Hands */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Hour */}
                        <motion.div
                            animate={{ rotate: hourDeg }}
                            className="absolute mb-10 h-10 w-1.5 origin-bottom rounded-full bg-[#111218]"
                        />
                        {/* Minute */}
                        <motion.div
                            animate={{ rotate: minuteDeg }}
                            className="absolute mb-14 h-14 w-1 origin-bottom rounded-full bg-[#111218]/75"
                        />
                        {/* Second */}
                        <motion.div
                            animate={{ rotate: secondDeg }}
                            className="absolute mb-15 h-15 w-[2px] origin-bottom bg-[#8b5cf6]"
                        />
                        {/* Hub */}
                        <div className="z-10 h-3.5 w-3.5 rounded-full border-2 border-white/20 bg-[#111218]" />
                    </div>
                </div>

                {/* Digital Section */}
                <div className="flex flex-col">
                    <div className="mb-4 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.65)] animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                            India // Live
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex gap-2">
                            <DotDigit char={hours[0]} activeClass="bg-[#8b5cf6]" />
                            <DotDigit char={hours[1]} activeClass="bg-[#8b5cf6]" />
                        </div>
                        <DotDigit char=":" activeClass="bg-[#8b5cf6] opacity-60" />
                        <div className="flex gap-2">
                            <DotDigit char={minutes[0]} activeClass="bg-white" />
                            <DotDigit char={minutes[1]} activeClass="bg-white" />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between text-[11px] font-mono tracking-[0.2em] text-white/50">
                        <span>{date}</span>
                        <span>{day}</span>
                    </div>

                    <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-white/12 via-white/6 to-transparent" />
                    <span className="mt-3 text-[9px] uppercase tracking-[0.4em] text-white/20">
                        Design Studio
                    </span>
                </div>
            </div>
        </motion.div>
    );
}