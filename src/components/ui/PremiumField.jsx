// export default function PremiumField({
//     label,
//     placeholder,
//     value,
//     onChange,
//     type = "text",
//     options = [],
// }) {
//     return (
//         <div className="space-y-3">
//             <label className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
//                 {label}
//             </label>

//             {type === "select" ? (
//                 <div className="relative">
//                     <select
//                         value={value}
//                         onChange={(e) => onChange(e.target.value)}
//                         className="
//               w-full appearance-none rounded-[18px]
//               border border-white/10
//               bg-white/[0.04]
//               px-5 py-4 pr-12
//               text-white/90
//               outline-none
//               backdrop-blur-xl
//               transition-all duration-300
//               focus:border-white/20
//               focus:bg-white/[0.06]
//               cursor-pointer
//             "
//                     >
//                         <option value="" className="bg-[#0b0912] text-white/50">
//                             Select {label.toLowerCase()}
//                         </option>

//                         {options.map((option) => (
//                             <option
//                                 key={option}
//                                 value={option}
//                                 className="bg-[#0b0912] text-white"
//                             >
//                                 {option}
//                             </option>
//                         ))}
//                     </select>

//                     {/* dropdown arrow */}
//                     <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-white/40">
//                         <svg
//                             width="16"
//                             height="16"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                         >
//                             <polyline points="6 9 12 15 18 9" />
//                         </svg>
//                     </div>
//                 </div>
//             ) : (
//                 <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={value}
//                     onChange={(e) => onChange(e.target.value)}
//                     className="
//             w-full rounded-[18px]
//             border border-white/10
//             bg-white/[0.04]
//             px-5 py-4
//             text-white/90
//             placeholder:text-white/25
//             outline-none
//             backdrop-blur-xl
//             transition-all duration-300
//             focus:border-white/20
//             focus:bg-white/[0.06]
//           "
//                 />
//             )}
//         </div>
//     );
// }














import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function PremiumField({
    label,
    placeholder,
    value,
    onChange,
    type = "text",
    options = [],
}) {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (type === "select") {
        return (
            <div ref={wrapperRef} className="relative">
                <label className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30">
                    {label}
                </label>

                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="
                        group mt-3 flex w-full items-center justify-between
                        border-b border-white/10 bg-transparent py-3
                        text-left text-[17px] font-light text-white
                        outline-none transition-all
                        hover:border-cyan-300/30
                    "
                >
                    <span className={value ? "text-white" : "text-white/20"}>
                        {value || `Select ${label.toLowerCase()}`}
                    </span>

                    <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="ml-4 shrink-0 text-white/40"
                    >
                        ▼
                    </motion.span>
                </button>

                <div
                    className={`absolute bottom-0 left-0 h-[1px] bg-cyan-300 transition-all duration-500 ${open ? "w-full" : "w-0"
                        }`}
                />

                {/* <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="
                                absolute left-0 top-[calc(100%+14px)] z-50 w-full
                                overflow-hidden rounded-[22px]
                                border border-white/10
                                bg-[rgba(10,10,18,0.88)]
                                shadow-[0_24px_80px_rgba(0,0,0,0.45)]
                                backdrop-blur-2xl
                            "
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_100px_at_20%_0%,rgba(168,85,247,0.14),transparent_60%)]" />
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_100px_at_85%_100%,rgba(59,130,246,0.12),transparent_60%)]" />
                            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]" />

                            <div className="relative max-h-[260px] overflow-y-auto p-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange("");
                                        setOpen(false);
                                    }}
                                    className="
                                        w-full rounded-[14px] px-4 py-3 text-left
                                        text-[15px] text-white/35
                                        transition-all duration-200
                                        hover:bg-white/[0.06] hover:text-white/70
                                    "
                                >
                                    Select {label.toLowerCase()}
                                </button>

                                {options.map((option) => {
                                    const active = value === option;

                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                onChange(option);
                                                setOpen(false);
                                            }}
                                            className={`
                                                w-full rounded-[14px] px-4 py-3 text-left
                                                text-[15px] transition-all duration-200
                                                ${active
                                                    ? "bg-cyan-300/10 text-cyan-200"
                                                    : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                                                }
                                            `}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence> */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="
                absolute left-0 top-[calc(100%+14px)] z-50 w-full
                overflow-hidden rounded-[22px]
                border border-white/10
                bg-[rgba(10,10,18,0.88)]
                shadow-[0_24px_80px_rgba(0,0,0,0.45)]
                backdrop-blur-2xl
            "
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_100px_at_20%_0%,rgba(168,85,247,0.14),transparent_60%)]" />
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_100px_at_85%_100%,rgba(59,130,246,0.12),transparent_60%)]" />
                            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]" />

                            <div
                                className="
                    relative max-h-[260px] overflow-y-auto p-2
                    overscroll-contain scroll-smooth
                "
                                onWheel={(e) => e.stopPropagation()}
                                onTouchMove={(e) => e.stopPropagation()}
                                style={{
                                    WebkitOverflowScrolling: "touch",
                                    scrollbarWidth: "thin",
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange("");
                                        setOpen(false);
                                    }}
                                    className="
                        w-full rounded-[14px] px-4 py-3 text-left
                        text-[15px] text-white/35
                        transition-all duration-200
                        hover:bg-white/[0.06] hover:text-white/70
                    "
                                >
                                    Select {label.toLowerCase()}
                                </button>

                                {options.map((option) => {
                                    const active = value === option;

                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                onChange(option);
                                                setOpen(false);
                                            }}
                                            className={`
                                w-full rounded-[14px] px-4 py-3 text-left
                                text-[15px] transition-all duration-200
                                ${active
                                                    ? "bg-cyan-300/10 text-cyan-200"
                                                    : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                                                }
                            `}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <div className="relative group">
            <label className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30 transition-colors group-focus-within:text-cyan-300">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="
                    mt-3 w-full border-b border-white/10 bg-transparent py-3
                    text-[17px] font-light text-white outline-none transition-all
                    placeholder:text-white/16 focus:border-cyan-300/45
                "
            />

            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cyan-300 transition-all duration-500 group-focus-within:w-full" />
        </div>
    );
}

export default PremiumField;