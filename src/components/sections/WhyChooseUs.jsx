import Button from "../ui/Button";
import home_sec2 from '../../../public/assets/images/home_sec2.png'
import { Link } from 'react-router-dom';

export default function WhyChooseUs() {
    return (
        <section className="relative">
            <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
                {/* top label */}
                <div className="text-[11px] tracking-[0.18em] text-white/60">
                    [ WHY CHOOSE US ]
                </div>

                <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-[420px_1fr] md:gap-16 items-start">
                    {/* LEFT CARD */}
                    {/* <div className="relative">
                        <div className="relative overflow-hidden rounded-2xl bg-white/10 border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                            <img
                                src={home_sec2}
                                alt="Portrait"
                                className="h-[460px] w-full object-cover opacity-95"
                                draggable={false}
                            />
                        </div>
                    </div> */}
                    <div className="relative">
                        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                            <img
                                src={home_sec2}
                                alt="Digital engineering"
                                className="h-[500px] w-full object-cover brightness-[0.62] contrast-[1.12] saturate-[0.9] transition-transform duration-700 group-hover:scale-[1.04]"
                                draggable={false}
                            />

                            {/* image overlays */}
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_20%,rgba(0,0,0,0.26)_70%,rgba(0,0,0,0.55)_100%)]" />
                            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(95,44,190,0.34),rgba(9,11,22,0.22),rgba(0,0,0,0.2))]" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.18),transparent_24%)]" />

                            {/* premium badge */}
                            <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-xl">
                                <span className="text-[10px] uppercase tracking-[0.22em] text-white/70">
                                    MindBuild
                                </span>
                            </div>

                            {/* bottom floating stat */}
                            <div className="absolute bottom-5 left-5 right-5 rounded-[22px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                                <div className="flex items-end justify-between gap-4">
                                    <div>
                                        <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                                            Build Quality
                                        </div>
                                        <div className="mt-2 text-[28px] font-semibold leading-none text-white">
                                            99<span className="text-white/60">%</span>
                                        </div>
                                    </div>

                                    <div className="max-w-[120px] text-right text-[11px] leading-[1.5] text-white/55">
                                        Fast, scalable, launch-ready execution
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="relative">
                        <h2 className="text-[36px] leading-[1.08] md:text-[56px] font-medium text-white">
                            ENGINEERING<br /> <span className="text-white/55">DIGITAL EXCELLENCE ,</span>
                            <br />
                            FROM CODE
                            TO CORE.
                        </h2>

                        <div className="mt-10 text-[11px] tracking-[0.18em] text-white/60">
                            [ Mindbuild Founders ]
                        </div>

                        <div className="mt-4 space-y-5 max-w-[520px] text-[12px] leading-[1.7] text-white/78 font-medium">
                            <p className="uppercase">
                                WE PARTNER WITH AMBITIOUS STARTUPS TO TRANSFORM RAW IDEAS INTO MARKET-READY PRODUCTS. OUR WORK IS DESIGNED TO SCALE AS FAST AS YOUR BUSINESS GROWS.
                            </p>

                            <p className="uppercase">
                                BY INTEGRATING MODERN ANALYTICS AND SEO-FIRST FRONTEND PRACTICES, WE ENSURE YOUR NEW PLATFORM IS A REVENUE-GENERATING ASSET FROM DAY ONE.
                            </p>
                        </div>

                        {/* <div className="mt-8">
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-white/70 hover:text-white transition border-b border-white/30 hover:border-white/70 pb-1"
                                onClick={(e) => e.preventDefault()}
                            >
                                MEET THE TEAM
                            </a>
                        </div> */}

                        {/* bottom mini social proof */}
                        <div className="mt-10 flex items-center gap-4">
                            {/* <div className="flex -space-x-2">
                                {[
                                    "https://randomuser.me/api/portraits/men/32.jpg",
                                    "https://randomuser.me/api/portraits/women/44.jpg",
                                    "https://randomuser.me/api/portraits/men/67.jpg",
                                    "https://randomuser.me/api/portraits/women/12.jpg",
                                ].map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt=""
                                        className="h-9 w-9 rounded-full border border-white/15 object-cover"
                                        draggable={false}
                                    />
                                ))}
                            </div>

                            <div className="text-[11px] tracking-[0.12em] text-white/55 uppercase">
                                EMPOWERING 1,000+ USERS WORLDWIDE
                            </div> */}
                            {/* <Button>
                                VIEW MORE
                            </Button> */}
                            <Link to="/about">
                                <Button>
                                    VIEW MORE
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
