// import Button from "../ui/Button";
// import CubeField from "./CubeField";

// export default function Hero() {
//     return (
//         <section className="relative">
//             {/* cubes live full width */}
//             <CubeField />

//             {/* content stays inside 1200px */}
//             <div className="mx-auto max-w-[1200px] px-6">
//                 <div className="max-w-[620px] pt-10">
//                     <div className="text-[11px] tracking-[0.18em] text-white/70">
//                         [ WELCOME TO Mindbuild ]
//                     </div>

//                     <h1 className="mt-5 text-[56px] leading-[0.95] tracking-[-0.02em] md:text-[78px]">
//                         WHERE 
//                         <br />
//                         <span className="text-white/55"> IMAGINATION </span>MEETS
//                         <br />
//                         CLEAN  <span className="text-white/55">CODE</span>
//                     </h1>

//                     <div className="mt-8 inline-flex items-center rounded-full text-black">
//                         <Button>
//                             BOOK A STRATEGY CALL
//                         </Button>
//                     </div>

//                     <p className="mt-10 max-w-[520px] text-[12px] leading-5 tracking-[0.08em] text-white/85 uppercase">
//                         We transform complex ideas into intuitive digital experiences. From pixel-perfect designs to seamless deployment, we build the future of your business.
//                     </p>

//                     <div className="mt-10 text-[11px] tracking-[0.18em] text-white/80 uppercase">
//                         Our Clients 2025-26©
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }








import Button from "../ui/Button";
import CubeField from "./CubeField";
import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="relative overflow-hidden">

            {/* cubes in background */}
            <div className="absolute inset-0 -z-10">
                <CubeField />
            </div>

            {/* content stays inside 1200px */}
            <div className="relative z-10 mx-auto max-w-[1200px] px-6">
                <div className="max-w-[620px] pt-10">

                    <div className="text-[11px] tracking-[0.18em] text-white/70">
                        [ WELCOME TO Mindbuild ]
                    </div>

                    <h1 className="mt-5 text-[56px] leading-[0.95] tracking-[-0.02em] md:text-[78px]">
                        WHERE
                        <br />
                        <span className="text-white/55"> IMAGINATION </span>MEETS
                        <br />
                        CLEAN <span className="text-white/55">CODE</span>
                    </h1>

                    <div className="mt-8 inline-flex items-center rounded-full text-black">
                        <Link to="tel:+919316636271">
                            <Button>
                                BOOK A STRATEGY CALL
                            </Button>
                        </Link>
                    </div>

                    <p className="mt-10 max-w-[520px] text-[12px] leading-5 tracking-[0.08em] text-white/85 uppercase">
                        We transform complex ideas into intuitive digital experiences.
                        From pixel-perfect designs to seamless deployment,
                        we build the future of your business.
                    </p>

                    <div className="mt-10 text-[11px] tracking-[0.18em] text-white/80 uppercase">
                        Our Clients 2025-26©
                    </div>

                </div>
            </div>
        </section>
    );
}