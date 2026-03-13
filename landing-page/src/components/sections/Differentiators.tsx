"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const comparisons = [
    { legacy: "Database purely for Recruiter tracking", modern: "Two-way portal for Candidate and Recruiter" },
    { legacy: "Candidates get ghosted in the 'black hole'", modern: "Total stage transparency for every application" },
    { legacy: "Manual resume screening introduces bias", modern: "Intelligent blind-screening by default" },
    { legacy: "Siloed tools for sourcing, scheduling, testing", modern: "Unified Operational Interface" },
    { legacy: "Culture-fit rejections with no data back-up", modern: "Structured rubrics & scorecard synthesis" }
];

export function Differentiators() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const rows = gsap.utils.toArray(".compare-row");
            gsap.fromTo(
                rows,
                { scaleX: 0.95, opacity: 0, y: 20 },
                {
                    scaleX: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: { trigger: containerRef.current, start: "top 60%" }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="differentiators"
            ref={containerRef}
            className="relative w-full bg-[#050505] dark text-foreground py-32"
        >
            <div className="container px-8 max-w-5xl mx-auto flex flex-col items-center">

                <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-16 text-center text-balance w-full max-w-2xl">
                    Why traditional Applicant Tracking Systems fail.
                </h2>

                <div className="w-full flex flex-col gap-4">

                    <div className="grid grid-cols-2 gap-4 px-6 pb-4 border-b border-white/10 text-xs font-mono text-muted uppercase tracking-wider">
                        <div>Legacy ATS</div>
                        <div className="text-brand-champagne">The FairHire Architecture</div>
                    </div>

                    {comparisons.map((comp, i) => (
                        <div key={i} className="compare-row grid grid-cols-2 gap-4 group">
                            {/* Legacy Column */}
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4 text-muted/80 font-sans text-sm md:text-base transition-colors group-hover:bg-white/10">
                                <X className="w-5 h-5 text-red-500/50 shrink-0" />
                                {comp.legacy}
                            </div>

                            {/* FairHire Column */}
                            <div className="p-6 rounded-2xl bg-white/10 border border-brand-slate/30 flex items-center gap-4 font-medium font-sans text-sm md:text-base relative overflow-hidden transition-all group-hover:-translate-y-1 group-hover:shadow-[0_10px_40px_rgba(242,233,216,0.05)]">
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 transition-transform"></div>
                                <Check className="w-5 h-5 text-brand-champagne shrink-0 relative z-10" />
                                <span className="relative z-10 text-brand-ivory">{comp.modern}</span>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
