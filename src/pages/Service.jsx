import React from 'react'
import ServiceHero from '../components/sections/ServiceHero'
import Container from '../components/ui/Container'
import ServiceTraitsSection from '../components/sections/ServiceTraitsSection'
import ServicesSection from '../components/sections/ServiceWeProvides'
import SEO from "../components/common/SEO";



export default function Service() {
    return (
        <>
            <SEO
                title="Services — Web Design, CRM & Development | MindBuild"
                description="Explore MindBuild services including website design, web development, CRM systems, functional business websites, and digital product experiences."
                path="/service"
                keywords="web design services, CRM development, business website development, functional website agency, MindBuild services"
            />
            <div>
                {/* <Container> */}
                <ServiceHero />
                {/* </Container> */}
                <ServiceTraitsSection />
                <ServicesSection />
            </div>
        </>
    )
}
