import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import { projects } from "../../data/projectsData";
import Button from '../ui/Button'

export default function ProjectDetail() {
    const { slug } = useParams();

    const project = useMemo(
        () => projects.find((item) => item.slug === slug),
        [slug]
    );

    if (!project) {
        return (
            <section className="relative min-h-screen py-24 text-white md:py-32">
                <Container>
                    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
                        <h1 className="text-[34px] md:text-[52px] tracking-[-0.04em]">
                            Project not found
                        </h1>
                        <p className="mt-4 text-white/60">
                            This project may not exist or the slug is incorrect.
                        </p>
                        <Link
                            to="/work"
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm text-white/85"
                        >
                            <ArrowLeft size={16} />
                            Back to Work
                        </Link>
                    </div>
                </Container>
            </section>
        );
    }

    return (
        <section className="relative overflow-hidden py-16 text-white sm:py-20 md:py-24">
            {/* soft background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-[-140px] h-[320px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(114,90,255,0.18),transparent_68%)] blur-[110px]" />
            </div>

            <Container className="relative z-10">
                {/* top nav */}
                <div className="mb-8 flex items-center justify-between md:mb-10">
                    <Link
                        to="/work"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 backdrop-blur-xl transition hover:bg-white/[0.08]"
                    >
                        <ArrowLeft size={16} />
                        Back to Work
                    </Link>

                    <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/45 md:inline-flex">
                        {project.year}
                    </div>
                </div>

                {/* hero intro */}
                <div className="mx-auto max-w-[920px] text-center">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                        {project.category}
                    </div>

                    <h1 className="mt-4 text-[36px] leading-[0.95] tracking-[-0.05em] text-white sm:text-[48px] md:text-[68px]">
                        {project.title}
                    </h1>

                    <p className="mx-auto mt-5 max-w-[760px] text-[14px] leading-7 text-white/62 sm:text-[15px] md:text-[17px] md:leading-8">
                        {project.overview}
                    </p>
                </div>

                {/* main image */}
                <div className="mt-10 overflow-hidden border border-white/10 bg-black/20 shadow-[0_24px_80px_rgba(0,0,0,0.28)] md:mt-12 rounded-[30px] border border-white/10 bg-white/[0.04] p-[8px]">
                    <img
                        src={project.heroImage}
                        alt={project.title}
                        className="h-[260px] w-full object-cover sm:h-[340px] md:h-[500px] rounded-[20px]"
                    />
                </div>

                {/* <div className="text-center my-8">
                    <Link to="https://vancouverlookout.thedev.ca/" target="_blank">
                        <Button>
                            Visit Now
                        </Button>
                    </Link>
                </div> */}
                <div className="text-center my-8">
                    <Link to={project.liveLink} target="_blank">
                        <Button>
                            Visit Now
                        </Button>
                    </Link>
                </div>


                {/* compact details */}
                <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                    {/* left summary */}
                    <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-6">
                        <div className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                            Project Summary
                        </div>

                        <p className="mt-4 text-[14px] leading-7 text-white/72 md:text-[15px]">
                            <span className="text-white/92">Challenge:</span> {project.challenge}
                        </p>

                        <p className="mt-4 text-[14px] leading-7 text-white/72 md:text-[15px]">
                            <span className="text-white/92">Solution:</span> {project.solution}
                        </p>
                    </div>

                    {/* right meta */}
                    <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-6">
                        <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-5">
                            <div>
                                <div className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                                    Timeline
                                </div>
                                <div className="mt-2 text-[14px] text-white/88 md:text-[15px]">
                                    {project.timeline}
                                </div>
                            </div>

                            <div>
                                <div className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                                    Year
                                </div>
                                <div className="mt-2 text-[14px] text-white/88 md:text-[15px]">
                                    {project.year}
                                </div>
                            </div>
                        </div>

                        <div className="mt-5">
                            <div className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                                Services
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.services.slice(0, 3).map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[13px] text-white/76"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5">
                            <div className="text-[10px] uppercase tracking-[0.18em] text-white/38">
                                Tech Stack
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.tech.slice(0, 3).map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[13px] text-white/68"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* short results strip */}
                <div className="mt-10">
                    <div className="grid gap-4 md:grid-cols-3">
                        {project.results.slice(0, 3).map((item) => (
                            <div
                                key={item}
                                className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
                            >
                                <div className="text-[10px] uppercase tracking-[0.16em] text-white/35">
                                    Result
                                </div>
                                <p className="mt-3 text-[14px] leading-7 text-white/80">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="relative mt-16">
                    {/* ambient background */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="absolute left-1/2 top-[-40px] h-[220px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(118,87,255,0.18),transparent_70%)] blur-[90px]" />
                        <div className="absolute right-[8%] top-[30%] h-[160px] w-[160px] rounded-full bg-[radial-gradient(circle,rgba(84,120,255,0.10),transparent_72%)] blur-[70px]" />
                    </div>

                </div>
                <div className="relative mt-16">
                    {/* ambient glow */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="absolute left-1/2 top-[-40px] h-[220px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(118,87,255,0.18),transparent_70%)] blur-[90px]" />
                        <div className="absolute right-[8%] top-[30%] h-[160px] w-[160px] rounded-full bg-[radial-gradient(circle,rgba(84,120,255,0.10),transparent_72%)] blur-[70px]" />
                    </div>

                    {/* header */}
                    <div className="relative z-10 mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.22em] text-white/38">
                                Gallery
                            </div>
                            <h3 className="mt-3 text-[26px] leading-none tracking-[-0.05em] text-white md:text-[38px]">
                                Selected Visual Frames
                            </h3>
                        </div>

                        <p className="max-w-[360px] text-[13px] leading-6 text-white/38 md:text-right">
                            A compact showcase of the project’s visual direction, interface polish, and overall mood.
                        </p>
                    </div>

                    {/* exact custom structure */}
                    <div className="relative z-10 grid gap-4 md:grid-cols-[1.05fr_1.45fr] md:gap-5">
                        {/* LEFT COLUMN */}
                        <div className="grid gap-4 md:grid-rows-[500px_240px]">
                            {/* left big tall */}
                            <div className="group">
                                <div className="relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-[8px] shadow-[0_24px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl">
                                    <div className="relative h-full overflow-hidden rounded-[24px]">
                                        <img
                                            src={project.gallery[0]}
                                            alt={`${project.title} 1`}
                                            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-[1.03]"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(0,0,0,0.18))]" />
                                    </div>
                                </div>
                            </div>

                            {/* bottom-left small */}
                            <div className="group">
                                <div className="relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-[8px] shadow-[0_20px_70px_rgba(0,0,0,0.20)] backdrop-blur-xl">
                                    <div className="relative h-full overflow-hidden rounded-[24px]">
                                        <img
                                            src={project.gallery[2]}
                                            alt={`${project.title} 3`}
                                            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-[1.03]"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.16))]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="grid gap-4 md:grid-rows-[240px_500px]">
                            {/* top-right wide */}
                            <div className="group">
                                <div className="relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-[8px] shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                                    <div className="relative h-full overflow-hidden rounded-[24px]">
                                        <img
                                            src={project.gallery[1]}
                                            alt={`${project.title} 2`}
                                            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-[1.03]"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.16))]" />
                                    </div>
                                </div>
                            </div>

                            {/* bottom-right big block */}
                            <div className="group">
                                <div className="relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-[8px] shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                                    <div className="relative h-full overflow-hidden rounded-[24px]">
                                        <img
                                            src={project.gallery[3] || project.gallery[1]}
                                            alt={`${project.title} 4`}
                                            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] group-hover:brightness-[1.03]"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.16))]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* cta */}
                <div className="mt-12 flex justify-center">
                    <Link to="/contact">
                        <Button>
                            Start a Similar Project
                        </Button>
                    </Link>
                </div>
            </Container>
        </section>
    );
}