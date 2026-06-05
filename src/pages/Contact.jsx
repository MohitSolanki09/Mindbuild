// import React from 'react'
// import ContactSection from '../components/sections/ContactSection'
// import FaqSection from '../components/sections/FaqSection'

// export default function () {
//     return (
//         <div>
//             <ContactSection />
//             <FaqSection />
//         </div>
//     )
// }








import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ContactSection from "../components/sections/ContactSection";
import FaqSection from "../components/sections/FaqSection";
import SEO from "../components/common/SEO";

export default function ContactPage() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const el = document.querySelector(location.hash);

            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 100);
            }
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [location]);

    return (
        <>
            <SEO
                title="Contact MindBuild — Start Your Project"
                description="Contact MindBuild for website design, CRM systems, digital products, and modern business website solutions."
                path="/contact"
                keywords="contact MindBuild, web design agency contact, CRM project enquiry, website project enquiry"
            />
            <div>
                <ContactSection />
                <FaqSection />
            </div>
        </>
    );
}