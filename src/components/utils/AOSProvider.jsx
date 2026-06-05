// import { useEffect } from "react";
// import AOS from "aos";

// export default function AOSProvider() {
//     useEffect(() => {
//         AOS.init({
//             duration: 800,
//             easing: "ease-out-cubic",
//             once: true,
//             offset: 80,
//         });
//     }, []);

//     return null;
// }





import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider() {
    const location = useLocation();

    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out-cubic",
            once: false,
            mirror: true,
            offset: 80,
        });
    }, []);

    useEffect(() => {
        AOS.refreshHard();
    }, [location]);

    return null;
}