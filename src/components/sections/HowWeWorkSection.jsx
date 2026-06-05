import React from "react";
import Button from "../ui/Button";

function ProcessCard({ step, title, desc, tags }) {
    return (
        <div
            className={[
                "group relative overflow-hidden rounded-2xl",
                "border border-white/10 bg-white/[0.04]",
                "shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl",
                "transition will-change-transform hover:-translate-y-1 hover:bg-white/[0.06]",
            ].join(" ")}
        >
            {/* layered glow like your theme */}
            <div className="pointer-events-none absolute inset-0 opacity-70 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_45%,rgba(255,255,255,0.03))]" />
            <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(520px_260px_at_85%_95%,rgba(59,130,246,0.20),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(520px_260px_at_30%_0%,rgba(168,85,247,0.18),transparent_65%)]" />

            <div className="relative p-7">
                <div className="flex items-start justify-between gap-4">
                    <div className="text-[12px] tracking-[0.22em] uppercase text-white/55">
                        {step}
                    </div>

                    <div className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[12px] tracking-[0.08em] text-white/70">
                        Mindbuild
                    </div>
                </div>

                <h3 className="mt-6 text-[26px] md:text-[30px] leading-[1.05] tracking-[-0.02em] text-white/90">
                    {title}
                </h3>

                <div className="mt-4 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)]" />

                <p className="mt-4 text-[14px] leading-[1.75] text-white/55">
                    {desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] text-white/70"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function HowWeWorkSection() {
    return (
        <section className="relative overflow-hidden py-24 md:py-32">
            {/* background - separate identity */}
            {/* <div className="pointer-events-none absolute inset-0">

                <div
                    className="absolute left-1/2 top-[-260px] h-[760px] w-[1200px] -translate-x-1/2 rounded-full blur-[110px] opacity-90"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 40%, rgba(59,130,246,0.22), rgba(168,85,247,0.14) 55%, transparent 75%)",
                    }}
                />

                <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_0%,rgba(255,255,255,0.05),rgba(0,0,0,0.92))]" />
            </div> */}

            <div className="mx-auto max-w-[1220px] px-6 relative z-10">
                <div className="text-center">
                    <p className="text-xs tracking-[0.25em] uppercase text-white/60">
                        [ HOW WE WORK ]
                    </p>

                    <h2 className="mt-5 text-white text-4xl md:text-6xl leading-[1.02] font-[500] tracking-[-0.02em]">
                        Simple process.{" "}
                        <span className="italic font-light text-white/60">Real delivery.</span>
                    </h2>

                    <p className="mt-5 mx-auto max-w-2xl text-white/55 text-[14px] md:text-[15px] leading-[1.8]">
                        No chaos. No vague timelines. We move through a clean workflow that keeps your startup
                        shipping fast — with clarity at every step.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                    <ProcessCard
                        step="STEP 1"
                        title="Discovery"
                        desc="We align on goals, scope, timeline, and your brand vibe — so execution stays fast, clean, and focused."
                        tags={["Strategy", "Research", "Roadmap"]}
                    />
                    <ProcessCard
                        step="STEP 2"
                        title="Design + Build"
                        desc="We design the UI system, then build it with scalable components and smooth motion — no messy hacks."
                        tags={["UI System", "Development", "Animations"]}
                    />
                    <ProcessCard
                        step="STEP 3"
                        title="Launch + Support"
                        desc="We ship, optimize performance, and support improvements — so the site grows with your startup."
                        tags={["SEO", "Performance", "Support"]}
                    />
                </div>
            </div>
        </section>
    );
}