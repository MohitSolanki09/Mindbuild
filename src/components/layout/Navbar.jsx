// // new latest

// import Container from "../ui/Container";
// import logo from '../../../public/assets/images/Mindbuild1.svg'
// import { Link } from 'react-router-dom';

// export default function Navbar({ open, onToggle }) {
//     return (
//         <nav className="fixed top-0 left-0 right-0 z-50 w-full">
//             <Container className="py-6 flex items-center justify-between">

//                 {/* Logo */}
//                 {/* <Link to="/" className="flex items-center">
//                     <div className="image">
//                         <img
//                             src={logo}
//                             alt="Mindbuild Logo"
//                             className="h-10 md:h-10"
//                         />

//                     </div>
//                 </Link> */}
//                 <Link to="/" className="flex items-center shrink-0">
//                     <img
//                         src={logo}
//                         alt="Mindbuild Logo"
//                         className="
//             h-8 sm:h-9 md:h-10 lg:h-11
//             w-auto
//             object-contain
//             max-w-[140px] sm:max-w-[160px] md:max-w-[180px]
//         "
//                     />
//                 </Link>

//                 {/* Menu Button */}
//                 <button
//                     onClick={onToggle}
//                     className="
//                         rounded-[10px]
//                         bg-[rgba(248,248,243,0.10)]
//                         backdrop-blur-[40px]
//                         px-4 py-2
//                         flex items-center gap-3
//                         border border-white/10
//                         hover:border-white/20
//                         transition
//                     "
//                 >
//                     <span className="text-white text-xs tracking-[0.16em]">
//                         [ Menu ]
//                     </span>

//                     <span className="relative w-8 h-4 block">

//                         <span
//                             style={{ height: "1.5px" }}
//                             className={`absolute left-0 right-0 bg-white/90 transition-all duration-300 ${open
//                                 ? "top-1/2 -translate-y-1/2 rotate-45"
//                                 : "top-[3px]"
//                                 }`}
//                         />

//                         <span
//                             style={{ height: "1.5px" }}
//                             className={`absolute left-0 right-0 bg-white/90 transition-all duration-300 ${open
//                                 ? "top-1/2 -translate-y-1/2 -rotate-45"
//                                 : "bottom-[3px]"
//                                 }`}
//                         />

//                     </span>
//                 </button>

//             </Container>
//         </nav>
//     );
// }


import Container from "../ui/Container";
import logo from "../../../public/assets/images/Mindbuild1.svg";
import mobileLogo from '../../../public/assets/images/logo.png'
import { Link } from "react-router-dom";

export default function Navbar({ open, onToggle }) {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[300] w-full">
            <Container className="py-6 flex items-center justify-between">
                {/* <Link to="/" className="flex items-center shrink-0">
                    <img
                        src={logo}
                        alt="Mindbuild Logo"
                        className="h-8 sm:h-9 md:h-10 lg:h-11 w-auto object-contain max-w-[140px] sm:max-w-[160px] md:max-w-[180px]"
                    />
                </Link> */}
                {/* <Link to="/" className="flex shrink-0 items-center">
                    <img
                        src={logo}
                        alt="MindBuild Logo"
                        draggable={false}
                        className="
      block w-auto h-auto object-contain select-none
      max-w-[140px] max-h-[32px]
      sm:max-w-[165px] sm:max-h-[36px]
      md:max-w-[185px] md:max-h-[40px]
      lg:max-w-[210px] lg:max-h-[44px]
    "
                    />
                </Link> */}

                <header className="mindbuild-header">
                    {/* <div className="mindbuild-header-inner">
                        <Link to="/" className="mindbuild-logo-wrap">
                            <img
                                src={logo}
                                alt="MindBuild Logo"
                                draggable={false}
                                className="mindbuild-logo-img"
                            />
                        </Link>
                    </div> */}
                    <div className="mindbuild-header-inner">
                        <Link to="/" className="mindbuild-logo-wrap">
                            {/* Desktop Logo */}
                            <img
                                src={logo}
                                alt="MindBuild Logo"
                                draggable={false}
                                className="mindbuild-logo-img desktop-logo"
                            />

                            {/* Mobile Logo */}
                            <img
                                src={mobileLogo}
                                alt="MindBuild Logo"
                                draggable={false}
                                className="mindbuild-logo-img mobile-logo"
                            />
                        </Link>
                    </div>
                </header>

                <button
                    onClick={onToggle}
                    className="
                        rounded-[10px]
                        bg-[rgba(248,248,243,0.10)]
                        backdrop-blur-[40px]
                        px-4 py-2
                        flex items-center gap-3
                        border border-white/10
                        hover:border-white/20
                        transition
                    "
                >
                    <span className="text-white text-xs tracking-[0.16em]">
                        [ Menu ]
                    </span>

                    <span className="relative w-8 h-4 block">
                        <span
                            style={{ height: "1.5px" }}
                            className={`absolute left-0 right-0 bg-white/90 transition-all duration-300 ${open
                                ? "top-1/2 -translate-y-1/2 rotate-45"
                                : "top-[3px]"
                                }`}
                        />

                        <span
                            style={{ height: "1.5px" }}
                            className={`absolute left-0 right-0 bg-white/90 transition-all duration-300 ${open
                                ? "top-1/2 -translate-y-1/2 -rotate-45"
                                : "bottom-[3px]"
                                }`}
                        />
                    </span>
                </button>
            </Container>
        </nav>
    );
}