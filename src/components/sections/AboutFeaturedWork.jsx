const works = [
    {
        id: "studio-focus",
        title: "Studio Focus",
        tagLeft: "Featured Work",
        image:
            "https://images.unsplash.com/photo-1520975682031-ae4ecb0ad4f5?auto=format&fit=crop&w=1200&q=80",
        tone: "blue",
        stacked: true, // <-- this gives the stacked background sheets
    },
    {
        id: "design-depth",
        title: "Design Depth",
        tagLeft: "Featured Work",
        image:
            "https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?auto=format&fit=crop&w=1200&q=80",
        tone: "pink",
    },
    {
        id: "clicks-magic",
        title: "Clicks and Magic",
        tagLeft: "Featured Work",
        image:
            "https://images.unsplash.com/photo-1512499617640-c2f999fe5a4b?auto=format&fit=crop&w=1200&q=80",
        tone: "mono",
    },
    {
        id: "digital-direction",
        title: "Digital Direction",
        tagLeft: "Featured Work",
        image:
            "https://images.unsplash.com/photo-1520975693410-00195f2c3f64?auto=format&fit=crop&w=1200&q=80",
        tone: "teal",
    },
];

function ToneGlow({ tone }) {
    const map = {
        blue: "from-blue-500/25 via-indigo-500/10 to-transparent",
        pink: "from-fuchsia-500/20 via-pink-500/10 to-transparent",
        teal: "from-emerald-400/20 via-cyan-500/10 to-transparent",
        mono: "from-white/10 via-white/0 to-transparent",
    };
    return (
        <div
            className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br ${map[tone] || map.mono
                }`}
        />
    );
}

function WorkCard({ w }) {
    return (
        <a
            href={`/work/${w.id}`}
            className="group relative block rounded-2xl"
            style={{ transform: "translateZ(0)" }}
        >
            {/* stacked sheets behind first card */}
            {w.stacked && (
                <>
                    <div className="absolute -left-8 top-10 h-[78%] w-[88%] rotate-[-12deg] rounded-2xl bg-white/10 blur-[0.2px] opacity-70" />
                    <div className="absolute -left-3 top-5 h-[82%] w-[92%] rotate-[-6deg] rounded-2xl bg-white/10 opacity-70" />
                </>
            )}

            <div
                className={[
                    "relative overflow-hidden rounded-2xl",
                    "border border-white/10 bg-white/[0.05] backdrop-blur-xl",
                    "shadow-[0_30px_80px_rgba(0,0,0,0.55)]",
                    "transition-transform duration-300 ease-out",
                    "group-hover:-translate-y-2",
                ].join(" ")}
            >
                {/* hover glow */}
                <ToneGlow tone={w.tone} />

                {/* image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                        src={w.image}
                        alt={w.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                        draggable={false}
                    />

                    {/* top fade */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/0 to-black/55" />

                    {/* little corner logo badge like screenshot */}
                    <div className="absolute left-5 bottom-5 flex items-center gap-2">
                        <div className="h-9 w-16 rounded-xl bg-black/35 backdrop-blur-md border border-white/10 grid place-items-center">
                            <div className="text-xs font-semibold tracking-widest text-white/90">
                                LOGO
                            </div>
                        </div>
                    </div>
                </div>

                {/* bottom meta */}
                <div className="flex items-center justify-between px-5 py-4">
                    <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-[0.24em] text-white/55">
                            {w.tagLeft}
                        </div>
                        <div className="mt-1 truncate text-sm font-semibold text-white/90">
                            {w.title}
                        </div>
                    </div>

                    <div className="text-xs text-white/55 italic whitespace-nowrap">
                        Web Design, Marketing
                    </div>
                </div>

                {/* hover ring */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition group-hover:ring-1 group-hover:ring-white/20" />
            </div>
        </a>
    );
}

export default function AboutFeaturedWork() {
    return (
        <section className="relative">
            {/* title */}
            <div className="mx-auto max-w-[1200px] px-6">
                <div className="pt-12 pb-8 text-center">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-white/60">
                        Featured Work
                    </div>

                    <h2 className="mt-4 text-3xl md:text-5xl font-semibold leading-[1.05] text-white">
                        Showcasing our most{" "}
                        <span className="text-white/65 italic font-normal">
                            bold innovation
                        </span>
                    </h2>
                </div>

                {/* grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-10">
                    <WorkCard w={works[0]} />
                    <WorkCard w={works[1]} />
                    <WorkCard w={works[2]} />
                    <WorkCard w={works[3]} />
                </div>
            </div>
        </section>
    );
}
