// import AboutHero from "../components/sections/AboutHero";

// export default function About() {
//     return (
//         <main className="pt-24">
//             <AboutHero />

//         </main>
//     );
// }










import Container from "../components/ui/Container";
import AboutHeroStuxen from "../components/sections/AboutHeroStuxen";
import AboutCoreValues from "../components/sections/AboutCoreValues";
import AboutTestimonials from "../components/sections/AboutTestimonials";
import AboutFAQ from "../components/sections/AboutFAQ";
import OurProcess from "../components/sections/OurProcess";
import SEO from "../components/common/SEO";

export default function About() {
    return (
        <>
            <SEO
                title="About MindBuild — Web & Digital Agency"
                description="Learn about MindBuild, a web design and development agency focused on building modern websites, CRM systems, and scalable digital solutions."
                path="/about"
                keywords="about MindBuild, web design agency, digital agency, website company"
            />
            <main className="pt-28">
                <Container>
                    <AboutHeroStuxen />
                </Container>

                <Container className="mt-16">
                    <AboutCoreValues />
                </Container>

                <Container className="mt-16">
                    <OurProcess />
                </Container>

                <Container className="mt-16">
                    <AboutTestimonials />
                </Container>

                <Container className="mt-16 mb-24">
                    <AboutFAQ />
                </Container>
            </main>
        </>
    );
}
