import Button from "../ui/Button";
import { Link } from 'react-router-dom';

const cards = [
    {
        title: "Frontend Development",
        desc: "Crafting pixel-perfect, lightning-fast interfaces using React and Next.js for a seamless user experience.",
        icon: "https://framerusercontent.com/images/QQGJ7h7mxaQvLoTCnwskzb71ih0.png",
    },
    {
        title: "UI/UX Architecture",
        desc: "esigning intuitive user journeys that bridge the gap between complex logic and beautiful aesthetics.",
        icon: "https://framerusercontent.com/images/EHwYuze1vsSfiC8deDHY8un09A.png",
    },
    {
        title: "Scalable Web Apps",
        desc: "Building robust, future-proof applications that grow alongside your business without technical debt",
        icon: "https://framerusercontent.com/images/bNNjuvgf58txVgM03hWZ52Uqo.png",
    },
    {
        title: "Performance Optimization",
        desc: "Auditing and accelerating your digital platforms to achieve perfect Core Web Vitals and SEO rankings.",
        icon: "https://framerusercontent.com/images/dWGuyJ8rOozxxqW03rgLr5HnIF8.png",
    },
    {
        title: "API & Systems Integration",
        desc: "Connecting your platform to the tools you use most, from SAP systems to custom third-party APIs",
        icon: "https://framerusercontent.com/images/ca34hHTDOd6BV1jqSm8Ap0I9Qk.png",
    },
    {
        title: "Dedicated Maintenance",
        desc: "Providing long-term technical support to ensure your startup stays ahead of the competition.",
        icon: "https://framerusercontent.com/images/dRZ2LKsPBayzckJrxlUbnrqJ8zM.png",
    },
];

export default function Features() {
    return (
        <section className="relative pt-24 pb-28">
            <div className="mx-auto max-w-[1200px] px-6">
                {/* Title Wrap */}
                <div className="text-center">
                    <div className="inline-flex items-center rounded-md border border-white/10 bg-white/0 px-3 py-1 text-[11px] tracking-[0.22em] text-white/70">
                        [ OUR CORE SPECIALTIES ]
                    </div>

                    <h2 className="mt-6 juno-h2">
                        <span className="juno-title-grad">
                            WE PROVIDE THE TECHNICAL ENGINE THAT POWERS MODERN STARTUPS.
                        </span>
                    </h2>

                    {/* Button */}
                    <div className="mt-7 flex justify-center">
                        {/* <a href="/contact" className="juno-pill">
                            <span className="juno-pill__text">let&apos;s talk</span>
                            <span className="juno-pill__dot">
                                <span className="juno-pill__arrow" />
                            </span>

                        </a> */}
                        <Link to="/contact">
                            <Button>
                                let&apos;s talk
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Cards */}
                <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {cards.map((c) => (
                        <div key={c.title} className="juno-feature-card">
                            {/* Big watermark icon */}
                            <img
                                src={c.icon}
                                alt=""
                                className="juno-feature-watermark"
                                draggable={false}
                            />

                            {/* Main icon */}
                            <img
                                src={c.icon}
                                alt=""
                                className="juno-feature-icon"
                                draggable={false}
                            />

                            <div className="juno-feature-content">
                                <p className="juno-feature-title">
                                    <span className="juno-title-grad">{c.title}</span>
                                </p>
                                <p className="juno-feature-desc">{c.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
