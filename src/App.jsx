// import { useEffect, useState } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";

// import Navbar from "./components/layout/Navbar";
// import MenuOverlay from "./components/layout/MenuOverlay";
// import BackgroundFX from "./components/ui/BackgroundFX";
// import FooterJuno from "./components/sections/FooterJuno";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Service from "./pages/Service";
// import Work from "./pages/Work";
// import Contact from "./pages/Contact";

// import ScrollToTop from "./components/utils/ScrollToTop";
// import LenisProvider from "./components/utils/LenisProvider";
// import AOSProvider from "./components/utils/AOSProvider";
// import MindBuildChatbot from "./components/sections/MindBuildChatbot";
// import MindBuild404Page from "./components/sections/Error404";
// import ProjectDetail from "./components/sections/ProjectDetail";

// export default function App() {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   const is404 = !["/", "/about", "/service", "/work", "/contact"].includes(
//     location.pathname
//   );

//   return (
//     <div className="relative min-h-screen bg-black text-white">
//       <BackgroundFX />

//       {/* utilities */}
//       <LenisProvider />
//       <AOSProvider />
//       <ScrollToTop />

//       <div className="relative z-10">

//         {/* hide header on 404 */}
//         {!is404 && (
//           <>
//             <Navbar open={open} onToggle={() => setOpen((v) => !v)} />
//             <MenuOverlay open={open} onClose={() => setOpen(false)} />
//           </>
//         )}

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/service" element={<Service />} />
//           <Route path="/work" element={<Work />} />
//           <Route path="/work/:slug" element={<ProjectDetail />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="*" element={<MindBuild404Page />} />
//         </Routes>

//         {/* hide chatbot + footer on 404 */}
//         {!is404 && <MindBuildChatbot />}
//         {!is404 && <FooterJuno />}

//       </div>
//     </div>
//   );
// }








// import { useEffect, useState } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";

// import Navbar from "./components/layout/Navbar";
// import MenuOverlay from "./components/layout/MenuOverlay";
// import BackgroundFX from "./components/ui/BackgroundFX";
// import FooterJuno from "./components/sections/FooterJuno";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Service from "./pages/Service";
// import Work from "./pages/Work";
// import Contact from "./pages/Contact";

// import ScrollToTop from "./components/utils/ScrollToTop";
// import LenisProvider from "./components/utils/LenisProvider";
// import AOSProvider from "./components/utils/AOSProvider";
// import MindBuildChatbot from "./components/sections/MindBuildChatbot";
// import MindBuild404Page from "./components/sections/Error404";
// import ProjectDetail from "./components/sections/ProjectDetail";

// // ✅ NEW IMPORTS
// import PageTransition from "./components/ui/PageTransition";
// import PageWrapper from "./components/ui/PageWrapper";

// export default function App() {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   // ✅ NEW STATE
//   const [isTransitioning, setIsTransitioning] = useState(true);

//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   // ✅ TRIGGER TRANSITION ON ROUTE CHANGE
//   useEffect(() => {
//     setIsTransitioning(true);

//     const timer = setTimeout(() => {
//       setIsTransitioning(false);
//     }, 800); // timing control (600–900 best)

//     return () => clearTimeout(timer);
//   }, [location.pathname]);

//   const is404 = !["/", "/about", "/service", "/work", "/contact"].includes(
//     location.pathname
//   );



//   return (
//     <div className="relative min-h-screen bg-black text-white">
//       <BackgroundFX />

//       {/* utilities */}
//       <LenisProvider />
//       <AOSProvider />
//       <ScrollToTop />

//       {/* ✅ PAGE TRANSITION OVERLAY */}
//       <PageTransition isTransitioning={isTransitioning} />

//       <div className="relative z-10">

//         {/* hide header on 404 */}
//         {!is404 && (
//           <>
//             <Navbar open={open} onToggle={() => setOpen((v) => !v)} />
//             <MenuOverlay open={open} onClose={() => setOpen(false)} />
//           </>
//         )}

//         {/* ✅ ANIMATED ROUTES */}
//         <AnimatePresence mode="wait">
//           <Routes location={location} key={location.pathname}>

//             <Route path="/" element={
//               <PageWrapper>
//                 <Home />
//               </PageWrapper>
//             } />

//             <Route path="/about" element={
//               <PageWrapper>
//                 <About />
//               </PageWrapper>
//             } />

