import React from "react";
import { motion } from "framer-motion";

export default function Button({
    children,
    href,
    onClick,
    className = "",
    variant = "light", // "light" | "dark"
}) {
    const isLink = !!href;

    const baseBg =
        variant === "light"
            ? "bg-white text-black"
            : "bg-black text-white border border-white/15";

    const bubbleBg =
        variant === "light"
            ? "bg-white text-black"
            : "bg-black text-white border border-white/15";

    const Comp = isLink ? "a" : "button";

    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            className={`inline-flex items-center ${className}`}
        >
            <Comp
                href={href}
                onClick={onClick}
                className="group inline-flex items-center focus:outline-none"
            >
                {/* PILL */}
                <motion.span
                    variants={{
                        rest: { paddingRight: 26 },
                        hover: { paddingRight: 34 },
                        tap: { scale: 0.98 },
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className={`relative inline-flex items-center justify-center rounded-full ${baseBg}
                    px-7 py-4 text-[12px] md:text-[13px] font-semibold tracking-[0.18em] uppercase`}
                >
                    {children}
                </motion.span>

                {/* ARROW BUBBLE */}
                <motion.span
                    variants={{
                        rest: { marginLeft: -8 },
                        hover: { marginLeft: 14 },
                        tap: { scale: 0.96 },
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className={`ml-[-8px] inline-flex h-[52px] w-[52px] items-center justify-center rounded-full ${bubbleBg}`}
                >
                    {/* SVG ARROW (CROSS-BROWSER SAFE) */}
                    <motion.span
                        variants={{
                            rest: { x: 0 },
                            hover: { x: 2 },
                        }}
                        transition={{ type: "spring", stiffness: 420, damping: 26 }}
                        className="flex items-center justify-center"
                        aria-hidden="true"
                    >
                        {/* <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="stroke-current"
                        >
                            <path
                                d="M7 17L17 7"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M9 7H17V15"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg> */}
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="stroke-current"
                        >
                            <path
                                d="M6 18L18 6"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                            <path
                                d="M10 6H18V14"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </motion.span>
                </motion.span>
            </Comp>
        </motion.div>
    );
}
























// import React from "react";
// import { motion } from "framer-motion";

// export default function Button({
//     children,
//     href,
//     onClick,
//     className = "",
//     variant = "light", // "light" | "dark"
// }) {
//     const isLink = !!href;

//     const baseBg =
//         variant === "light"
//             ? "bg-white text-black"
//             : "bg-black text-white border border-white/15";

//     const bubbleBg =
//         variant === "light"
//             ? "bg-white text-black"
//             : "bg-black text-white border border-white/15";

//     const Comp = isLink ? "a" : "button";

//     const smoothSpring = {
//         type: "spring",
//         stiffness: 220,
//         damping: 20,
//         mass: 0.8,
//     };

//     return (
//         <motion.div
//             initial="rest"
//             whileHover="hover"
//             whileTap="tap"
//             className={`inline-flex items-center ${className}`}
//         >
//             <Comp
//                 href={href}
//                 onClick={onClick}
//                 className="group inline-flex items-center focus:outline-none"
//             >
//                 {/* PILL */}
//                 <motion.span
//                     variants={{
//                         rest: { x: 0, scale: 1 },
//                         hover: { x: -4, scale: 1 },
//                         tap: { scale: 0.98 },
//                     }}
//                     transition={smoothSpring}
//                     className={`relative inline-flex items-center justify-center rounded-full ${baseBg}
//                     px-7 py-4 text-[12px] md:text-[13px] font-semibold tracking-[0.18em] uppercase`}
//                     style={{ willChange: "transform" }}
//                 >
//                     {children}
//                 </motion.span>

//                 {/* ARROW BUBBLE */}
//                 <motion.span
//                     variants={{
//                         rest: { x: -8, scale: 1 },
//                         hover: { x: 6, scale: 1 },
//                         tap: { scale: 0.96 },
//                     }}
//                     transition={smoothSpring}
//                     className={`ml-[-8px] inline-flex h-[52px] w-[52px] items-center justify-center rounded-full ${bubbleBg}`}
//                     style={{ willChange: "transform" }}
//                 >
//                     {/* SVG ARROW */}
//                     <motion.span
//                         variants={{
//                             rest: { x: 0 },
//                             hover: { x: 2 },
//                         }}
//                         transition={{
//                             type: "spring",
//                             stiffness: 220,
//                             damping: 18,
//                             mass: 0.7,
//                         }}
//                         className="flex items-center justify-center"
//                         aria-hidden="true"
//                         style={{ willChange: "transform" }}
//                     >
//                         <svg
//                             width="18"
//                             height="18"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="stroke-current"
//                         >
//                             <path
//                                 d="M6 18L18 6"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                             />
//                             <path
//                                 d="M10 6H18V14"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                             />
//                         </svg>
//                     </motion.span>
//                 </motion.span>
//             </Comp>
//         </motion.div>
//     );
// }