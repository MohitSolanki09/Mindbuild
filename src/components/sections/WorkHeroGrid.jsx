import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Container from "../ui/Container";
import Button from "../ui/Button";
import img1 from '../../../public/assets/images/interior_main.jpg';
import img2 from '../../../public/assets/images/interior_right.jpg';
import img3 from '../../../public/assets/images/interior_left.jpg';
import logo from '../../../public/assets/images/interior_logo.png';
import img4 from '../../../public/assets/images/milanbrass.jpeg';
import img5 from '../../../public/assets/images/milanbrass_left.png';
import img6 from '../../../public/assets/images/milanbrass_right.png';
import logo1 from '../../../public/assets/images/milanbrass_logo.png';
import img7 from '../../../public/assets/images/aivent_right.webp';
import img8 from '../../../public/assets/images/aivent_main.webp';
import img9 from '../../../public/assets/images/aivent_left.webp';
import logo2 from '../../../public/assets/images/aivent_logo.webp';
import img10 from '../../../public/assets/images/duralux_right.png';
import img11 from '../../../public/assets/images/duralux_main.png';
import img12 from '../../../public/assets/images/duralux_left.png';
import logo3 from '../../../public/assets/images/duralux_logo.png';

import img13 from '../../../public/assets/images/archform_main.png'
import img14 from '../../../public/assets/images/archform_right.png'
import img15 from '../../../public/assets/images/archform_left.png'
import archformlogo from '../../../public/assets/images/archform_logo.png'

import img16 from '../../../public/assets/images/hydro_main.jpg'
import img17 from '../../../public/assets/images/hydro_right.jpg'
import img18 from '../../../public/assets/images/hydro_left.png'
import hydrologo from '../../../public/assets/images/hydro_logo.png'



const projects = [
    {
        slug: "Interior Renovation",
        title: "Interior Renovation",
        category: "Interior Design",
        logo: logo,
        main: img2,
        stack1: img2,
        stack2: img3,
        side: "left",
        // tint: "blue",
    },
    {
        slug: "milanbrass",
        title: "Milanbrass",
        category: "Industrial Manufacturing, Web Design",
        logo: logo1,
        main: img5,
        stack1: img4,
        stack2: img6,
        side: "right",
        tint: "light",
    },
    {
        slug: "Archform",
        title: "Archform Architecture Website",
        category: "Architecture, Portfolio Website",
        logo: archformlogo,
        main: img13,
        stack1: img14,
        stack2: img15,
        side: "right",
        tint: "light",
    },
    {
        slug: "Hydrolflow Energy",
        title: "Hydrolflow Energy Website",
        category: "Energy, Corporate Website",
        logo: hydrologo,
        main: img17,
        stack1: img16,
        stack2: img18,
        side: "right",
        tint: "light",
    },
    {
        slug: "aivent",
        title: "aivent",
        category: "Event Tech, AI Conference",
        logo: logo2,
        main: img7,
        stack1: img8,
        stack2: img9,
        side: "right",
        tint: "light",
    },
    {
        slug: "CRM",
        title: "Duralux",
        category: "SaaS Dashboard, UI Kit",
        logo: logo3,
        main: img11,
        stack1: img12,
        stack2: img10,
        side: "right",
        tint: "light",
    },
];

const EASE = [0.22, 1, 0.36, 1];

