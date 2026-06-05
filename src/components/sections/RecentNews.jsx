import Button from "../ui/Button";

const posts = [
    {
        img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
        date: "AUG 21, 2025",
        tag: "CODE",
        title: "HOW TO BUILD A MAGNETIC BRAND\nTHAT STANDS OUT IN A MARKET",
    },
    {
        img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1400&q=80",
        date: "AUG 21, 2025",
        tag: "DESIGN",
        title: "WHY BRAND CONSISTENCY IS THE\nSECRET WEAPON BEHIND",
    },
    {
        img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?auto=format&fit=crop&w=1400&q=80",
        date: "AUG 21, 2025",
        tag: "CODE",
        title: "WHY YOUR BRAND NEEDS MORE\nTHAN JUST A PRETTY WEBSITE",
    },
];

export default function RecentNews() {
    return (
        <section className="relative py-20 md:py-28">
            {/* top blur band (like screenshot) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-44 juno-band-top" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 juno-band-bottom" />

            <div className="mx-auto max-w-[1220px] px-6">
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <div className="juno-eyebrow mb-3">[ LATEST INSISHT ]</div>

                        <h2 className="juno-news-title">
                            <span className="juno-title-strong">RECENT </span>
                            <span className="juno-title-fade">NEWS</span>
                        </h2>
                    </div>

                    {/* <a href="#" className="juno-pill"> */}
                    {/* <span>VIEW ALL NEWS</span>
                        <span className="juno-pill-icon">↗</span> */}
                    <Button>
                        VIEW ALL NEWS
                    </Button>
                    {/* </a> */}
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {posts.map((p, i) => (
                        <article key={i} className="juno-news-card">
                            <img src={p.img} alt="" className="juno-news-img" draggable={false} />

                            {/* top pills */}
                            <div className="juno-news-pills">
                                <span className="juno-mini-pill">{p.date}</span>
                                <span className="juno-mini-pill juno-mini-pill-tag">{p.tag}</span>
                            </div>

                            {/* bottom overlay */}
                            <div className="juno-news-overlay" />

                            <div className="juno-news-content">
                                <h3 className="juno-news-h3">{p.title}</h3>
                                <div className="juno-readmore">READ MORE</div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
