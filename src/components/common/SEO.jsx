import { Helmet } from "react-helmet-async";

const SITE_NAME = "MindBuild";
const BASE_URL = "https://mindbuild.in";
const DEFAULT_IMAGE = `${BASE_URL}/og-cover.jpg`;

export default function SEO({
    title = "MindBuild — Web Design, CRM & Digital Agency",
    description = "MindBuild is a modern web design and development agency creating premium websites, CRM systems, and functional digital solutions for modern businesses.",
    path = "/",
    image = DEFAULT_IMAGE,
    type = "website",
    robots = "index,follow",
    keywords = "MindBuild, web design agency, website development, CRM development, digital agency, functional website agency",
}) {
    const canonical = `${BASE_URL}${path}`;

    return (
        <Helmet>
            <title>{title}</title>

            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="robots" content={robots} />

            <link rel="canonical" href={canonical} />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={image} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
}