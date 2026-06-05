import Hero from "../components/sections/Hero";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Features from "../components/sections/Features";
import Stat from "../components/sections/Stat";
import Integrations from "../components/sections/Integrations";
import FeaturedWork from "../components/sections/FeaturedWork";
import Numbers from "../components/sections/Numbers";
import RecentNews from "../components/sections/RecentNews";
import HowWeWorkSection from "../components/sections/HowWeWorkSection";
import SEO from "../components/common/SEO";

export default function Home() {
  return (
    <>
      <SEO
        title="MindBuild — Web Design, CRM & Digital Agency"
        description="MindBuild is a web design and development agency offering modern websites, CRM systems, and scalable digital solutions for startups and businesses."
        path="/"
        keywords="MindBuild, web design agency, CRM development company, website development agency, digital agency, functional website"
      />
      <main className="pt-28">
        <Hero />
        <WhyChooseUs />
        <Features />
        <Stat />
        <Integrations />
        <FeaturedWork />
        <HowWeWorkSection />
        <Numbers />
        {/* <RecentNews /> */}
      </main>
    </>
  );
}
