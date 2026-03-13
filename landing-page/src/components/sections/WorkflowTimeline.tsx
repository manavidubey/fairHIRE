"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    { step: "01", title: "Application Portal", detail: "Candidates enter via a unified, transparent application portal designed for conversion.", color: "from-brand-teal/20" },
    { step: "02", title: "Blind Screening", detail: "Bias vectors (names, schools, demographics) are instantly redacted by the system.", color: "from-brand-slate/20" },
    { step: "03", title: "Intelligent Ranking", detail: "Semantic capability matching against the exact role rubrics and requirements.", color: "from-brand-moss/20" },
    { step: "04", title: "Structured Interviews", detail: "Standardized, calibrated feedback gathered objectively across the entire panel.", color: "from-brand-rust/20" },
    { step: "05", title: "Scorecard Synthesis", detail: "Notes synthesized automatically to flag implicit bias and highlight true aptitude.", color: "from-brand-champagne/20" },
    { step: "06", title: "Transparent Decision", detail: "Radical transparency on the final outcome provided to both applicant and team.", color: "from-brand-teal/20" }
];

export function WorkflowTimeline() {
    const containerRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Animate grid items staggering in with a 3D flip and scale
            const items = gsap.utils.toArray(".bento-item");

            gsap.fromTo(
                items,
                { opacity: 0, scale: 0.8, y: 100, rotateX: -20 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: "back.out(1.5)",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 75%",
                    }
                }
            );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="workflow"
            ref={containerRef}
            className="relative w-full bg-[#030303] py-32 overflow-hidden border-t border-border"
        >
            {/* Ambient background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-teal/5 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="container px-8 z-10 max-w-7xl mx-auto flex flex-col">

                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-balance">
                        The <span className="text-brand-ivory italic">End-to-End</span> Flow.
                    </h2>
                    <p className="text-muted font-sans max-w-sm text-lg text-balance">
                        A seamless, bias-resistant pipeline from the first click to the final offer.
                    </p>
                </div>

                {/* Bento Grid layout */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {steps.map((stage, i) => (
                        <div
                            key={i}
                            className="bento-item group relative h-[280px] rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-brand-teal/50 transition-all duration-500 cursor-default"
                        >
                            {/* Hover Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${stage.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>

                            {/* Internal Content */}
                            <div className="absolute inset-0 p-8 flex flex-col bg-background/50">

                                <div className="flex justify-between items-start mb-auto">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-display text-xl font-bold group-hover:scale-110 group-hover:bg-brand-teal/20 transition-all duration-500 shadow-lg">
                                        {stage.step}
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-muted opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-brand-teal" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-display font-medium mb-3 text-foreground group-hover:text-brand-ivory transition-colors duration-300">
                                        {stage.title}
                                    </h3>
                                    <p className="text-muted font-sans text-balance leading-relaxed group-hover:text-muted-foreground transition-colors duration-300">
                                        {stage.detail}
                                    </p>
                                </div>

                            </div>

                            {/* Reflection Sweep on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
