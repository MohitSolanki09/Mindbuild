// import { motion } from "framer-motion";
// import about_bg from '../../../public/assets/images/about_hero.mp4';

// export default function AboutHeroStuxen() {
//   const line1 = "• Turning Your Vision Into High-Performing Websites & Apps • We Design, Develop & Grow Digital Businesses.";
//   // const line2 = "• We Design, Develop & Grow Digital Businesses.";

//   // The container controls the stagger (delay between words)
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.05, // Speed of the "reveal" sequence
//       },
//     },
//   };

//   // The individual word "slides up" from a hidden state
//   const wordVariants = {
//     hidden: {
//       y: "100%", // Starts completely below its container
//       opacity: 0
//     },
//     visible: {
//       y: "0%", // Slides up to its natural position
//       opacity: 1,
//       transition: {
//         duration: 0.8,
//         ease: [0.33, 1, 0.68, 1], // Custom ease-out for a smooth "organic" feel
//       },
//     },
//   };

//   return (
//     <section className="relative py-24 overflow-hidden">
//       <div className="text-center max-w-5xl mx-auto px-6">

//         {/* Top Tag - Simple Fade In on Scroll */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] tracking-[0.22em] text-white/70 mb-10"
//         >
//           <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
//           ABOUT OUR COMPANY
//         </motion.div>

//         {/* The Animated Heading */}
//         <motion.h1
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.4 }} // Triggers when 40% of the heading is in view
//           className="text-[40px] md:text-[50px] leading-[1.1] tracking-[-0.03em] font-medium flex flex-col items-center"
//         >
//           {/* First Line */}
//           <span className="flex flex-wrap justify-center gap-x-[0.25em]">
//             {line1.split(" ").map((word, i) => (
//               <span key={i} className="inline-block overflow-hidden pb-1">
//                 <motion.span variants={wordVariants} className="inline-block">
//                   {word}
//                 </motion.span>
//               </span>
//             ))}
//           </span>

//           {/* Second Line */}
//           {/* <span className="flex flex-wrap justify-center gap-x-[0.25em] mt-2">
//             {line2.split(" ").map((word, i) => (
//               <span key={i} className="inline-block overflow-hidden pb-1">
//                 <motion.span variants={wordVariants} className="inline-block">
//                   {word}
//                 </motion.span>
//               </span>
//             ))}
//           </span> */}
//         </motion.h1>
//       </div>

//       {/* Video Container - Zoom in and Fade on Scroll */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8, y: 100 }}
//         whileInView={{ opacity: 1, scale: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{ duration: 1.2, ease: "easeOut" }}
//         className="mt-20 px-6"
//       >
//         <div className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[999px] border-[8px] border-white/10 bg-white/5 shadow-2xl">
//           <video
//             src={about_bg}
//             autoPlay
//             muted
//             loop
//             playsInline
//             className="h-[250px] sm:h-[350px] md:h-[400px] w-full object-cover scale-105"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
//         </div>
//       </motion.div>
//     </section>
//   );
// }















import { motion } from "framer-motion";
import about_bg from "../../../public/assets/images/about_hero.mp4";

export default function AboutHeroStuxen() {
  const line1 =
    "• Turning Your Vision Into High-Performing Websites & Apps • We Design, Develop & Grow Digital Businesses.";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.33, 1, 0.68, 1],
      },
    },
  };

  return (
    <section className="relative overflow-hidden py-24">
      <div className="text-center max-w-5xl mx-auto px-4 sm:px-6">

        {/* Top Tag - Simple Fade In on Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.22em] text-white/70 mb-8 sm:mb-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          ABOUT OUR COMPANY
        </motion.div>

        {/* The Animated Heading */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="text-[28px] sm:text-[34px] md:text-[50px] leading-[1.1] tracking-[-0.03em] font-medium flex flex-col items-center"
        >
          <span className="flex flex-wrap justify-center gap-x-[0.25em]">
            {line1.split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1">
                <motion.span variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </motion.h1>
      </div>

      {/* Video Container - Zoom in and Fade on Scroll */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 100 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="mt-12 sm:mt-16 md:mt-20 px-4 sm:px-6"
      >
        <div className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[999px] border-[6px] sm:border-[8px] border-white/10 bg-white/5 shadow-2xl">
          <video
            src={about_bg}
            autoPlay
            muted
            loop
            playsInline
            className="h-[100px] sm:h-[300px] md:h-[400px] w-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
        </div>
      </motion.div>
    </section>
  );
}