"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ListFilter, BrainCircuit, Users, CalendarDays, ArrowRight, UserPlus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const recruiterFeatures = [
    "Context-aware resume parsing",
    "Intelligent candidate ranking",
    "One-click interview scheduling",
    "Automated scorecard summarization",
    "Compliance & documentation flows"
];

export function RecruiterExperience() {
    const containerRef = useRef<HTMLElement>(null);
    const visualRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Content reveal
            gsap.fromTo(
                ".recruiter-text",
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

            // Workflow items stagger
            gsap.fromTo(
                ".workflow-item",
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: visualRef.current,
                        start: "top 70%",
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="recruiter"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background dark:bg-black/10 overflow-hidden py-32 flex items-center border-y border-border"
        >
            <div className="container px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

                {/* Text Side */}
                <div className="max-w-xl">
                    <div className="recruiter-text mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-foreground/5 w-fit">
                        <span className="w-2 h-2 rounded-full bg-brand-teal"></span>
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans cursor-default">
                            The Recruiter Operating System
                        </span>
                    </div>

                    <h2 className="recruiter-text text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
                        Engineered for <span className="italic text-brand-teal">Velocity.</span>
                    </h2>

                    <p className="recruiter-text text-lg text-muted font-sans text-balance mb-8">
                        Stop switching between five different tools. FairHire consolidates sourcing, screening, scheduling, and evaluation into a single, high-performance interface.
                    </p>

                    <div className="recruiter-text grid sm:grid-cols-2 gap-x-4 gap-y-4 mb-10">
                        {recruiterFeatures.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-3 group">
                                <div className="w-5 h-5 rounded bg-brand-teal/10 flex items-center justify-center shrink-0 mt-0.5 border border-brand-teal/20 group-hover:bg-brand-teal/20 transition-colors">
                                    <ListFilter className="w-3 h-3 text-brand-teal" />
                                </div>
                                <span className="text-sm text-foreground font-sans leading-tight">{feat}</span>
                            </div>
                        ))}
                    </div>

                    <button className="recruiter-text h-12 px-6 rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group">
                        See Recruiter Workflows
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                {/* Visual Side: System Workflow Layout */}
                <div ref={visualRef} className="relative w-full h-[500px] flex flex-col justify-center perspective-1000">

                    <div className="absolute inset-0 bg-brand-teal/10 blur-[120px] rounded-full w-3/4 h-3/4 m-auto pointer-events-none"></div>

                    {/* Kanban / Workflow UI Mockup */}
                    <div className="flex gap-4 h-[400px] overflow-visible w-[140%] relative -left-10 lg:left-0 rotate-y-[10deg] rotate-x-[5deg]">

                        {/* Column 1: Screening */}
                        <div className="workflow-item w-64 glass-panel rounded-2xl border border-white/5 p-4 flex flex-col gap-3 shadow-xl h-[80%] my-auto">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium text-muted uppercase tracking-wider">Screening</span>
                                <span className="text-xs bg-foreground/10 px-2 py-0.5 rounded text-foreground">12</span>
                            </div>

                            {/* Cards */}
                            <div className="bg-background/80 rounded-xl p-3 border border-border hover:border-brand-teal/50 transition-colors cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="font-medium text-sm">Senior Go Engineer</div>
                                    <div className="w-6 h-6 rounded bg-brand-moss/20 text-brand-moss flex justify-center items-center text-[10px] font-bold">92</div>
                                </div>
                                <div className="text-xs text-muted font-sans flex items-center gap-1.5 mt-3">
                                    <Users className="w-3.5 h-3.5" /> 4 Reviewers
                                </div>
                            </div>

                            <div className="bg-background/80 rounded-xl p-3 border border-border hover:border-brand-teal/50 transition-colors cursor-pointer opacity-70">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="font-medium text-sm">Backend Developer</div>
                                    <div className="w-6 h-6 rounded bg-brand-teal/20 text-brand-teal flex justify-center items-center text-[10px] font-bold">88</div>
                                </div>
                                <div className="text-xs text-muted font-sans flex items-center gap-1.5 mt-3">
                                    <Users className="w-3.5 h-3.5" /> 2 Reviewers
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Interviewing (Focused/Elevated) */}
                        <div className="workflow-item w-72 glass-panel rounded-2xl border border-brand-teal/30 bg-white/10 dark:bg-black/40 p-5 flex flex-col gap-4 shadow-2xl z-10 -translate-y-4">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-brand-teal animate-pulse"></div>
                                    <span className="text-xs font-medium text-brand-teal uppercase tracking-wider">Active Interview</span>
                                </div>
                            </div>

                            <div className="bg-background rounded-xl p-4 border border-brand-teal/20 shadow-lg">
                                <div className="mb-4">
                                    <div className="font-medium text-base mb-1">Jane Doe</div>
                                    <div className="text-sm text-muted font-sans">Staff DevOps Engineer</div>
                                </div>

                                <div className="flex gap-2 mb-4">
                                    <div className="px-2 py-1 bg-brand-teal/10 text-brand-teal rounded text-xs font-medium flex items-center gap-1">
                                        <CalendarDays className="w-3 h-3" /> System Design
                                    </div>
                                </div>

                                {/* Intelligent Summary Block */}
                                <div className="bg-foreground/5 rounded-lg p-3 border border-border">
                                    <div className="flex items-center gap-2 mb-2">
                                        <BrainCircuit className="w-3.5 h-3.5 text-brand-teal" />
                                        <span className="text-xs font-medium">Scorecard Summary</span>
                                    </div>
                                    <p className="text-[10px] text-muted leading-relaxed font-sans">
                                        Strong cultural fit. Both interviewers noted exceptional distributed systems knowledge. Recommended to pass to final round.
                                    </p>
                                </div>

                                <button className="w-full mt-4 h-8 bg-brand-teal text-background rounded-md text-sm font-medium hover:bg-brand-teal/90 transition-colors">
                                    Move to Offer Stage
                                </button>
                            </div>
                        </div>

                        {/* Column 3: Offers */}
                        <div className="workflow-item w-64 glass-panel rounded-2xl border border-white/5 p-4 flex flex-col gap-3 shadow-xl h-[80%] my-auto opacity-60">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium text-muted uppercase tracking-wider">To Offer</span>
                                <span className="text-xs bg-foreground/10 px-2 py-0.5 rounded text-foreground">3</span>
                            </div>

                            <div className="border border-dashed border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-muted h-24 hover:bg-white/5 transition-colors cursor-pointer">
                                <UserPlus className="w-5 h-5" />
                                <span className="text-xs font-medium">Generate Offer</span>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
