// const logos = [
//     "LOGO",
//     "LOGO",
//     "LOGO",
//     "LOGO",
//     "LOGO",
//     "LOGO",
//     "LOGO",
// ];

// export default function ClientStrip() {
//     return (
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
//             {logos.map((t, i) => (
//                 <div
//                     key={i}
//                     className="h-[84px] rounded-2xl bg-white/[0.06] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center justify-center"
//                 >
//                     <span className="text-white/80 font-semibold tracking-[0.18em] text-[11px]">
//                         {t}
//                     </span>
//                 </div>
//             ))}
//         </div>
//     );
// }














const logos = [1, 2, 3, 4, 5, 6, 7];

export default function ClientStrip() {
    return (
        <div className="relative">
            {/* bottom fade like screenshot */}
            <div className="pointer-events-none absolute -top-6 left-0 right-0 h-10 bg-gradient-to-b from-black/0 to-black/80" />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
                {logos.map((i) => (
                    <div
                        key={i}
                        className="
              h-[86px] rounded-2xl
              bg-white/[0.06]
              border border-white/10
              shadow-[0_18px_50px_rgba(0,0,0,0.60)]
              backdrop-blur-[10px]
              flex items-center justify-center
            "
                    >
                        <span className="text-white/65 text-[12px] tracking-[0.18em] font-semibold">
                            LOGO
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
