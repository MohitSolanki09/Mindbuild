import { motion } from "framer-motion";
import { ArrowLeft, Compass, Home, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../ui/Container";
import RotatingCompass from "../ui/RotatingCompass";

export default function MindBuild404Page() {
    return (
        <section className="relative min-h-screen overflow-hidden text-white">
            {/* ambient background */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute left-1/2 top-[-220px] h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-[120px] opacity-40"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(139,92,246,0.32), rgba(139,92,246,0.08) 45%, transparent 72%)",
                    }}
                />
                <div
                    className="absolute right-[-120px] top-[18%] h-[360px] w-[360px] rounded-full blur-[120px] opacity-30"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(59,130,246,0.22), transparent 70%)",
                    }}
                />
                <div
                    className="absolute left-[-120px] bottom-[-80px] h-[320px] w-[320px] rounded-full blur-[120px] opacity-20"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(255,255,255,0.12), transparent 70%)",
                    }}
                />
                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_50%_100%,rgba(0,0,0,0.72),transparent_62%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_28%,rgba(255,255,255,0.02))]" />
            </div>

            <Container className="relative z-10 flex min-h-screen items-center py-20 md:py-30">
                <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                    {/* left content */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/65 backdrop-blur-xl">
                            <Sparkles size={14} />
                            Lost in the build
                        </div>

                        <div className="mt-8 flex items-end gap-3 sm:gap-5">

                            <span className="text-[84px] font-semibold leading-none tracking-[0em] text-white/95 sm:text-[120px] md:text-[160px]">
                                4
                            </span>

                           
                            <RotatingCompass />

                            <span className="text-[84px] font-semibold leading-none tracking-[0em] text-white/95 sm:text-[120px] md:text-[160px]">
                                4
                            </span>
                        </div>

                        <h1 className="mt-8 text-[34px] leading-[0.95] tracking-[-0.05em] text-white md:text-[64px]">
                            This page slipped
                            <span className="font-light italic text-white/45">
                                {" "}
                                off the grid.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-[15px] leading-8 text-white/62 md:text-[16px]">
                            The link may be broken, the route may have moved,
                            or the page simply does not exist anymore. Either
                            way, you are not stuck here.
                        </p>

                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition duration-300 hover:scale-[1.02]"
                            >
                                <Home size={16} />
                                Back to home
                            </Link>

                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm text-white/88 backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/[0.08]"
                            >
                                <ArrowLeft size={16} />
                                Go back
                            </button>
                        </div>
                    </motion.div>

                    {/* right panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative"
                    >
                        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl md:p-7">
                            <div
                                className="pointer-events-none absolute inset-0 opacity-80"
                                style={{
                                    background:
                                        "radial-gradient(circle at 20% 15%, rgba(139,92,246,0.18), transparent 32%), radial-gradient(circle at 82% 28%, rgba(59,130,246,0.12), transparent 28%)",
                                }}
                            />

                            <div className="relative">
                                <div className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                                    Suggested paths
                                </div>

                                <div className="mt-5 space-y-4">
                                    <Link
                                        to="/work"
                                        className="group block rounded-[24px] border border-white/10 bg-black/25 p-5 transition duration-300 hover:border-white/18 hover:bg-white/[0.05]"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <div className="text-[18px] font-medium tracking-[-0.02em] text-white/92">
                                                    Explore our work
                                                </div>
                                                <p className="mt-2 text-sm leading-7 text-white/56">
                                                    See product pages, premium
                                                    interfaces, and digital
                                                    experiences.
                                                </p>
                                            </div>
                                            <ArrowLeft className="h-5 w-5 rotate-180 text-white/45 transition group-hover:translate-x-1 group-hover:text-white" />
                                        </div>
                                    </Link>

                                    <Link
                                        to="/service"
                                        className="group block rounded-[24px] border border-white/10 bg-black/25 p-5 transition duration-300 hover:border-white/18 hover:bg-white/[0.05]"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <div className="text-[18px] font-medium tracking-[-0.02em] text-white/92">
                                                    View services
                                                </div>
                                                <p className="mt-2 text-sm leading-7 text-white/56">
                                                    Find the right direction
                                                    for branding, web design,
                                                    or product UI.
                                                </p>
                                            </div>
                                            <ArrowLeft className="h-5 w-5 rotate-180 text-white/45 transition group-hover:translate-x-1 group-hover:text-white" />
                                        </div>
                                    </Link>

                                    <Link
                                        to="/contact"
                                        className="group block rounded-[24px] border border-white/10 bg-black/25 p-5 transition duration-300 hover:border-white/18 hover:bg-white/[0.05]"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <div className="text-[18px] font-medium tracking-[-0.02em] text-white/92">
                                                    Contact MindBuild
                                                </div>
                                                <p className="mt-2 text-sm leading-7 text-white/56">
                                                    Reach out directly and we
                                                    will point you where you
                                                    need to go.
                                                </p>
                                            </div>
                                            <ArrowLeft className="h-5 w-5 rotate-180 text-white/45 transition group-hover:translate-x-1 group-hover:text-white" />
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}