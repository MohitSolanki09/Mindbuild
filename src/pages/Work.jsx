import WorkHeroGrid from "../components/sections/WorkHeroGrid";
import WorkCta from "../components/sections/WorkCta";
import SEO from "../components/common/SEO";

export default function Work() {
    return (
        <>
            <>
                <SEO
                    title="Work & Case Studies — MindBuild"
                    description="Explore selected MindBuild projects and case studies across tourism, industrial manufacturing, digital experience, and modern website design."
                    path="/work"
                    keywords="MindBuild projects, web design portfolio, agency work, case studies, website design examples"
                />
                <WorkHeroGrid />
                <WorkCta />
            </>
        </>
    );
}