"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UserMinus, EyeOff, FileQuestion, Users, Scale, LayoutDashboard } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
    {
        icon: EyeOff,
        title: "Hidden Bias",
        description: "Unconscious bias creeps into manual resume screening, consistently filtering out highly qualified but non-traditional applicants.",
        color: "text-brand-rust"
    },
    {
        icon: UserMinus,
        title: "Candidates Left in the Dark",
        description: "The 'black hole' of traditional ATS means candidates spend hours applying only to never receive feedback or status updates.",
        color: "text-brand-slate"
    },
    {
        icon: LayoutDashboard,
        title: "Fragmented Recruiter Workflows",
        description: "Recruiters bounce between 5 different tools for sourcing, scheduling, screening, and scorecarding—losing context and velocity.",
        color: "text-brand-moss"
    },
];

export function ProblemSpace() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header reveal
            gsap.fromTo(
                ".problem-header",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 75%",
                    }
                }
            );

            // Card Stagger Pinning
            const cards = gsap.utils.toArray(".problem-card");

            gsap.fromTo(
                cards,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".cards-container",
                        start: "top 80%",
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="problem"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background py-32 flex flex-col justify-center"
        >
            <div className="container px-8 max-w-6xl mx-auto">
                <div className="max-w-3xl mb-20">
                    <div className="problem-header mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-foreground/5">
                        <span className="w-2 h-2 rounded-full bg-brand-rust animate-pulse"></span>
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans">
                            The Architecture is Broken
                        </span>
                    </div>
                    <h2 className="problem-header text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight mb-6">
                        Traditional hiring wasn't built for <span className="text-brand-slate italic">fairness</span> or <span className="text-brand-moss italic">velocity</span>.
                    </h2>
                    <p className="problem-header text-lg text-muted font-sans text-balance">
                        Existing Applicant Tracking Systems optimize for database storage, not human experience. The result is a broken ecosystem for everyone involved.
                    </p>
                </div>

                <div className="cards-container grid md:grid-cols-3 gap-6">
                    {problems.map((prob, i) => {
                        const Icon = prob.icon;
                        return (
                            <div
                                key={i}
                                className="problem-card glass-panel group p-8 rounded-2xl border border-border relative overflow-hidden transition-colors hover:bg-white/10 dark:hover:bg-white/5"
                            >
                                {/* Background ambient glow on hover */}
                                <div className="absolute -right-20 -top-20 w-40 h-40 bg-foreground/5 opacity-0 group-hover:opacity-100 rounded-full blur-3xl transition-opacity duration-500"></div>

                                <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-6 shadow-sm">
                                    <Icon className={`w-5 h-5 ${prob.color}`} />
                                </div>

                                <h3 className="text-xl font-display font-medium mb-3">{prob.title}</h3>
                                <p className="text-muted text-sm leading-relaxed font-sans">
                                    {prob.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
