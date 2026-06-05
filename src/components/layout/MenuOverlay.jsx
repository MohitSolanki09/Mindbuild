import { useEffect } from "react";
import { Instagram, Twitter, Dribbble, Linkedin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import Container from "../ui/Container";

const items = [
    { label: "ABOUT", href: "/about" },
    { label: "SERVICE", href: "/service" },
    { label: "WORK", href: "/work" },
    { label: "CONTACT", href: "/contact" },
];

export default function MenuOverlay({ open, onClose }) {
    const location = useLocation();

    // useEffect(() => {
    //     if (open) {
    //         const scrollBarWidth =
    //             window.innerWidth - document.documentElement.clientWidth;

    //         document.body.style.overflow = "hidden";
    //         document.body.style.paddingRight = `${scrollBarWidth}px`;
    //     } else {
    //         document.body.style.overflow = "";
    //         document.body.style.paddingRight = "";
    //     }

    //     return () => {
    //         document.body.style.overflow = "";
    //         document.body.style.paddingRight = "";
    //     };
    // }, [open]);
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const menuItems =
        location.pathname === "/"
            ? items
            : [{ label: "HOME", href: "/" }, ...items];

    return (
        <AnimatePresence>
            {open && (
                // <motion.div
                //     className="fixed inset-0 z-[40] text-white"
                //     initial={{ opacity: 0 }}
                //     animate={{ opacity: 1 }}
                //     exit={{ opacity: 0 }}
                //     transition={{ duration: 0.22 }}
                // >
                <motion.div
                    className="fixed inset-0 z-[200] text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                >
                    {/* click anywhere to close */}
                    <button
                        aria-label="Close menu"
                        onClick={onClose}
                        className="absolute inset-0 z-[1] cursor-default"
                    />

                    {/* BACKGROUND */}
                    <div className="absolute inset-0 z-[2] pointer-events-none">
                        <div
                            className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[980px] rounded-full"
                            style={{
                                background:
                                    "radial-gradient(circle at 50% 40%, rgba(160,70,255,0.75), rgba(120,40,220,0.25) 55%, transparent 75%)",
                                filter: "blur(28px)",
                                opacity: 0.85,
                            }}
                        />
                        <div
                            className="absolute top-24 right-[-220px] h-[520px] w-[520px] rounded-full"
                            style={{
                                background:
                                    "radial-gradient(circle at 35% 35%, rgba(120,140,255,0.55), rgba(80,90,255,0.12) 55%, transparent 75%)",
                                filter: "blur(34px)",
                                opacity: 0.55,
                            }}
                        />
                        <div
                            className="absolute bottom-[-260px] left-[-260px] h-[650px] w-[650px] rounded-full"
                            style={{
                                background:
                                    "radial-gradient(circle at 45% 45%, rgba(255,255,255,0.10), rgba(255,255,255,0.02) 55%, transparent 75%)",
                                filter: "blur(48px)",
                                opacity: 0.55,
                            }}
                        />

                        <div
                            className="absolute inset-0"
                            style={{
                                backdropFilter: "blur(44px)",
                                WebkitBackdropFilter: "blur(44px)",
                                background:
                                    "radial-gradient(900px 650px at 70% 10%, rgba(160,70,255,0.60), transparent 62%), radial-gradient(900px 650px at 25% 40%, rgba(130,50,220,0.42), transparent 62%), rgba(0,0,0,0.35)",
                            }}
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    "radial-gradient(1200px 900px at 50% 25%, rgba(0,0,0,0.10), rgba(0,0,0,0.78))",
                            }}
                        />
                    </div>

                    {/* CONTENT */}
                    <Container className="relative z-[3] h-full">
                        {/* Center menu */}
                        <div className="h-full flex items-center justify-center">
                            <div className="text-center space-y-4 md:space-y-6">
                                {menuItems.map((it, i) => (
                                    <motion.div
                                        key={it.href}
                                        initial={{ y: 14, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: 14, opacity: 0 }}
                                        transition={{ delay: 0.05 * i, duration: 0.28 }}
                                    >
                                        <Link
                                            to={it.href}
                                            onClick={onClose}
                                            className="menuItem block text-[52px] md:text-[64px] leading-[1.1] tracking-[0.08em]"
                                        >
                                            {it.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom row */}
                        {/* <div className="absolute left-0 right-0 bottom-6 px-6 flex items-center justify-between text-[11px] tracking-[0.18em] text-white/70">
                            <div>[ LOCATED IN INDIA ]</div>

                            <div className="juno-footer-block">
                                <div className="flex items-center gap-3 text-white/70">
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
                                </div>
                            </div>

                            <div className="text-white/60">[ ©2026 MINDBUILD ]</div>
                        </div> */}
                        <div className="absolute left-0 right-0 bottom-6 px-4 sm:px-6">
                            <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] text-white/70">

                                <div className="text-center md:text-left leading-[1.5]">
                                    [ LOCATED IN INDIA ]
                                </div>

                                {/* <div className="flex items-center justify-center gap-3 text-white/70">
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
                                <div className="flex items-center justify-center gap-3 text-white/70">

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

                                <div className="text-center md:text-right leading-[1.5] text-white/60">
                                    [ ©2026 MINDBUILD ]
                                </div>
                            </div>
                        </div>
                    </Container>
                </motion.div>
            )}
        </AnimatePresence>
    );
}