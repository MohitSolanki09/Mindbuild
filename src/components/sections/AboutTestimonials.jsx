// import Button from "../ui/Button";

// const testimonials = [
//     {
//         text:
//             "Working with them completely changed how our brand was perceived. Within weeks of launching the new website, we saw a noticeable increase in inbound leads and client trust.",
//         name: "Albert Flores",
//         role: "Web Designer",
//     },
//     {
//         text:
//             "Their team understood our vision faster than anyone we've worked with. The final product feels modern, lightweight, and perfectly aligned with our brand strategy.",
//         name: "Jane Cooper",
//         role: "Marketing Lead",
//     },
//     {
//         text:
//             "We were struggling with conversions before the redesign. After the new experience launched, engagement improved and our sales team immediately felt the difference.",
//         name: "Marvin McKinney",
//         role: "Founder",
//     },
// ];

// export default function AboutTestimonials() {
//     return (
//         <section>
//             <div className="flex items-end justify-between gap-6">
//                 <div>
//                     {/* <div className="text-[11px] tracking-[0.22em] text-white/60">OUR TESTIMONIALS</div> */}
//                     <h2 className="mt-2 text-[30px] md:text-[42px] tracking-[-0.02em] text-center">
//                         CLIENTS <span className="text-white/70 italic">WORDS.</span>
//                     </h2>
//                 </div>
//             </div>

//             <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
//                 {testimonials.map((t, idx) => (
//                     <div
//                         key={idx}
//                         className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/7 transition relative overflow-hidden"
//                     >
//                         <div
//                             className="pointer-events-none absolute -top-24 -right-24 h-[260px] w-[260px] rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition"
//                             style={{
//                                 background:
//                                     "radial-gradient(circle at 30% 30%, rgba(160,70,255,0.55), transparent 60%)",
//                             }}
//                         />

//                         <p className="text-white/80 leading-relaxed">
//                             “{t.text}”
//                         </p>

//                         <div className="mt-6 flex items-center justify-between">

//                             <div className="h-11 w-11 rounded-full bg-white/95 text-black grid place-items-center shadow-lg">
//                                 <svg
//                                     width="16"
//                                     height="16"
//                                     viewBox="0 0 24 24"
//                                     fill="none"
//                                     xmlns="http://www.w3.org/2000/svg"
//                                 >
//                                     <path
//                                         d="M10 11H6C6 7.68629 8.68629 5 12 5V7C9.79086 7 8 8.79086 8 11H10V17H4V11C4 7.13401 7.13401 4 11 4H12V11Z"
//                                         fill="black"
//                                     />
//                                     <path
//                                         d="M20 11H16C16 7.68629 18.6863 5 22 5V7C19.7909 7 18 8.79086 18 11H20V17H14V11C14 7.13401 17.134 4 21 4H22V11Z"
//                                         fill="black"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }




















import Button from "../ui/Button";

const testimonials = [
    {
        text:
            "Working with them completely changed how our brand was perceived. Within weeks of launching the new website, we saw a noticeable increase in inbound leads and client trust.",
        name: "Albert Flores",
        role: "Web Designer",
    },
    {
        text:
            "Their team understood our vision faster than anyone we've worked with. The final product feels modern, lightweight, and perfectly aligned with our brand strategy.",
        name: "Jane Cooper",
        role: "Marketing Lead",
    },
    {
        text:
            "We were struggling with conversions before the redesign. After the new experience launched, engagement improved and our sales team immediately felt the difference.",
        name: "Marvin McKinney",
        role: "Founder",
    },
];

export default function AboutTestimonials() {
    return (
        <section>
            <div className="flex justify-center">
                <div>
                    <h2 className="mt-2 text-[30px] md:text-[42px] tracking-[-0.02em] text-center">
                        CLIENTS <span className="text-white/70 italic">WORDS</span>
                    </h2>
                </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 items-stretch">
                {testimonials.map((t, idx) => (
                    <div
                        key={idx}
                        className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/7"
                    >
                        <div
                            className="pointer-events-none absolute -top-24 -right-24 h-[260px] w-[260px] rounded-full blur-3xl opacity-0 transition group-hover:opacity-30"
                            style={{
                                background:
                                    "radial-gradient(circle at 30% 30%, rgba(160,70,255,0.55), transparent 60%)",
                            }}
                        />

                        <div className="relative z-10">
                            <p className="text-white/80 leading-relaxed">
                                “{t.text}”
                            </p>
                        </div>

                        {/* <div className="relative z-10 mt-8 flex items-center justify-end">
                            <div className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/95 text-black shadow-lg">
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M7 6L17 12L7 18V6Z"
                                        fill="black"
                                    />
                                </svg>
                            </div>
                        </div> */}
                        <div className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/95 text-black shadow-lg">
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M9 7H5C5 4.8 6.8 3 9 3V5C7.9 5 7 5.9 7 7H9V13H3V7C3 4.2 5.2 2 8 2H9V7Z"
                                    fill="black"
                                />
                                <path
                                    d="M19 7H15C15 4.8 16.8 3 19 3V5C17.9 5 17 5.9 17 7H19V13H13V7C13 4.2 15.2 2 18 2H19V7Z"
                                    fill="black"
                                />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}