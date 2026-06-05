import number from '../../../public/assets/images/number_img.png'

export default function Numbers() {
    return (
        <section className="relative py-20 md:py-28">
            {/* blur bands like framer */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-44 juno-band-top" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 juno-band-bottom" />

            <div className="mx-auto max-w-[1220px] px-6">
                {/* main wrap (framer uses a subtle glass layer) */}
                <div className="relative">
                    <div className="pointer-events-none absolute inset-0 juno-section-glass" />

                    <div className="relative grid gap-10 md:grid-cols-12 md:gap-8 items-start">
                        {/* LEFT */}
                        <div className="md:col-span-6">
                            <div className="juno-eyebrow mb-3">[ THE MINDBUILD STANDARD ]</div>

                            <div className="juno-portrait-card top-16">
                                <img
                                    src={number}
                                    alt="Portrait"
                                    className="h-full w-full object-cover"
                                    draggable={false}
                                />
                                <div className="juno-portrait-fade" />
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="md:col-span-6">
                            <h2 className="juno-numbers-title">
                                <span className="juno-title-strong">WE DON’T MEASURE SUCCESS IN NUMBERS,</span>
                                <br />
                                <span className="juno-title-fade"> BUT IN PRECISION.</span>
                            </h2>

                            <div className="mt-10 grid grid-cols-2 gap-4">
                                <StatCard value="90+" label="AVERAGE GOOGLE LIGHTHOUSE PERFORMANCE SCORE." />
                                <StatCard value="24hr" label="RESPONSE TIME FOR ALL SUPPORT TICKETS" />
                                <StatCard value="SEO" label="READY FROM DAY ONE TO CAPTURE SEARCH TRAFFIC." />
                                <StatCard value="100%" label="RESPONSIVE ADAPTATION ACROSS ALL DIGITAL DEVICES" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function StatCard({ value, label }) {
    return (
        <div className="juno-stat-card">
            <div className="juno-stat-value">{value}</div>
            <div className="juno-stat-label">{label}</div>
        </div>
    );
}
