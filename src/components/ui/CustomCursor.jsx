import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            const isTouch =
                "ontouchstart" in window || navigator.maxTouchPoints > 0;
            setEnabled(window.innerWidth > 991 && !isTouch);
        };

        checkDevice();
        window.addEventListener("resize", checkDevice);

        return () => window.removeEventListener("resize", checkDevice);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        let animationFrame;

        const move = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }
        };

        const animate = () => {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;

            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        const onEnter = () => setHovering(true);
        const onLeave = () => setHovering(false);

        const interactive = document.querySelectorAll(
            "a, button, [role='button'], input, textarea, select, .cursor-hover"
        );

        interactive.forEach((el) => {
            el.addEventListener("mouseenter", onEnter);
            el.addEventListener("mouseleave", onLeave);
        });

        window.addEventListener("mousemove", move);
        animationFrame = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", move);
            cancelAnimationFrame(animationFrame);

            interactive.forEach((el) => {
                el.removeEventListener("mouseenter", onEnter);
                el.removeEventListener("mouseleave", onLeave);
            });
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            <div
                ref={ringRef}
                className={`mb-cursor-ring ${hovering ? "is-hover" : ""}`}
            />
            <div
                ref={dotRef}
                className={`mb-cursor-dot ${hovering ? "is-hover" : ""}`}
            />
        </>
    );
}