// import { motion } from "framer-motion";

// export default function RotatingCompass() {
//     return (
//         <div className="flex items-center justify-center">

//             <svg
//                 viewBox="0 0 200 200"
//                 className="h-[90px] w-[90px] sm:h-[120px] sm:w-[120px] md:h-[150px] md:w-[150px]"
//             >

//                 {/* compass body */}
//                 <circle
//                     cx="100"
//                     cy="100"
//                     r="90"
//                     fill="rgba(255,255,255,0.05)"
//                     stroke="rgba(255,255,255,0.2)"
//                     strokeWidth="4"
//                 />

//                 {/* north text */}
//                 <text x="100" y="28" textAnchor="middle" fill="white" fontSize="16">N</text>
//                 <text x="178" y="105" textAnchor="middle" fill="white" fontSize="16">E</text>
//                 <text x="100" y="188" textAnchor="middle" fill="white" fontSize="16">S</text>
//                 <text x="22" y="105" textAnchor="middle" fill="white" fontSize="16">W</text>

//                 {/* rotating needle */}
//                 <motion.g
//                     style={{ originX: "100px", originY: "100px" }}
//                     animate={{ rotate: 360 }}
//                     transition={{
//                         repeat: Infinity,
//                         duration: 6,
//                         ease: "linear",
//                     }}
//                 >
//                     <polygon
//                         points="100,30 108,100 92,100"
//                         fill="#a855f7"
//                     />
//                     <polygon
//                         points="100,170 108,100 92,100"
//                         fill="white"
//                         opacity="0.6"
//                     />
//                 </motion.g>

//                 {/* center */}
//                 <circle cx="100" cy="100" r="6" fill="white" />

//             </svg>

//         </div>
//     );
// }



// import { motion } from "framer-motion";

// export default function LostCompass() {
//     return (
//         <div className="relative flex items-center justify-center">
//             <div className="relative h-[88px] w-[88px] sm:h-[120px] sm:w-[120px] md:h-[150px] md:w-[150px]">
//                 {/* rotating needle */}
//                 <motion.div
//                     className="absolute inset-0 z-[2] flex items-center justify-center"
//                     animate={{ rotate: 360 }}
//                     transition={{
//                         repeat: Infinity,
//                         duration: 6,
//                         ease: "linear",
//                     }}
//                     style={{ transformOrigin: "50% 50%" }}
//                 >
//                     <img
//                         src="https://framerusercontent.com/images/ux3d5Re26BvQ1hMY6HFoUzaWtHA.svg?width=18&height=100"
//                         alt="Compass needle"
//                         className="h-[46px] w-[8px] sm:h-[62px] sm:w-[10px] md:h-[78px] md:w-[14px] object-contain"
//                     />
//                 </motion.div>

//                 {/* static compass body */}
//                 <div className="absolute inset-0 z-[1]">
//                     <img
//                         src="https://framerusercontent.com/images/9pSg9VbHyOzgvjgKg8ZxafAC9Y.svg?width=157&height=192"
//                         alt="Compass"
//                         className="h-full w-full object-contain"
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// }





import { motion } from "framer-motion";

export default function LostCompass() {
    return (
        <div className="relative flex items-center justify-center">
            {/* Container - matching the compass body aspect ratio */}
            <div className="relative h-[100px] w-[100px] sm:h-[130px] sm:w-[130px] md:h-[160px] md:w-[160px]">

                {/* Rotating needle */}
                <motion.div
                    className="absolute z-[2]"
                    style={{
                        // 1. Position the TOP-LEFT of the needle at the center of the container
                        top: "59%", // Adjusted from 50% to account for the metal ring at the top
                        left: "50%",
                        // 2. Move the needle back by half its own width/height to center it on that point
                        x: "-50%",
                        y: "-50%",
                    }}
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 8,
                        ease: "linear",
                    }}
                >
                    <img
                        src="https://framerusercontent.com/images/ux3d5Re26BvQ1hMY6HFoUzaWtHA.svg"
                        alt="Compass needle"
                        // Reduced height to 50px (md) so it stays inside the circle
                        className="h-[35px] w-auto sm:h-[45px] md:h-[55px] object-contain"
                    />
                </motion.div>

                {/* Static compass body */}
                <div className="absolute inset-0 z-[1] flex items-center justify-center">
                    <img
                        src="https://framerusercontent.com/images/9pSg9VbHyOzgvjgKg8ZxafAC9Y.svg"
                        alt="Compass"
                        className="h-full w-full object-contain"
                    />
                </div>
            </div>
        </div>
    );
}