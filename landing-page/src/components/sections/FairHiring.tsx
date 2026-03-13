"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scale, EyeOff, ShieldAlert, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function FairHiring() {
    const containerRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text reveal
            gsap.fromTo(
                ".fairness-text",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                    }
                }
            );

            // Feature Cards staggered scale up
            gsap.fromTo(
                ".fairness-card",
                { y: 60, opacity: 0, scale: 0.9 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 75%",
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="fairness"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background dark:bg-[#0c0d10] py-32 flex flex-col justify-center"
        >
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent dark:from-[#0a0a0a]" />

            <div className="container px-8 max-w-5xl mx-auto flex flex-col items-center text-center">

                <div className="fairness-text mb-6 w-16 h-16 rounded-2xl bg-brand-moss/10 flex items-center justify-center border border-brand-moss/20">
                    <Scale className="w-8 h-8 text-brand-moss" />
                </div>

                <h2 className="fairness-text text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight mb-6 max-w-3xl">
                    Structural <span className="text-brand-moss italic text-gradient">Integrity.</span> Built in.
                </h2>

                <p className="fairness-text text-lg text-muted font-sans text-balance mb-20 max-w-2xl">
                    Bias shouldn't be an afterthought. FairHire is designed from the ground up to enforce objective screening, anonymize applicant data, and visually flag process imbalances before they become systemic issues.
                </p>

                <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

                    {/* Card 1 */}
                    <div className="fairness-card relative group rounded-2xl border border-border bg-white/5 p-8 text-left overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-brand-moss opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <EyeOff className="w-6 h-6 text-brand-moss mb-5" />
                        <h3 className="text-xl font-display font-medium mb-3">Blind Screening</h3>
                        <p className="text-sm text-muted font-sans leading-relaxed">
                            Automatically redact names, schools, and demographic identifiers from resumes. Focus solely on skills, experience, and capability.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="fairness-card relative group rounded-2xl border border-border bg-white/5 p-8 text-left overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-brand-rust opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <ShieldAlert className="w-6 h-6 text-brand-rust mb-5" />
                        <h3 className="text-xl font-display font-medium mb-3">Bias Alerts</h3>
                        <p className="text-sm text-muted font-sans leading-relaxed">
                            Real-time alerts triggered when interviewer scorecards show significant negative statistical deviation against specific applicant groups.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="fairness-card relative group md:col-span-2 lg:col-span-1 rounded-2xl border border-border bg-white/5 p-8 text-left overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-brand-teal opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <CheckCircle className="w-6 h-6 text-brand-teal mb-5" />
                        <h3 className="text-xl font-display font-medium mb-3">Standardized Grading</h3>
                        <p className="text-sm text-muted font-sans leading-relaxed">
                            Enforce rubric-based scorecarding. Prevent vague "culture fit" rejections by requiring calibrated, skill-specific feedback for every candidate.
                        </p>
                    </div>

                </div>

                {/* Abstract Data Visualization elements */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mt-24 mb-12"></div>

                <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 px-4 opacity-70">
                    <div className="flex items-center gap-3 w-full max-w-[200px]">
                        <span className="text-xs font-mono text-muted uppercase">Bias detected</span>
                        <div className="h-1 flex-1 bg-red-500/20 rounded"><div className="w-[10%] h-full bg-red-500 rounded"></div></div>
                    </div>

                    <div className="flex items-center gap-3 w-full max-w-[200px]">
                        <span className="text-xs font-mono text-muted uppercase">Calibration</span>
                        <div className="h-1 flex-1 bg-green-500/20 rounded"><div className="w-[95%] h-full bg-green-500 rounded"></div></div>
                    </div>

                    <div className="flex items-center gap-3 w-full max-w-[200px]">
                        <span className="text-xs font-mono text-muted uppercase">Demographic variance</span>
                        <div className="h-1 flex-1 bg-yellow-500/20 rounded"><div className="w-[4%] h-full bg-yellow-500 rounded"></div></div>
                    </div>
                </div>

            </div>
        </section>
    );
}