function StackedWorkCard({ main, stack1, stack2, logo, side = "left", tint = "" }) {
    const isLeft = side === "left";

    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            whileTap="hover"
            animate="rest"
            className="group relative cursor-pointer"
        >
            <div className="relative flex h-[280px] items-center justify-center sm:h-[340px] md:h-[560px]">
                {/* ambient glow */}
                <div
                    className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[50px] opacity-75 sm:blur-[65px] md:blur-[80px]"
                    style={{
                        background:
                            tint === "blue"
                                ? "radial-gradient(circle, rgba(52,41,255,0.26) 0%, rgba(97,74,255,0.16) 36%, transparent 72%)"
                                : "radial-gradient(circle, rgba(108,98,255,0.16) 0%, rgba(74,132,255,0.10) 34%, transparent 72%)",
                    }}
                />

                {/* SIDE CARD 1 */}
                {stack1 && (
                    <motion.div
                        variants={{
                            rest: {
                                rotate: 0,
                                x: 0,
                                scale: 0.78,
                                opacity: 0.55,
                            },
                            hover: {
                                rotate: isLeft ? -22 : 22,
                                x: isLeft ? -150 : 150,
                                scale: 0.85,
                                opacity: 1,
                            },
                        }}
                        transition={{ duration: 0.65, ease: EASE }}
                        className="absolute inset-y-12 sm:inset-y-16 md:inset-y-20 z-0 w-[82%] overflow-hidden border border-white/8 shadow-[0_28px_80px_rgba(0,0,0,0.45)] md:w-[80%]"
                    >
                        <img src={stack1} alt="" className="h-full w-full object-cover" />
                        {tint === "blue" ? (
                            <>
                                <div className="absolute inset-0 bg-[rgba(28,20,255,0.55)] mix-blend-multiply" />
                                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.10),transparent_48%,rgba(255,255,255,0.03))]" />
                            </>
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))]" />
                                <div className="absolute inset-0 bg-[radial-gradient(480px_220px_at_50%_50%,rgba(108,98,255,0.10),transparent_70%)]" />
                            </>
                        )}
                    </motion.div>
                )}

                {/* SIDE CARD 2 */}
                {stack2 && (
                    <motion.div
                        variants={{
                            rest: {
                                rotate: 0,
                                x: 0,
                                scale: 0.74,
                                opacity: 0.42,
                            },
                            hover: {
                                rotate: isLeft ? 18 : -18,
                                x: isLeft ? 120 : -120,
                                scale: 0.8,
                                opacity: 1,
                            },
                        }}
                        transition={{ duration: 0.65, ease: EASE, delay: 0.04 }}
                        className="absolute inset-y-16 sm:inset-y-20 md:inset-y-24 z-10 w-[76%] overflow-hidden border border-white/6 shadow-[0_22px_64px_rgba(0,0,0,0.38)] md:w-[75%]"
                    >
                        <img src={stack2} alt="" className="h-full w-full object-cover" />
                        {tint === "blue" ? (
                            <>
                                <div className="absolute inset-0 bg-[rgba(28,20,255,0.26)] mix-blend-multiply" />
                                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),transparent_50%,rgba(255,255,255,0.03))]" />
                            </>
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))]" />
                                <div className="absolute inset-0 bg-[radial-gradient(420px_200px_at_50%_50%,rgba(108,98,255,0.08),transparent_72%)]" />
                            </>
                        )}
                    </motion.div>
                )}

                {/* MAIN FOREGROUND CARD */}
                <motion.div
                    variants={{
                        rest: {
                            scale: 1,
                            zIndex: 30,
                            filter: "brightness(1)",
                        },
                        hover: {
                            scale: 0.88,
                            zIndex: 30,
                            filter: "brightness(0.94)",
                            transition: { duration: 0.55, ease: EASE },
                        },
                    }}
                    className="relative h-full w-full overflow-hidden border border-white/8 shadow-[0_30px_90px_rgba(0,0,0,0.50)]"
                >
                    <div className="relative h-full w-full bg-[#0a0a0a]">
                        <img src={main} alt="" className="h-full w-full object-cover" />

                        {tint === "blue" && (
                            <>
                                <div className="absolute inset-0 bg-[rgba(26,18,255,0.66)] mix-blend-multiply" />
                                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),transparent_46%,rgba(255,255,255,0.02))]" />
                            </>
                        )}

                        {tint === "light" && (
                            <>
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))]" />
                                <div className="absolute inset-0 bg-[radial-gradient(420px_220px_at_50%_100%,rgba(96,88,255,0.06),transparent_70%)]" />
                            </>
                        )}

                        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/6" />

                        {/* <div className="absolute bottom-4 left-4 z-40 sm:bottom-5 sm:left-5 md:left-6 md:bottom-6">
                            <div className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                                <img
                                    src={logo}
                                    alt="Project logo"
                                    className="h-6 sm:h-8 md:h-10 w-auto object-contain"
                                />
                            </div>
                        </div> */}
                        <div className="absolute bottom-4 left-4 z-40 sm:bottom-5 sm:left-5 md:left-6 md:bottom-6">
                            {/* Changed bg-white/5 to bg-white and removed backdrop-blur */}
                            <div className="rounded-xl bg-white border border-white/10 px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                                <img
                                    src={logo}
                                    alt="Project logo"
                                    className="h-6 sm:h-8 md:h-10 w-auto object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

function WorkMeta({ title, category }) {
    return (
        <div className="mt-4 flex items-end justify-between gap-3 px-1 sm:mt-5 sm:gap-4">
            <h3 className="text-[16px] font-medium tracking-[-0.03em] text-white sm:text-[18px] md:text-[20px]">
                {title}
            </h3>
            <p className="text-right text-[11px] italic text-white/45 sm:text-[12px] md:text-[14px]">
                {category}
            </p>
        </div>
    );
}

export default function WorkHeroGrid() {
    return (
        <section className="relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-36 pt-28">
            <Container className="relative z-10">
                <div className="mb-10 text-center sm:mb-12 md:mb-14">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                        Featured Work
                    </div>

                    <h2 className="mt-5 text-[30px] leading-[1] tracking-[-0.05em] text-white sm:mt-6 sm:text-[40px] md:mt-7 md:text-[68px] md:leading-[0.98]">
                        Showcasing our most
                        <br />
                        <span className="font-light italic text-white/70">
                            bold innovation
                        </span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-14 sm:gap-16 md:grid-cols-2 md:gap-16 lg:gap-24">
                    {projects.map((project, idx) => (
                        <Link
                            to={`/work/${project.slug}`}
                            key={project.slug}
                            className="block"
                        >
                            <div>
                                <StackedWorkCard {...project} />
                                <WorkMeta title={project.title} category={project.category} />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* <div className="mt-12 flex justify-center sm:mt-14 md:mt-16">
                    <Button>View More</Button>
                </div> */}
            </Container>
        </section>
    );
}