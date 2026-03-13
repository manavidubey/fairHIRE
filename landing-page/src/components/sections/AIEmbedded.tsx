"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, Cpu, Binary, Fingerprint } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: Binary,
        title: "Contextual Resume Parsing",
        desc: "FairHire doesn't just match keywords. Our models understand semantic experience, extracting actual capabilities rather than just buzzwords."
    },
    {
        icon: Cpu,
        title: "Automated Scorecard Synthesis",
        desc: "End the administrative burden. Our system digests raw interviewer notes into calibrated, structured scorecards instantly."
    },
    {
        icon: Fingerprint,
        title: "Skill-Gap Identification",
        desc: "Applicants receive precise, actionable feedback on missing skills compared to role requirements, powered by industry-wide data."
    }
];

export function EmbeddedIntelligence() {
    const containerRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".ai-header",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: containerRef.current, start: "top 70%" }
                }
            );

            gsap.fromTo(
                ".ai-card",
                { y: 60, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: { trigger: gridRef.current, start: "top 75%" }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="ai"
            ref={containerRef}
            className="relative w-full bg-background dark:bg-[#08090a] py-32"
        >
            <div className="container px-8 max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">

                {/* Left header */}
                <div className="w-full md:w-1/3 sticky top-32">
                    <div className="ai-header w-12 h-12 rounded-xl bg-muted/10 flex items-center justify-center mb-6">
                        <BrainCircuit className="w-6 h-6 text-foreground" />
                    </div>
                    <h2 className="ai-header text-4xl lg:text-5xl font-display font-medium tracking-tight mb-6">
                        Invisible <span className="text-brand-clay italic">Intelligence.</span>
                    </h2>
                    <p className="ai-header text-muted font-sans text-balance">
                        We don't do flashy generic AI. Our models are deeply embedded directly into the infrastructure to solve highly specific, high-friction operational tasks.
                    </p>
                </div>

                {/* Right Cards */}
                <div ref={gridRef} className="w-full md:w-2/3 flex flex-col gap-6">
                    {features.map((feat, i) => {
                        const Icon = feat.icon;
                        return (
                            <div key={i} className="ai-card p-8 rounded-2xl glass-panel group hover:bg-white/5 transition-colors border border-border">
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center shrink-0">
                                        <Icon className="w-5 h-5 text-muted group-hover:text-brand-clay transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-display font-medium mb-3 text-foreground">{feat.title}</h3>
                                        <p className="text-sm font-sans text-muted leading-relaxed">
                                            {feat.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    );
}
