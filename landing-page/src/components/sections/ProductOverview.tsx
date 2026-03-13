"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UserCircle, Building, PieChart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const panels = [
    {
        icon: UserCircle,
        role: "For Applicants",
        title: "Radical Transparency",
        description: "Track application stages, receive honest ATS-friendly resume analysis, and get personalized upskilling recommendations. No more black holes.",
        features: ["Stage Tracking", "Resume Analysis", "Skill Gap Reports"],
        color: "bg-brand-rust",
        borderColor: "border-brand-rust/20"
    },
    {
        icon: Building,
        role: "For Recruiters",
        title: "Operational Velocity",
        description: "Source, rank, and schedule candidates in one system. Leverage embedded intelligence for scorecard summaries without the administrative burden.",
        features: ["Blind Screening", "Interview Scheduling", "Scorecard Summaries"],
        color: "bg-brand-teal",
        borderColor: "border-brand-teal/20"
    },
    {
        icon: PieChart,
        role: "For Talent Admins",
        title: "Architectural Fairness",
        description: "Monitor pipeline diversity, track interviewer bias, and ensure compliance across the entire organization with real-time analytics.",
        features: ["Bias Visibility", "Compliance Dashboards", "Funnel Analytics"],
        color: "bg-brand-moss",
        borderColor: "border-brand-moss/20"
    }
];

export function ProductOverview() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Tri-panel staggered entrance
            const panelsArray = gsap.utils.toArray(".overview-panel");

            gsap.fromTo(
                panelsArray,
                { y: 80, opacity: 0, scale: 0.95 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="product"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background dark:bg-black/20 py-32 flex flex-col justify-center border-y border-border"
        >
            <div className="container px-8 max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight mb-6">
                            A Unified Ecosystem.
                        </h2>
                        <p className="text-lg text-muted font-sans text-balance">
                            FairHire isn't just a database. It's a tri-network platform designed specifically for the three distinct personas driving modern technical hiring.
                        </p>
                    </div>
                </div>

                {/* Tri-Panel Layout */}
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                    {panels.map((panel, idx) => {
                        const Icon = panel.icon;
                        return (
                            <div
                                key={idx}
                                className={`overview-panel relative group rounded-3xl border border-white/5 bg-white/5 backdrop-blur-md p-8 sm:p-10 overflow-hidden shadow-2xl transition-transform hover:-translate-y-2 duration-500`}
                            >
                                {/* Glow Effect */}
                                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full ${panel.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-1000 -translate-y-1/2 translate-x-1/3`}></div>

                                {/* Header Tag */}
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-background mb-10 shadow-sm">
                                    <Icon className={`w-3.5 h-3.5 ${panel.color.replace('bg-', 'text-')}`} />
                                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                                        {panel.role}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-display font-medium mb-4">{panel.title}</h3>
                                <p className="text-muted text-sm leading-relaxed font-sans mb-10 h-24">
                                    {panel.description}
                                </p>

                                {/* Feature Tags layout mimicking a tech stack */}
                                <div className="space-y-3">
                                    {panel.features.map((feat, f_idx) => (
                                        <div
                                            key={f_idx}
                                            className={`flex items-center gap-3 py-3 border-b border-border/50 group-hover:${panel.borderColor} transition-colors duration-300 last:border-0`}
                                        >
                                            <div className={`w-1.5 h-1.5 rounded-full ${panel.color} opacity-60`}></div>
                                            <span className="text-sm font-medium font-sans">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