//             <Route path="/service" element={
//               <PageWrapper>
//                 <Service />
//               </PageWrapper>
//             } />

//             <Route path="/work" element={
//               <PageWrapper>
//                 <Work />
//               </PageWrapper>
//             } />

//             <Route path="/work/:slug" element={
//               <PageWrapper>
//                 <ProjectDetail />
//               </PageWrapper>
//             } />

//             <Route path="/contact" element={
//               // <PageWrapper>
//               <Contact />
//               // </PageWrapper>
//             } />

//             <Route path="*" element={<MindBuild404Page />} />

//           </Routes>
//         </AnimatePresence>

//         {/* hide chatbot + footer on 404 */}
//         {!is404 && <MindBuildChatbot />}
//         {!is404 && <FooterJuno />}

//       </div>
//     </div>
//   );
// }







































import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/layout/Navbar";
import MenuOverlay from "./components/layout/MenuOverlay";
import BackgroundFX from "./components/ui/BackgroundFX";
import FooterJuno from "./components/sections/FooterJuno";

import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Work from "./pages/Work";
import Contact from "./pages/Contact";

import ScrollToTop from "./components/utils/ScrollToTop";
import LenisProvider from "./components/utils/LenisProvider";
import AOSProvider from "./components/utils/AOSProvider";
import MindBuildChatbot from "./components/sections/MindBuildChatbot";
import MindBuild404Page from "./components/sections/Error404";
import ProjectDetail from "./components/sections/ProjectDetail";

import PageTransition from "./components/ui/PageTransition";
import PageWrapper from "./components/ui/PageWrapper";
import CustomCursor from "./components/ui/CustomCursor";

export default function App() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [canShowPageTransition, setCanShowPageTransition] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ✅ allow PageTransition only after first paint
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setCanShowPageTransition(true);
    });

    return () => cancelAnimationFrame(id);
  }, []);

  // ✅ run transition only on real route changes, never on first load
  useEffect(() => {
    if (!canShowPageTransition) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setIsTransitioning(true);

    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [location.pathname, canShowPageTransition]);

  const is404 =
    !["/", "/about", "/service", "/work", "/contact"].includes(location.pathname) &&
    !location.pathname.startsWith("/work/");

  useEffect(() => {
    const path = location.pathname;

    if (path === "/") {
      document.title = "MindBuild — Think. Design. Build.";
    } else if (path === "/about") {
      document.title = "About — MindBuild";
    } else if (path === "/service") {
      document.title = "Services — MindBuild";
    } else if (path === "/work") {
      document.title = "Work — MindBuild";
    } else if (path.startsWith("/work/")) {
      document.title = "Project — MindBuild";
    } else if (path === "/contact") {
      document.title = "Contact — MindBuild";
    } else {
      document.title = "MindBuild";
    }
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-black text-white">
      <BackgroundFX />

      {/* utilities */}
      <LenisProvider />
      <AOSProvider />
      <ScrollToTop />
      <CustomCursor />

      {/* ✅ PAGE TRANSITION OVERLAY */}
      {canShowPageTransition && (
        <PageTransition isTransitioning={isTransitioning} />
      )}

      <div className="relative z-10">
        {/* hide header on 404 */}
        {!is404 && (
          <>
            <Navbar open={open} onToggle={() => setOpen((v) => !v)} />
            <MenuOverlay open={open} onClose={() => setOpen(false)} />
          </>
        )}

        {/* ✅ ANIMATED ROUTES */}
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />

            <Route
              path="/about"
              element={
                <PageWrapper>
                  <About />
                </PageWrapper>
              }
            />

            <Route
              path="/service"
              element={
                <PageWrapper>
                  <Service />
                </PageWrapper>
              }
            />

            <Route
              path="/work"
              element={
                <PageWrapper>
                  <Work />
                </PageWrapper>
              }
            />

            <Route
              path="/work/:slug"
              element={
                <PageWrapper>
                  <ProjectDetail />
                </PageWrapper>
              }
            />

            <Route
              path="/contact"
              element={
                <Contact />
              }
            />

            <Route path="*" element={<MindBuild404Page />} />
          </Routes>
        </AnimatePresence>

        {/* hide chatbot + footer on 404 */}
        {!is404 && <MindBuildChatbot isMenuOpen={open} />}
        {!is404 && <FooterJuno />}
      </div>
    </div>
  );
}