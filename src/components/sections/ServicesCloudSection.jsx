import { motion } from "framer-motion";
import Container from "../ui/Container";

const items = [
    "Website",
    "Landing page",
    "Dashboard",
    "Product design",
    "Email design",
    "Branding",
    "Pitch deck",
    "Mobile app",
];

export default function ServicesCloudSection() {
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Ambient bg haze */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute left-1/2 top-[-240px] h-[700px] w-[1200px] -translate-x-1/2 rounded-full blur-[70px] opacity-80"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 45%, rgba(140,90,255,0.28), rgba(60,140,255,0.14) 55%, transparent 72%)",
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(1400px_900px_at_50%_18%,rgba(0,0,0,0.25),rgba(0,0,0,0.92))]" />
            </div>

            <Container className="relative z-10">
                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-[34px] md:text-[56px] leading-[1.08] tracking-[-0.02em] text-white/90">
                        All your{" "}
                        <span className="text-white/55">design</span>{" "}
                        needs.
                    </h2>

                    <p className="mt-4 text-[14px] md:text-[16px] leading-[1.75] text-white/55">
                        Running a successful business means more than just a website. That&apos;s why we cover
                        all your design needs, so you don&apos;t have to go anywhere else.
                    </p>
                </div>

                {/* Glass card */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ type: "spring", stiffness: 180, damping: 18 }}
                    className="relative mx-auto mt-12 max-w-[860px] rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden"
                >
                    {/* inside blur */}
                    <div
                        className="absolute inset-0"
                        style={{
                            backdropFilter: "blur(18px)",
                            WebkitBackdropFilter: "blur(18px)",
                        }}
                    />

                    {/* color blobs (like screenshot corners) */}
                    <div
                        className="absolute -left-24 -top-24 h-[260px] w-[260px] rounded-full blur-[55px] opacity-60"
                        style={{ background: "rgba(255,70,70,0.20)" }}
                    />
                    <div
                        className="absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full blur-[60px] opacity-70"
                        style={{ background: "rgba(120,80,255,0.22)" }}
                    />
                    <div
                        className="absolute left-1/2 -bottom-32 h-[360px] w-[360px] -translate-x-1/2 rounded-full blur-[70px] opacity-60"
                        style={{ background: "rgba(60,140,255,0.16)" }}
                    />

                    {/* subtle vignette */}
                    <div className="absolute inset-0 bg-[radial-gradient(140%_120%_at_50%_20%,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.85)_75%)] opacity-80" />

                    {/* content */}
                    <div className="relative z-10 px-7 py-10 md:px-10 md:py-12">
                        <div className="flex flex-wrap justify-center gap-x-8 gap-y-5">
                            {items.map((t) => (
                                <span
                                    key={t}
                                    className="text-[18px] md:text-[22px] font-medium text-white/55 hover:text-white/85 transition"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* tiny divider line like the screenshot */}
                        <div className="mx-auto mt-10 h-px w-[70%] bg-white/10" />
                    </div>

                    {/* top edge highlight */}
                    <div className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),transparent_22%,transparent_70%,rgba(255,255,255,0.06))]" />
                </motion.div>
            </Container>
        </section>
    );
}