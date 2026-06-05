export default function AboutHero() {
    const items = [
        {
            id: "studio",
            title: "Studio Focus",
            tagsLeft: "Web Design, Marketing",
            tagsRight: "Web Design, Marketing",
            variant: "stacked", // <- the one with rotated cards behind
            bg: "linear-gradient(180deg, rgba(20,40,255,0.9), rgba(0,0,0,0.65))",
            logo: "LOGO",
        },
        {
            id: "depth",
            title: "Design Depth",
            tagsLeft: "Concept, Web Design",
            tagsRight: "Concept, Web Design",
            variant: "glass",
            bg: "linear-gradient(135deg, rgba(255,190,220,0.95), rgba(180,140,255,0.65))",
            logoMark: "∞",
        },
        {
            id: "magic",
            title: "Clicks and Magic",
            tagsLeft: "Web Design, Marketing",
            tagsRight: "Web Design, Marketing",
            variant: "plain",
            bg: "linear-gradient(180deg, rgba(245,245,245,0.95), rgba(0,0,0,0.65))",
            logoMark: "◎",
        },
        {
            id: "direction",
            title: "Digital Direction",
            tagsLeft: "Strategy, Web Design, Marketing",
            tagsRight: "Strategy, Web Design, Marketing",
            variant: "plain",
            bg: "linear-gradient(135deg, rgba(30,240,200,0.85), rgba(0,0,0,0.6))",
            logo: "LOGO",
        },
    ];

    return (
        <section className="about-hero">
            <div className="about-hero__inner">
                <div className="about-hero__kicker">Featured Work</div>

                <h2 className="about-hero__title">
                    Showcasing our most <br />
                    <span className="about-hero__titleEm">bold innovation</span>
                </h2>

                <div className="about-hero__grid">
                    {items.map((it) => (
                        <a
                            key={it.id}
                            href="#"
                            className={`about-card ${it.variant === "stacked" ? "about-card--stacked" : ""}`}
                            aria-label={it.title}
                        >
                            {/* stacked/back cards for the first tile */}
                            {it.variant === "stacked" && (
                                <div className="about-card__stack" aria-hidden="true">
                                    <div className="about-card__stackItem about-card__stackItem--a" />
                                    <div className="about-card__stackItem about-card__stackItem--b" />
                                </div>
                            )}

                            <div className="about-card__media" style={{ backgroundImage: it.bg }}>
                                <div className="about-card__shine" />
                                <div className="about-card__logo">
                                    {it.logo ? <span>{it.logo}</span> : <span className="about-card__mark">{it.logoMark}</span>}
                                </div>
                            </div>

                            <div className="about-card__meta">
                                <div className="about-card__metaRow">
                                    <div className="about-card__metaTitle">{it.title}</div>
                                    <div className="about-card__metaTags">{it.tagsRight}</div>
                                </div>
                            </div>

                            <div className="about-card__hover">
                                <div className="about-card__hoverTitle">{it.title}</div>
                                <div className="about-card__hoverTags">{it.tagsLeft}</div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
