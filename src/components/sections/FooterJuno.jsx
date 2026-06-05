import { Instagram, Twitter, Dribbble, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import LiveClock from "./LiveClock";

const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "Services", path: "/service" },
    { name: "WORK", path: "/work" },
    { name: "CONTACT", path: "/contact" },
];

export default function FooterJuno() {
    return (
        <footer className="juno-footer relative overflow-hidden">
            {/* haze like screenshot */}
            <div className="pointer-events-none absolute inset-0">
                <div className="juno-footer-haze" />
            </div>

            <div className="relative mx-auto max-w-[1220px] px-6 pt-28">
                {/* top grid */}
                <div className="grid gap-14 md:grid-cols-3">
                    {/* LEFT */}
                    <div className="space-y-6">
                        <div className="juno-footer-block">
                            <div className="juno-footer-label">GENERAL CONTACT</div>
                            <a className="juno-footer-link" href="mailto:hello@website.com">
                                contact@mindbuild.in
                            </a>
                        </div>

                        <div className="juno-footer-block">
                            <div className="juno-footer-label">DISCUSS YOUR IDEA</div>

                            <a
                                className="juno-footer-link"
                                href="https://wa.me/919316636271?text=Hi%20MindBuild%2C%20I%20want%20to%20build%20a%20website"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                💬 CHAT ON WHATSAPP
                            </a>
                        </div>

                        <div className="juno-footer-block">
                            <div className="juno-footer-label">FOLLOW US</div>
                            {/* <div className="flex items-center gap-3 text-white/70">
                                <a className="juno-footer-icon" href="#">
                                    <Twitter size={18} />
                                </a>
                                <a className="juno-footer-icon" href="#">
                                    <Instagram size={18} />
                                </a>
                                <a className="juno-footer-icon" href="#">
                                    <Dribbble size={18} />
                                </a>
                                <a className="juno-footer-icon" href="#">
                                    <Linkedin size={18} />
                                </a>
                            </div> */}
                            <div className="flex items-center gap-3 text-white/70">
                                <a
                                    className="juno-footer-icon"
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Twitter size={18} />
                                </a>

                                <a
                                    className="juno-footer-icon"
                                    href="https://www.instagram.com/_mindbuild?igsh=MXdpdnR3ZW5uczc3NA=="
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Instagram size={18} />
                                </a>

                                <a
                                    className="juno-footer-icon"
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Dribbble size={18} />
                                </a>

                                <a
                                    className="juno-footer-icon"
                                    href="https://www.linkedin.com/in/mindbuildagency/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Linkedin size={18} />
                                </a>

                            </div>
                        </div>
                    </div>

                    {/* MIDDLE */}
                    <div className="space-y-6 md:pl-6">
                        <div className="juno-footer-label">QUICK LINKS</div>

                        {/* <div className="space-y-3">
                            {["HOME", "ABOUT", "Services", "WORK", "CONTACT"].map(
                                (t) => (
                                    <a key={t} className="juno-footer-nav" href="#">
                                        {t}
                                    </a>
                                )
                            )}
                        </div> */}
                        <div className="space-y-3">
                            {navLinks.map((item) => (
                                <Link key={item.name} to={item.path} className="juno-footer-nav">
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT */}
                    {/* <div className="space-y-6 md:pl-8">
                        <div className="juno-footer-label">Let’s Connect</div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <input className="juno-footer-input" placeholder="John Doe" />
                            <input className="juno-footer-input" placeholder="hello@email.com" />
                        </div>

                        <button className="juno-footer-subscribe">SUBSCRIBE</button>
                    </div> */}
                    <LiveClock />
                </div>

                {/* giant wordmark */}
                <div className="juno-footer-wordmark">
                    <span className="juno-footer-wordmarkSymbol"></span>MINDBUILD
                </div>

                {/* bottom bar */}
                <div className="juno-footer-bottom">
                    <div className="text-white/55">
                        © COPYRIGHT 2026 MINDBUILD
                    </div>

                    <a className="juno-footer-unlock" href="#">
                        [ UNLOCK ALL ACCESS ]
                    </a>
                </div>
            </div>
        </footer>
    );
}
