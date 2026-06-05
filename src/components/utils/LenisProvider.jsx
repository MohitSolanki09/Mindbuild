// import { useEffect } from "react";
// import Lenis from "lenis";

// export default function LenisProvider() {
//     useEffect(() => {
//         const lenis = new Lenis({
//             duration: 1.1,
//             smoothWheel: true,
//             smoothTouch: false,
//             wheelMultiplier: 0.95,
//         });

//         let rafId;
//         const raf = (time) => {
//             lenis.raf(time);
//             rafId = requestAnimationFrame(raf);
//         };
//         rafId = requestAnimationFrame(raf);

//         return () => {
//             cancelAnimationFrame(rafId);
//             lenis.destroy();
//         };
//     }, []);

//     return null;
// }













import { useEffect } from "react";
import Lenis from "lenis";

export default function LenisProvider() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => 1 - Math.pow(1 - t, 4),
            smoothWheel: true,
            smoothTouch: true,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // VERY IMPORTANT
        lenis.on("scroll", () => {
            window.dispatchEvent(new Event("scroll"));
        });

        return () => {
            lenis.destroy();
        };
    }, []);

    return null;
}